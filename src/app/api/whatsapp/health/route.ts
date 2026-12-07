// Daily WhatsApp health check, run by Vercel Cron (see vercel.json). Emails Joanson
// through the sheet script when the assistant can't reply, and again once it's fixed.
import {checkWhatsApp,reportHealth} from '@/lib/whatsapp/health';

export async function GET(request:Request){
  const secret=process.env.CRON_SECRET;
  if(secret&&request.headers.get('authorization')!==`Bearer ${secret}`)return new Response('Forbidden',{status:403});
  try{
    const {send,problems}=await reportHealth(await checkWhatsApp());
    if(problems.length)console.error('[whatsapp] health check found problems:',problems.join(' | ').slice(0,600));
    // Details go to the logs and the email, not to whoever loads this address.
    return Response.json({ok:problems.length===0,emailed:send});
  }catch(error){
    console.error('[whatsapp] health check failed:',error instanceof Error?error.message.slice(0,200):'unknown');
    return Response.json({ok:false,emailed:null},{status:500});
  }
}
