// WhatsApp quote assistant webhook. Does nothing until the WHATSAPP_* settings
// exist in Vercel; see docs/whatsapp-setup.md.
import {createHash,randomUUID} from 'node:crypto';
import {whatsappConfig,validSignature,sendReplies} from '@/lib/whatsapp/api';
import {handle,submitted,requestBody,type Incoming,type Session,type FlowResult} from '@/lib/whatsapp/flow';
import {parseQuoteRequest} from '@/lib/quote-request';
import {saveQuoteToSheet} from '@/lib/quote-sheet';
import {readDocument,writeDocument,Conflict} from '@/lib/dashboard/storage';

export async function GET(request:Request){
  const config=whatsappConfig();
  const params=new URL(request.url).searchParams;
  if(!config||params.get('hub.mode')!=='subscribe'||params.get('hub.verify_token')!==config.verifyToken)return new Response('Forbidden',{status:403});
  return new Response(params.get('hub.challenge')??'',{status:200});
}

type WaMessage={from?:string;id?:string;type?:string;text?:{body?:string};interactive?:{button_reply?:{id?:string};list_reply?:{id?:string}};button?:{text?:string}};

function incoming(message:WaMessage):Incoming|null{
  if(message.type==='text')return {text:message.text?.body??''};
  if(message.type==='interactive')return {choiceId:message.interactive?.button_reply?.id??message.interactive?.list_reply?.id};
  if(message.type==='button')return {text:message.button?.text??''};
  return null;
}

async function processMessage(waId:string,messageId:string,input:Incoming|null){
  // One private file per conversation, named by a hash so phone numbers don't appear in paths.
  const path=`whatsapp/sessions/${createHash('sha256').update(waId).digest('hex')}.json`;
  for(let attempt=0;attempt<3;attempt++){
    const {value:previous,etag}=await readDocument<Session|null>(path,null);
    if(previous?.seen.includes(messageId))return; // Meta retried a message we already handled.
    let result:FlowResult;
    if(!input){
      result=previous&&(previous.step==='handoff'||previous.step==='done')?{session:previous,replies:[]}:{session:previous??{step:'questions',answers:{},updatedAt:Date.now(),seen:[]},replies:[{kind:'text',body:'Please answer by typing or tapping one of the options.'}]};
    }else{
      result=handle(previous,input);
      if(result.submit){
        const quote=parseQuoteRequest(requestBody(result.submit,waId,randomUUID()));
        try{
          if(!quote)throw Error('Quote rejected');
          // WhatsApp customers aren't shown the website's consent sentence, so record what actually happened.
          await saveQuoteToSheet({...quote,consentText:'Messaged the business on WhatsApp and answered the quote questions there. No consent statement was shown.'});
          result=submitted(result.session);
        }catch{
          result={session:result.session,replies:[{kind:'text',body:'Sorry, your request didn’t go through. Please tap Send request again in a minute, or send the word agent to reach Joanson.'},{kind:'buttons',body:'Try again?',buttons:[{id:'confirm:send',title:'Send request'},{id:'confirm:restart',title:'Start over'}]}]};
        }
      }
    }
    const session={...result.session,seen:[...(previous?.seen??[]),messageId].slice(-20)};
    try{await writeDocument(path,session,etag);}catch(e){if(e instanceof Conflict)continue;throw e;}
    await sendReplies(waId,result.replies);
    return;
  }
}

export async function POST(request:Request){
  const config=whatsappConfig();
  if(!config)return new Response('Not configured',{status:404});
  const raw=await request.text();
  if(!validSignature(raw,request.headers.get('x-hub-signature-256'),config.appSecret))return new Response('Forbidden',{status:403});
  let body:{entry?:{changes?:{value?:{metadata?:{phone_number_id?:string};messages?:WaMessage[]}}[]}[]};
  try{body=JSON.parse(raw);}catch{return new Response('Bad request',{status:400});}
  for(const entry of body.entry??[])for(const change of entry.changes??[]){
    const value=change.value;
    if(value?.metadata?.phone_number_id!==config.phoneNumberId)continue;
    for(const message of value.messages??[]){
      if(!message.from||!message.id)continue;
      try{await processMessage(message.from,message.id,incoming(message));}
      catch(error){console.error('[whatsapp] message not handled:',error instanceof Error?error.message.slice(0,120):'unknown');}
    }
  }
  // Always acknowledge, so Meta doesn't resend messages that were already handled.
  return new Response('OK',{status:200});
}
