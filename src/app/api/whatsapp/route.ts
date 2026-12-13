// WhatsApp assistant webhook. Does nothing until the WHATSAPP_* settings exist
// in Vercel; see docs/whatsapp-setup.md.
import {createHash,randomUUID} from 'node:crypto';
import {whatsappConfig,validSignature,sendReplies} from '@/lib/whatsapp/api';
import {handle,joansonReplied,type Incoming,type Session,type FlowResult} from '@/lib/whatsapp/flow';
import {parseWhatsAppLead} from '@/lib/whatsapp/lead';
import {saveWhatsAppLead,saveProgress} from '@/lib/whatsapp/lead-sheet';
import {reportSendFailure} from '@/lib/whatsapp/health';
import {appendWhatsAppMessage} from '@/lib/whatsapp/inbox';
import {readDocument,writeDocument,Conflict} from '@/lib/dashboard/storage';

export async function GET(request:Request){
  const config=whatsappConfig();
  const params=new URL(request.url).searchParams;
  if(!config||params.get('hub.mode')!=='subscribe'||params.get('hub.verify_token')!==config.verifyToken)return new Response('Forbidden',{status:403});
  return new Response(params.get('hub.challenge')??'',{status:200});
}

type WaMessage={from?:string;to?:string;id?:string;timestamp?:string;type?:string;text?:{body?:string};interactive?:{button_reply?:{id?:string;title?:string};list_reply?:{id?:string;title?:string}};button?:{text?:string};image?:{id?:string;caption?:string};video?:{id?:string;caption?:string};audio?:{id?:string};document?:{id?:string;caption?:string;filename?:string};sticker?:{id?:string};location?:{latitude?:number;longitude?:number;name?:string;address?:string};referral?:{source_type?:string;headline?:string;source_url?:string}};

function incoming(message:WaMessage):Incoming|null{
  const referral=message.referral?{sourceType:message.referral.source_type,headline:message.referral.headline,sourceUrl:message.referral.source_url}:undefined;
  if(message.type==='text')return {text:message.text?.body??'',referral};
  if(message.type==='interactive')return {choiceId:message.interactive?.button_reply?.id??message.interactive?.list_reply?.id,referral};
  if(message.type==='button')return {text:message.button?.text??'',referral};
  return null;
}

function messageContent(message:WaMessage){
  if(message.type==='text')return {content:message.text?.body??''};
  if(message.type==='interactive')return {content:message.interactive?.button_reply?.title??message.interactive?.list_reply?.title??message.interactive?.button_reply?.id??message.interactive?.list_reply?.id??'Interactive reply'};
  if(message.type==='button')return {content:message.button?.text??'Button reply'};
  const media=message.image??message.video??message.audio??message.document??message.sticker;
  const caption=message.image?.caption??message.video?.caption??message.document?.caption;
  if(media)return {content:caption||`[${message.type??'Media'} message]`,mediaId:media.id};
  if(message.type==='location')return {content:[message.location?.name,message.location?.address,message.location?.latitude,message.location?.longitude].filter(v=>v!==undefined&&v!==null&&v!=='').join(' · ')||'[Location shared]'};
  return {content:`[${message.type??'Unsupported'} message]`};
}
function messageTime(timestamp?:string){const value=Number(timestamp);return Number.isFinite(value)&&value>0?new Date(value*1000).toISOString():new Date().toISOString();}

// One private file per conversation, named by a hash so phone numbers don't appear in paths.
const sessionPath=(waId:string)=>`whatsapp/sessions/${createHash('sha256').update(waId).digest('hex')}.json`;

// A submitted lead form is a request for a person, not a questionnaire answer.
function isSubmittedForm(body:string){
  const text=body.normalize('NFKC').replace(/[*_]/g,' ').trim();
  return /^(?:(?:hello|hi)[!,.\s]+)?i(?:'ve|’ve| have)?\s+(?:filled (?:in|out)|submitted|completed) (?:your|the) form\b/i.test(text)
    && /^[ \t]*full name[ \t]*:[ \t]*\S/im.test(text)
    && /^[ \t]*(?:phone number|email|what made you click this ad today\?)[ \t]*:[ \t]*\S/im.test(text);
}

function declineContact(body:string){
  return /\b(?:do not|don['’]t|never)\s+(?:contact|call|message|text|whatsapp|reach out)|\b(?:opt[ -]?out|unsubscribe|stop contacting)\b|^\s*stop[.!]?\s*$|^.*(?:contact me|follow[ -]?up|whatsapp permission|consent).*:\s*no\b/im.test(body);
}

async function processMessage(waId:string,messageId:string,input:Incoming|null,messageType?:string,inboxSaved=true){
  const path=sessionPath(waId);
  for(let attempt=0;attempt<3;attempt++){
    const {value:previous,etag}=await readDocument<(Session & {awaitingTypedReply?:boolean;requestId?:string;revision?:number})|null>(path,null);
    if(previous?.seen.includes(messageId))return; // Meta retried a message we already handled.
    let result:FlowResult;
    const media=messageType==='audio'||messageType==='image';
    const waiting=previous?.step==='questions'&&previous.awaitingTypedReply===true;
    const typed=messageType==='text'&&Boolean(input?.text?.trim());
    if(typed&&isSubmittedForm(input?.text??'')){
      // The private inbox is the hourly queue. Never insert a second lead here.
      const acknowledge=inboxSaved&&!declineContact(input?.text??'')&&
        (!previous||previous.step==='questions'||Date.now()-previous.updatedAt>30*86400000);
      result={session:{step:'handoff',answers:previous?.answers??{},updatedAt:Date.now(),seen:previous?.seen??[]},
        replies:acknowledge?[{kind:'text',body:'Thank you for submitting your form! We’ll reach out to you from our office number, 876-210-9898, to book a time to discuss the next steps. Feel free to save 876-210-9898 as Joanson The Advisor.'}]:[]};
    }else if(media||(waiting&&!typed)){
      // Preserve answers and never treat media, captions or button taps as a typed answer.
      const base:Session=previous??{step:'questions',answers:{},updatedAt:Date.now(),seen:[]};
      result={session:base,replies:base.step!=='questions'?[]:[{kind:'text',body:'I can’t process voice notes or images here. Please type your message so we can continue.'}]};
    }else if(!input)result=previous&&previous.step!=='questions'?{session:previous,replies:[]}:{session:previous??{step:'questions',answers:{},updatedAt:Date.now(),seen:[]},replies:[{kind:'text',body:'Please answer by typing or tapping one of the options.'}]};
    else result=handle(previous,input);
    const continuing=previous?.step==='questions';
    const requestId=(continuing&&previous.requestId)||randomUUID();
    const revision=(continuing?previous.revision??0:0)+1;
    const session={...result.session,requestId,revision,awaitingTypedReply:result.session.step==='questions'&&(media||(waiting&&!typed)),seen:[...(previous?.seen??[]),messageId].slice(-20)};
    try{await writeDocument(path,session,etag);}catch(e){if(e instanceof Conflict)continue;throw e;}
    try{await sendReplies(waId,result.replies,async sent=>{try{await appendWhatsAppMessage({waId,id:sent.id,type:sent.type,content:sent.content,direction:'outbound',at:sent.at});}catch{console.error('[whatsapp] outgoing transcript could not be saved');}});}
    catch(error){
      const reason=error instanceof Error?error.message.replace(/^WhatsApp send failed: /,'').slice(0,200):'unknown';
      console.error('[whatsapp] reply not sent:',reason);
      await reportSendFailure(reason).catch(()=>console.error('[whatsapp] could not send the alert email'));
    }
    if(session.step==='questions'&&input&&!media&&!(waiting&&!typed)){
      try{await saveProgress(session.answers,waId,requestId,revision);}
      catch{console.error('[whatsapp] progress not saved to sheet, next answer resends full progress');}
    }
    if(result.lead){
      // The answers are also in the WhatsApp chat itself, so a failed save loses nothing.
      const lead=parseWhatsAppLead(result.lead,waId,requestId,new Date(),'');
      try{if(!lead)throw Error('Lead rejected');await saveWhatsAppLead(lead,revision);}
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
      try{const content=messageContent(echo);await appendWhatsAppMessage({waId:echo.to,id:echo.id,type:echo.type??'unknown',content:content.content,mediaId:content.mediaId,direction:'outbound',at:messageTime(echo.timestamp)});}catch(error){console.error('[whatsapp] outgoing transcript could not be saved:',error instanceof Error?error.message.slice(0,120):'unknown');}
      try{await stepBack(echo.to);}catch(error){console.error('[whatsapp] could not pause assistant:',error instanceof Error?error.message.slice(0,120):'unknown');}
    }
    for(const message of value.messages??[]){
      if(!message.from||!message.id)continue;
      const profileName=value.contacts?.find(c=>c.wa_id===message.from)?.profile?.name??'';
      const content=messageContent(message);
      let inboxSaved=true;
      try{await appendWhatsAppMessage({waId:message.from,id:message.id,type:message.type??'unknown',content:content.content,mediaId:content.mediaId,direction:'inbound',at:messageTime(message.timestamp),profileName});}
      catch(error){inboxSaved=false;console.error('[whatsapp] inbound transcript could not be saved:',error instanceof Error?error.message.slice(0,120):'unknown');}
      try{await processMessage(message.from,message.id,incoming(message),message.type,inboxSaved);}
      catch(error){console.error('[whatsapp] message not handled:',error instanceof Error?error.message.slice(0,120):'unknown');}
    }
  }
  // Always acknowledge, so Meta doesn't resend messages that were already handled.
  return new Response('OK',{status:200});
}
