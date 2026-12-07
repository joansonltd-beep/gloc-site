import 'server-only';
import {createHmac,timingSafeEqual} from 'node:crypto';
import type {Reply} from './flow';

export function whatsappConfig(){
  const verifyToken=process.env.WHATSAPP_VERIFY_TOKEN,appSecret=process.env.WHATSAPP_APP_SECRET,accessToken=process.env.WHATSAPP_ACCESS_TOKEN,phoneNumberId=process.env.WHATSAPP_PHONE_NUMBER_ID;
  if(!verifyToken||!appSecret||!accessToken||!phoneNumberId)return null;
  return {verifyToken,appSecret,accessToken,phoneNumberId,version:process.env.WHATSAPP_GRAPH_VERSION||'v23.0'};
}

// Meta signs every webhook body with the app secret.
export function validSignature(rawBody:string,header:string|null,appSecret:string){
  if(!header?.startsWith('sha256='))return false;
  const expected=Buffer.from(createHmac('sha256',appSecret).update(rawBody).digest('hex')),given=Buffer.from(header.slice(7));
  return expected.length===given.length&&timingSafeEqual(expected,given);
}

function payload(to:string,reply:Reply){
  const base={messaging_product:'whatsapp',recipient_type:'individual',to};
  if(reply.kind==='text')return {...base,type:'text',text:{body:reply.body,preview_url:false}};
  if(reply.kind==='buttons')return {...base,type:'interactive',interactive:{type:'button',body:{text:reply.body},action:{buttons:reply.buttons.map(b=>({type:'reply',reply:b}))}}};
  return {...base,type:'interactive',interactive:{type:'list',body:{text:reply.body},action:{button:reply.button,sections:[{title:'Options',rows:reply.rows}]}}};
}

export async function sendReplies(to:string,replies:Reply[]){
  const config=whatsappConfig();
  if(!config)throw Error('WhatsApp not configured');
  for(const reply of replies){
    const response=await fetch(`https://graph.facebook.com/${config.version}/${config.phoneNumberId}/messages`,{method:'POST',headers:{Authorization:`Bearer ${config.accessToken}`,'Content-Type':'application/json'},body:JSON.stringify(payload(to,reply)),signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error(`WhatsApp send failed (${response.status})`);
  }
}
