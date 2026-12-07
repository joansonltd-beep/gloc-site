// WhatsApp assistant webhook. Does nothing until the WHATSAPP_* settings exist
// in Vercel; see docs/whatsapp-setup.md.
import {createHash,randomUUID} from 'node:crypto';
import {whatsappConfig,validSignature,sendReplies} from '@/lib/whatsapp/api';
import {handle,joansonReplied,type Incoming,type Session,type FlowResult} from '@/lib/whatsapp/flow';
import {parseWhatsAppLead} from '@/lib/whatsapp/lead';
import {saveWhatsAppLead} from '@/lib/whatsapp/lead-sheet';
import {reportSendFailure} from '@/lib/whatsapp/health';
import {readDocument,writeDocument,Conflict} from '@/lib/dashboard/storage';

export async function GET(request:Request){
  const config=whatsappConfig();
  const params=new URL(request.url).searchParams;
  if(!config||params.get('hub.mode')!=='subscribe'||params.get('hub.verify_token')!==config.verifyToken)return new Response('Forbidden',{status:403});
  return new Response(params.get('hub.challenge')??'',{status:200});
}

type WaMessage={from?:string;to?:string;id?:string;type?:string;text?:{body?:string};interactive?:{button_reply?:{id?:string};list_reply?:{id?:string}};button?:{text?:string};referral?:{source_type?:string;headline?:string;source_url?:string}};

function incoming(message:WaMessage):Incoming|null{
  const referral=message.referral?{sourceType:message.referral.source_type,headline:message.referral.headline,sourceUrl:message.referral.source_url}:undefined;
  if(message.type==='text')return {text:message.text?.body??'',referral};
  if(message.type==='interactive')return {choiceId:message.interactive?.button_reply?.id??message.interactive?.list_reply?.id,referral};
  if(message.type==='button')return {text:message.button?.text??'',referral};
  return null;
}

// One private file per conversation, named by a hash so phone numbers don't appear in paths.
const sessionPath=(waId:string)=>`whatsapp/sessions/${createHash('sha256').update(waId).digest('hex')}.json`;

async function processMessage(waId:string,messageId:string,input:Incoming|null,profileName=''){
  const path=sessionPath(waId);
  for(let attempt=0;attempt<3;attempt++){
    const {value:previous,etag}=await readDocument<Session|null>(path,null);
    if(previous?.seen.includes(messageId))return; // Meta retried a message we already handled.
    let result:FlowResult;
    if(!input)result=previous&&previous.step!=='questions'?{session:previous,replies:[]}:{session:previous??{step:'questions',answers:{},updatedAt:Date.now(),seen:[]},replies:[{kind:'text',body:'Please answer by typing or tapping one of the options.'}]};
    else result=handle(previous,input);
    const session={...result.session,seen:[...(previous?.seen??[]),messageId].slice(-20)};
    try{await writeDocument(path,session,etag);}catch(e){if(e instanceof Conflict)continue;throw e;}
    try{await sendReplies(waId,result.replies);}
    catch(error){
      const reason=error instanceof Error?error.message.replace(/^WhatsApp send failed: /,'').slice(0,200):'unknown';
      console.error('[whatsapp] reply not sent:',reason);
      await reportSendFailure(reason).catch(()=>console.error('[whatsapp] could not send the alert email'));
    }
    if(result.lead){
      // The answers are also in the WhatsApp chat itself, so a failed save loses nothing.
      const lead=parseWhatsAppLead(result.lead,waId,randomUUID(),new Date(),profileName);
      try{if(!lead)throw Error('Lead rejected');await saveWhatsAppLead(lead);}
      catch(error){console.error('[whatsapp] lead not saved to sheet:',error instanceof Error?error.message.slice(0,120):'unknown');}
    }
    return;
  }
}

async function stepBack(waId:string){
  const path=sessionPath(waId);
  for(let attempt=0;attempt<3;attempt++){
    const {value:previous,etag}=await readDocument<Session|null>(path,null);
    if(previous?.step==='handoff')return;
    try{await writeDocument(path,joansonReplied(previous),etag);return;}catch(e){if(!(e instanceof Conflict))throw e;}
  }
}

export async function POST(request:Request){
  const config=whatsappConfig();
  if(!config)return new Response('Not configured',{status:404});
  const raw=await request.text();
  if(!validSignature(raw,request.headers.get('x-hub-signature-256'),config.appSecret))return new Response('Forbidden',{status:403});
  let body:{entry?:{changes?:{field?:string;value?:{metadata?:{phone_number_id?:string};messages?:WaMessage[];message_echoes?:WaMessage[];contacts?:{wa_id?:string;profile?:{name?:string}}[]}}[]}[]};
  try{body=JSON.parse(raw);}catch{return new Response('Bad request',{status:400});}
  for(const entry of body.entry??[])for(const change of entry.changes??[]){
    const value=change.value;
    if(value?.metadata?.phone_number_id!==config.phoneNumberId)continue;
    // With coexistence, Meta copies messages Joanson sends from the Business app; the assistant then steps back for that chat.
    for(const echo of value.message_echoes??[]){
      if(!echo.to)continue;
      try{await stepBack(echo.to);}catch(error){console.error('[whatsapp] could not pause assistant:',error instanceof Error?error.message.slice(0,120):'unknown');}
    }
    for(const message of value.messages??[]){
      if(!message.from||!message.id)continue;
      try{await processMessage(message.from,message.id,incoming(message),value.contacts?.find(c=>c.wa_id===message.from)?.profile?.name??'');}
      catch(error){console.error('[whatsapp] message not handled:',error instanceof Error?error.message.slice(0,120):'unknown');}
    }
  }
  // Always acknowledge, so Meta doesn't resend messages that were already handled.
  return new Response('OK',{status:200});
}
