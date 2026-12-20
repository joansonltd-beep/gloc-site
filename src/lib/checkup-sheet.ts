import 'server-only';
import {createHmac} from 'node:crypto';
import type {CheckupLead} from './checkup';

export async function saveCheckupToSheet(lead:CheckupLead) {
  const url=process.env.BOOKING_SHEET_WEBHOOK_URL,secret=process.env.BOOKING_SHEET_WEBHOOK_SECRET;
  if(!url||!secret)throw Error('Checkup sheet not configured');
  const endpoint=new URL(url);
  if(endpoint.protocol!=='https:'||endpoint.hostname!=='script.google.com'||!/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname))throw Error('Invalid sheet endpoint');
  const timestamp=Date.now(),payload=JSON.stringify(lead).replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
  const signature=createHmac('sha256',secret).update(`${timestamp}.${payload}`).digest('hex');
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({timestamp,payload,signature}),cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Checkup sheet unavailable');
  const result=await response.json();
  if(result.ok!==true||result.saved!==true||result.requestId!==lead.requestId)throw Error('Checkup sheet did not confirm saving');
}
