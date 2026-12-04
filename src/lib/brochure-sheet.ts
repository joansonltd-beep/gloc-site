import 'server-only';
import { createHmac } from 'node:crypto';
import { brochureConsent, type parseBrochureRequest } from './brochure-request';
export async function saveBrochureToSheet(enquiry: NonNullable<ReturnType<typeof parseBrochureRequest>>) {
  const url=process.env.BOOKING_SHEET_WEBHOOK_URL,secret=process.env.BOOKING_SHEET_WEBHOOK_SECRET;
  if(!url || !secret)throw Error('Brochure sheet is not configured');
  const endpoint=new URL(url);
  if(endpoint.protocol!=='https:' || endpoint.hostname!=='script.google.com' || !/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname))throw Error('Invalid sheet endpoint');
  const timestamp=Date.now(),payload=JSON.stringify({...enquiry,consentText:`${brochureConsent} WhatsApp permission: ${enquiry.messagingPermission === "Yes" ? "given" : "not given"}. Email permission: ${enquiry.emailConsent ? "given" : "not given"}.`});
  const signature=createHmac('sha256',secret).update(`${timestamp}.${payload}`).digest('hex');
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({timestamp,payload,signature}),cache:'no-store',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Brochure sheet request failed');
  const result=await response.json();
  if(result.ok!==true || result.saved!==true || result.requestId!==enquiry.requestId)throw Error('Brochure sheet did not confirm saving');
}
