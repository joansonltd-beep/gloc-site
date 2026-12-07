import 'server-only';
import {createHmac,randomUUID} from 'node:crypto';
import type {WhatsAppLead} from './lead';

// Same signed Apps Script endpoint as the quote and booking sheets.
async function postToSheet(data:{requestId:string}&Record<string,unknown>){
  const url=process.env.BOOKING_SHEET_WEBHOOK_URL,secret=process.env.BOOKING_SHEET_WEBHOOK_SECRET;
  if(!url||!secret)throw Error('Lead sheet not configured');
  const endpoint=new URL(url);
  if(endpoint.protocol!=='https:'||endpoint.hostname!=='script.google.com'||!/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname))throw Error('Invalid sheet endpoint');
  const timestamp=Date.now(),payload=JSON.stringify(data),signature=createHmac('sha256',secret).update(`${timestamp}.${payload}`).digest('hex');
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({timestamp,payload,signature}),cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Lead sheet unavailable');
  const result=await response.json();
  if(result.ok!==true||result.saved!==true||result.requestId!==data.requestId)throw Error('Lead sheet did not confirm');
}

export const saveWhatsAppLead=(lead:WhatsAppLead)=>postToSheet(lead);

// The sheet script emails Joanson (the addresses are fixed in the script, not sent from here).
export const emailWhatsAppAlert=(kind:'problem'|'fixed',problems:string[])=>postToSheet({entry:'WhatsApp alert',requestId:randomUUID(),kind,problems:problems.slice(0,8).map(p=>p.slice(0,300))});
