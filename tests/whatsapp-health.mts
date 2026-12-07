// Run with: npx tsx tests/whatsapp-health.mts
import assert from 'node:assert/strict';
import Module from 'node:module';
// 'server-only' is provided by Next at build time; outside Next it's a no-op here.
const M=Module as unknown as {_resolveFilename:(r:string,...a:unknown[])=>string};
const resolve=M._resolveFilename;M._resolveFilename=function(this:unknown,r:string,...a:unknown[]){return r==='server-only'?resolve.call(this,'next/package.json',...a):resolve.call(this,r,...a);};
process.env.WHATSAPP_VERIFY_TOKEN='v';process.env.WHATSAPP_APP_SECRET='s';process.env.WHATSAPP_ACCESS_TOKEN='t';process.env.WHATSAPP_PHONE_NUMBER_ID='111';
const {checkWhatsApp,decide}=await import('../src/lib/whatsapp/health');
const DAY=86400000,now=Date.UTC(2026,11,8,14);

// Fake Meta: answers by path.
function meta(answers:Record<string,[number,unknown]>){
  globalThis.fetch=(async(url:string|URL)=>{const path=new URL(String(url)).pathname.split('/').slice(2).join('/');const hit=Object.entries(answers).find(([k])=>path.startsWith(k));const [status,body]=hit?hit[1]:[404,{}];return new Response(JSON.stringify(body),{status});}) as typeof fetch;
}
const good={'111':[200,{display_phone_number:'+1 876-312-0015',status:'CONNECTED',quality_rating:'GREEN',name_status:'APPROVED'}],'debug_token':[200,{data:{is_valid:true,expires_at:0,scopes:['whatsapp_business_messaging','whatsapp_business_management']}}],'1465748241743092/subscribed_apps':[200,{data:[{whatsapp_business_api_data:{id:'1196568212794697'}}]}]} as Record<string,[number,unknown]>;

meta(good);assert.deepEqual(await checkWhatsApp(now),[],'all good');
meta({...good,'111':[401,{error:{code:190,message:'Session has expired'}}]});assert.match((await checkWhatsApp(now))[0],/access token has expired/);
meta({...good,'debug_token':[200,{data:{is_valid:true,expires_at:(now+DAY)/1000,scopes:['whatsapp_business_messaging']}}]});assert.match((await checkWhatsApp(now))[0],/temporary token/,'24-hour token caught');
meta({...good,'debug_token':[200,{data:{is_valid:false}}]});assert.match((await checkWhatsApp(now))[0],/no longer valid/);
meta({...good,'1465748241743092/subscribed_apps':[200,{data:[]}]});assert.match((await checkWhatsApp(now))[0],/Subscribe webhooks/);
meta({...good,'111':[200,{display_phone_number:'+1 876-312-0015',status:'DISCONNECTED'}]});assert.match((await checkWhatsApp(now))[0],/not connected/);
meta({...good,'debug_token':[500,{}]});assert.deepEqual(await checkWhatsApp(now),[],'token check unavailable is not an alarm on its own');
globalThis.fetch=(async()=>{throw Error('offline');}) as typeof fetch;assert.match((await checkWhatsApp(now))[0],/Could not reach Meta/);

// When to email
const calm={alerting:false,lastEmailAt:0};
let d=decide(calm,['token expired'],now);assert.equal(d.send,'problem');
d=decide(d.next!,['token expired'],now+DAY/2);assert.equal(d.send,null,'no repeat within 20 hours');
d=decide({alerting:true,lastEmailAt:now},['token expired'],now+DAY);assert.equal(d.send,'problem','reminder the next day');
d=decide({alerting:true,lastEmailAt:now},[],now+DAY);assert.equal(d.send,'fixed');assert.equal(d.next!.alerting,false);
assert.equal(decide(calm,[],now).send,null,'quiet when healthy');
d=decide({...calm,lastSendFailure:{at:now-1000,reason:'Meta error 500'}},[],now);assert.equal(d.send,'problem','a failed reply counts');assert.match(d.problems[0],/Meta error 500/);
assert.equal(decide({...calm,lastSendFailure:{at:now-2*DAY,reason:'x'}},[],now).send,null,'old failures forgotten');
console.log('WhatsApp health passed: expired, temporary and invalid tokens, webhook subscription, disconnected number, Meta unreachable, and email timing (once, daily reminder, fixed notice, failed replies).');
