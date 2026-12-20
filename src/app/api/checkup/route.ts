import {sameOrigin} from '@/lib/dashboard/auth';
import {withinRateLimit} from '@/lib/dashboard/rate-limit';
import {parseCheckup} from '@/lib/checkup';
import {saveCheckupToSheet} from '@/lib/checkup-sheet';

export async function POST(request:Request) {
  const headers={'Cache-Control':'no-store'};
  if(!sameOrigin(request))return Response.json({ok:false},{status:403,headers});
  if(!(await withinRateLimit('checkup',request,20,10*60*1000)))return Response.json({ok:false},{status:429,headers});
  let body:Record<string,unknown>;
  try {
    const raw=await request.text();
    if(raw.length>16000)return Response.json({ok:false},{status:413,headers});
    body=JSON.parse(raw);
    if(!body||typeof body!=='object'||Array.isArray(body))throw Error();
  } catch {return Response.json({ok:false},{status:400,headers});}
  const lead=parseCheckup(body);
  if(!lead)return Response.json({ok:false},{status:400,headers});
  try {await saveCheckupToSheet(lead);return Response.json({ok:true,saved:true,requestId:lead.requestId},{status:201,headers});}
  catch {console.error('[checkup] sheet save unavailable');return Response.json({ok:false},{status:503,headers});}
}
