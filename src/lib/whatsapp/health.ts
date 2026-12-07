import 'server-only';
import {whatsappConfig,graphError} from './api';
import {emailWhatsAppAlert} from './lead-sheet';
import {readDocument,writeDocument,Conflict} from '@/lib/dashboard/storage';

const DAY=24*60*60*1000;
export type HealthState={alerting:boolean;lastEmailAt:number;lastSendFailure?:{at:number;reason:string}};
const STATE='whatsapp/health.json';

// Asks Meta whether the assistant can still reply: token valid and not expiring,
// number connected, and the WhatsApp account still sending messages to the app.
export async function checkWhatsApp(now=Date.now()):Promise<string[]>{
  const config=whatsappConfig();
  if(!config)return ['The WhatsApp settings are missing in Vercel.'];
  const graph=(path:string,token=config.accessToken)=>fetch(`https://graph.facebook.com/${config.version}/${path}`,{headers:{Authorization:`Bearer ${token}`},cache:'no-store',signal:AbortSignal.timeout(10000)});
  const problems:string[]=[];

  const phone=await graph(`${config.phoneNumberId}?fields=display_phone_number,status,quality_rating,name_status`).catch(()=>null);
  if(!phone)problems.push('Could not reach Meta to check the WhatsApp number.');
  else if(!phone.ok)problems.push(`Meta refused the check: ${await graphError(phone)}.`);
  else{
    const p=await phone.json() as {display_phone_number?:string;status?:string;quality_rating?:string;name_status?:string};
    if(p.status&&p.status!=='CONNECTED')problems.push(`The number ${p.display_phone_number??''} shows as ${p.status}, not connected.`);
    if(p.quality_rating==='RED')problems.push('Meta rates the number’s quality as low (red). Messages may be limited.');
    if(p.name_status==='DECLINED')problems.push('Meta declined the display name.');
  }

  // Token lifetime, checked with the app's own credentials.
  const debug=await graph(`debug_token?input_token=${encodeURIComponent(config.accessToken)}`,`${config.appId}|${config.appSecret}`).catch(()=>null);
  if(debug?.ok){
    const d=(await debug.json() as {data?:{is_valid?:boolean;expires_at?:number;scopes?:string[]}}).data;
    if(d?.is_valid===false)problems.push('The access token is no longer valid. Make a new permanent one (System users) and update WHATSAPP_ACCESS_TOKEN in Vercel.');
    else if(d?.expires_at&&d.expires_at*1000<now+7*DAY)problems.push(`The access token expires on ${new Date(d.expires_at*1000).toUTCString()}. It is a temporary token: make a permanent one (System users, expiry Never) and update WHATSAPP_ACCESS_TOKEN in Vercel.`);
    if(d?.scopes&&!d.scopes.includes('whatsapp_business_messaging'))problems.push('The access token is missing the whatsapp_business_messaging permission.');
  }

  const subs=await graph(`${config.businessAccountId}/subscribed_apps`).catch(()=>null);
  if(subs?.ok){
    const apps=(await subs.json() as {data?:{whatsapp_business_api_data?:{id?:string}}[]}).data??[];
    if(!apps.some(a=>a.whatsapp_business_api_data?.id===config.appId))problems.push('The WhatsApp account is not sending messages to the app. Switch on "Subscribe webhooks" in the Meta app (WhatsApp, Production setup).');
  }
  return problems;
}

async function update(change:(s:HealthState)=>HealthState|null){
  for(let attempt=0;attempt<3;attempt++){
    const {value,etag}=await readDocument<HealthState>(STATE,{alerting:false,lastEmailAt:0});
    const next=change(value);
    if(!next)return value;
    try{await writeDocument(STATE,next,etag);return next;}catch(e){if(!(e instanceof Conflict))throw e;}
  }
}

// Emails when something breaks (at most once every 20 hours) and once when it works again.
// A reply that failed in the last day counts as a problem even if Meta's checks look fine.
export function decide(s:HealthState,found:string[],now:number):{next:HealthState|null;send:null|'problem'|'fixed';problems:string[]}{
  const failure=s.lastSendFailure&&now-s.lastSendFailure.at<DAY?s.lastSendFailure.reason:undefined;
  const problems=found.length?found:failure?[`A reply to someone on WhatsApp failed in the last day: ${failure}.`]:[];
  if(problems.length&&(!s.alerting||now-s.lastEmailAt>20*60*60*1000))return {next:{...s,alerting:true,lastEmailAt:now},send:'problem',problems};
  if(!problems.length&&s.alerting)return {next:{...s,alerting:false,lastEmailAt:now},send:'fixed',problems};
  return {next:null,send:null,problems};
}

export async function reportHealth(found:string[],now=Date.now()){
  let result:ReturnType<typeof decide>={next:null,send:null,problems:found};
  await update(s=>(result=decide(s,found,now)).next);
  if(result.send)await emailWhatsAppAlert(result.send,result.send==='problem'?result.problems:[]);
  return result;
}

// Called when a reply to a real person fails, so Joanson hears about it the same day.
export async function reportSendFailure(reason:string,now=Date.now()){
  await update(s=>({...s,lastSendFailure:{at:now,reason}}));
  await reportHealth(await checkWhatsApp(now).catch(()=>[]),now);
}
