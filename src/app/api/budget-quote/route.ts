import {sameOrigin} from '@/lib/dashboard/auth';
import {withinRateLimit} from '@/lib/dashboard/rate-limit';
import {parseBudgetQuote} from '@/lib/budget-quote';
import {saveQuoteToSheet} from '@/lib/quote-sheet';
export async function POST(request:Request){
  if(!sameOrigin(request))return Response.json({ok:false},{status:403});
  if(!(await withinRateLimit('lead',request,20,10*60*1000)))return Response.json({ok:false},{status:429});
  let body:Record<string,unknown>;
  try{const raw=await request.text();if(raw.length>16000)return Response.json({ok:false},{status:413});body=JSON.parse(raw);if(!body||typeof body!=='object'||Array.isArray(body))throw Error();}catch{return Response.json({ok:false},{status:400});}
  if(body.website)return Response.json({ok:false},{status:400});
  const quote=parseBudgetQuote(body);if(!quote)return Response.json({ok:false},{status:400});
  try{await saveQuoteToSheet(quote);return Response.json({ok:true,saved:true},{status:201});}catch{console.error('[budget-quote] sheet save unavailable');return Response.json({ok:false},{status:503});}
}
