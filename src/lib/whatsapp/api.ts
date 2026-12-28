import 'server-only';
import {createHmac,timingSafeEqual} from 'node:crypto';
import type {Reply} from './flow';

export function whatsappConfig(){
  const verifyToken=process.env.WHATSAPP_VERIFY_TOKEN,appSecret=process.env.WHATSAPP_APP_SECRET,accessToken=process.env.WHATSAPP_ACCESS_TOKEN,phoneNumberId=process.env.WHATSAPP_PHONE_NUMBER_ID;
  if(!verifyToken||!appSecret||!accessToken||!phoneNumberId)return null;
  // The app and WhatsApp account IDs aren't secret; they're only used by the daily health check.
  return {verifyToken,appSecret,accessToken,phoneNumberId,version:process.env.WHATSAPP_GRAPH_VERSION||'v23.0',appId:process.env.WHATSAPP_APP_ID||'1196568212794697',businessAccountId:process.env.WHATSAPP_BUSINESS_ACCOUNT_ID||'1465748241743092'};
}

// Meta signs every webhook body with the app secret.
export function validSignature(rawBody:string,header:string|null,appSecret:string){
  if(!header?.startsWith('sha256='))return false;
  const expected=Buffer.from(createHmac('sha256',appSecret).update(rawBody).digest('hex')),given=Buffer.from(header.slice(7));
  return expected.length===given.length&&timingSafeEqual(expected,given);
}

function payload(to:string,reply:Reply){
  const base={messaging_product:'whatsapp',recipient_type:'individual',to};
  if(reply.kind==='contacts')return {...base,type:'contacts',contacts:[{
    name:{formatted_name:reply.name,first_name:reply.name},
    phones:[{phone:reply.phone,wa_id:reply.phone.replace(/\D/g,''),type:'WORK'}],
  }]};
  if(reply.kind==='text')return {...base,type:'text',text:{body:reply.body,preview_url:false}};
  if(reply.kind==='buttons')return {...base,type:'interactive',interactive:{type:'button',body:{text:reply.body},action:{buttons:reply.buttons.map(b=>({type:'reply',reply:b}))}}};
  return {...base,type:'interactive',interactive:{type:'list',body:{text:reply.body},action:{button:reply.button,sections:[{title:'Options',rows:reply.rows}]}}};
}

// Turns Meta's error into plain words for logs and alert emails.
export async function graphError(response:Response){
  const body=await response.json().catch(()=>null) as {error?:{code?:number;error_subcode?:number;message?:string}}|null;
  const e=body?.error;
  if(e?.code===190)return 'the access token has expired or been revoked';
  if(e?.code===10||e?.code===200)return 'the access token is missing a WhatsApp permission';
  if(e?.code===131031)return 'the WhatsApp account is locked or restricted by Meta';
  if(e?.code===133010)return 'the phone number is not registered with the WhatsApp API';
  return `Meta error ${e?.code??response.status}${e?.message?`: ${e.message.slice(0,160)}`:''}`;
}

export async function sendReplies(to:string,replies:Reply[],onSent?:(message:{id?:string;type:string;content:string;at:string})=>Promise<void>){
  const config=whatsappConfig();
  if(!config)throw Error('WhatsApp not configured');
  for(const reply of replies){
    const response=await fetch(`https://graph.facebook.com/${config.version}/${config.phoneNumberId}/messages`,{method:'POST',headers:{Authorization:`Bearer ${config.accessToken}`,'Content-Type':'application/json'},body:JSON.stringify(payload(to,reply)),signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error(`WhatsApp send failed: ${await graphError(response)}`);
    const result=await response.json().catch(()=>null) as {messages?:{id?:string}[]}|null;
    const content=reply.kind==='text'||reply.kind==='contacts'?reply.body:reply.kind==='buttons'?`${reply.body}\n${reply.buttons.map(button=>button.title).join(' · ')}`:`${reply.body}\n${reply.rows.map(row=>row.title).join(' · ')}`;
    await onSent?.({id:result?.messages?.[0]?.id,type:reply.kind,content,at:new Date().toISOString()});
  }
}
