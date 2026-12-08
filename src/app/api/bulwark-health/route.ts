import {createHmac} from 'node:crypto';
import {sameOrigin} from '@/lib/dashboard/auth';
import {withinRateLimit} from '@/lib/dashboard/rate-limit';
import {healthBatchPdfPayload,parseHealthBatch} from '@/lib/bulwark-health';
export async function POST(request:Request){
 if(!sameOrigin(request))return Response.json({saved:false},{status:403});
 if(!(await withinRateLimit('lead',request,10,10*60*1000)))return Response.json({saved:false},{status:429});
 try{
 const raw=await request.text();if(Buffer.byteLength(raw)>512000)return Response.json({saved:false},{status:400});
 const data=parseHealthBatch(JSON.parse(raw));if(!data)return Response.json({saved:false},{status:400});
 const url=process.env.BOOKING_SHEET_WEBHOOK_URL,secret=process.env.BOOKING_SHEET_WEBHOOK_SECRET;if(!url||!secret)throw Error('Not configured');
 const endpoint=new URL(url);if(endpoint.protocol!=='https:'||endpoint.hostname!=='script.google.com'||!/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname))throw Error('Invalid endpoint');
 const payload=JSON.stringify(healthBatchPdfPayload(data)).replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));if(Buffer.byteLength(payload)>512000)return Response.json({saved:false},{status:400});
 const timestamp=Date.now(),signature=createHmac('sha256',secret).update(`${timestamp}.${payload}`).digest('hex');
 const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({timestamp,payload,signature}),cache:'no-store',signal:AbortSignal.timeout(55000)});
 const result=await response.json();if(!response.ok||result.ok!==true||result.saved!==true||result.requestId!==data.requestId)return Response.json({saved:false,code:['verify','verify_secret','verify_time','verify_signature','route','gip pdf','health pdf'].includes(result.code)?result.code:'receiver_rejected'},{status:503});
 return Response.json({saved:true},{headers:{'Cache-Control':'no-store'}});
 }catch(error){return Response.json({saved:false,code:error instanceof SyntaxError?'receiver_format':'delivery_failed'},{status:503,headers:{'Cache-Control':'no-store'}});}
}
