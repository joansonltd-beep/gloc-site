import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {handle,joansonReplied,type Session,type Reply,type Incoming} from '../src/lib/whatsapp/flow';
import {parseWhatsAppLead} from '../src/lib/whatsapp/lead';

let session:Session|null=null,now=Date.UTC(2026,11,7,12),last:Reply[]=[],lead:Record<string,string>|undefined;
function say(input:Incoming){const r=handle(session,input,now+=1000);session=r.session;last=r.replies;lead=r.lead;checkLimits(last);return r;}
const type=(text:string,referral?:Incoming['referral'])=>say({text,referral});
const body=()=>(last.at(-1) as {body:string}).body;
function pick(title:string){const r=last.at(-1)!;const items=r.kind==='list'?r.rows:r.kind==='buttons'?r.buttons:[];const hit=items.find(i=>i.title===title);assert.ok(hit,`option "${title}" offered`);return say({choiceId:hit.id});}
// WhatsApp limits: 3 buttons of 20 characters, 10 list rows of 24 (description 72), body 1024.
function checkLimits(replies:Reply[]){for(const r of replies){
  if(r.kind==='buttons'){assert.ok(r.buttons.length<=3);r.buttons.forEach(b=>assert.ok(b.title.length<=20,b.title));}
  if(r.kind==='list'){assert.ok(r.rows.length<=10);r.rows.forEach(x=>{assert.ok(x.title.length<=24,x.title);assert.ok((x.description??'').length<=72);});}
  assert.ok(r.body.length<=1024);
}}
const today=new Date('2026-12-07');

// 1. From a Facebook ad, employed: five questions, then a lead
type('Hi, I saw your ad',{sourceType:'ad',headline:'Protect your family',sourceUrl:'https://fb.me/abc'});
assert.equal(body(),'Hi, thanks for reaching out and taking this first step 😊. In order to better assist you, I’m going to ask you a few questions, is that okay?','asks first');assert.equal(last[0].kind,'buttons');
pick('Yes, that’s fine');assert.equal(body(),'What is your full name?');
type('Keisha Brown');assert.match(body(),/date of birth/);
type('14/02/1991');assert.equal(body(),'What is your marital status?');
pick('Married');assert.equal(body(),'Do you smoke?');
pick('No, I don’t smoke');assert.equal(body(),'Are you employed?');
pick('Yes, employed');assert.equal(body(),'What is your occupation?');
type('Security guard');assert.equal(body(),'What would you like help with?');
pick('Looking after my family');
assert.equal(session!.step,'done');assert.deepEqual(session!.answers,{},'answers not kept');
assert.equal(body(),'Thanks, Keisha. Joanson will get back to you within 24 hours, by call from +1 (876) 319-5639 or WhatsApp from +1 (876) 210-9898.');assert.equal(lead!.interest,'Looking after my family (Life insurance)');assert.equal(lead!.maritalStatus,'Married');assert.equal(lead!.smokingStatus,'Non-smoker');
let saved=parseWhatsAppLead(lead!,'18765550100',randomUUID(),today) as Record<string,unknown>|null;
assert.ok(saved);assert.equal(saved!.whatsapp,'+18765550100');assert.equal(saved!.cameFrom,'Facebook or Instagram ad');assert.equal(saved!.adOrPost,'Protect your family');assert.equal(saved!.payerRequired,'No');assert.equal(saved!.age,35);
assert.ok(!('phone' in saved!),'number sent as whatsapp, not phone');
type('ok thanks');assert.equal(last.length,0,'quiet once done');

// 2. Direct message, student: payer questions, typed answers, wrong dates
session=null;type('hello');type('ok sure');assert.equal(body(),'What is your full name?','typed yes accepted');
type('Andre Smith');type('31/02/2008');assert.match(last[0].body,/^Please send the date of birth/,'impossible date re-asked');
type('3-8-2008');type('single');type('2');type('student');type('Student');
assert.match(body(),/person who would pay/);
type('Marcia Smith');type('01/01/2012');assert.match(last[0].body,/18 or older/,'payer under 18 refused');
type('01/01/1975');pick('Self employed');type('Shop owner');type('876 555 0199');type('3');
saved=parseWhatsAppLead(lead!,'12465550123',randomUUID(),today) as Record<string,unknown>|null;
assert.ok(saved,'student lead with payer passes');
assert.equal(saved!.payerRequired,'Yes');assert.equal((saved as Record<string,unknown>).payerName,'Marcia Smith');assert.equal(saved!.interest,'Taking care of my health (Health insurance)');assert.equal(saved!.cameFrom,'Direct message');

// 3. Restart, agent, Joanson replying, stale taps, expiry
session=null;type('hi');type('what is this');assert.equal(last[0].body,'Please tap one of the options below.','unclear answer to the opening question');
type('yes');type('Test Person');
say({choiceId:'interest:0'});assert.equal(last[0].body,'Please type your answer.','tap from an old message ignored');assert.match(body(),/date of birth/,'question asked again');
type('restart');assert.deepEqual(session!.answers,{cameFrom:'Direct message'});assert.equal(body(),'Hi, thanks for reaching out and taking this first step 😊. In order to better assist you, I’m going to ask you a few questions, is that okay?');
type('agent');assert.equal(session!.step,'handoff');type('hello?');assert.equal(last.length,0,'quiet while Joanson handles it');
session=null;type('hi');session=joansonReplied(session,now);type('Sure, thanks');assert.equal(last.length,0,'quiet after Joanson replies from the app');
now+=31*24*60*60*1000;type('hi again');assert.equal(body(),'Hi, thanks for reaching out and taking this first step 😊. In order to better assist you, I’m going to ask you a few questions, is that okay?','asks again after a month');
session={step:'questions',answers:{name:'X'},updatedAt:now,seen:[]};now+=8*24*60*60*1000;type('hi');assert.deepEqual(session!.answers,{cameFrom:'Direct message'},'half-finished chat restarts after a week');
// 4. Saying no to the questions gives Joanson's numbers and goes quiet
session=null;type('hi');pick('No thanks');assert.match(body(),/call Joanson on \+1 \(876\) 319-5639/);assert.equal(session!.step,'handoff');assert.equal(lead!.declined,'Yes','saying no still gives a lead');type('hello');assert.equal(last.length,0);assert.equal(lead,undefined,'only one lead per no');
session=null;type('Hi, I saw your ad',{sourceType:'ad',headline:'Protect your family',sourceUrl:'https://fb.me/abc'});type('no');assert.equal(session!.step,'handoff','typed no accepted');
const declined=parseWhatsAppLead(lead!,'18765550100',randomUUID(),today,'Keisha B');
assert.deepEqual({...declined,requestId:''},{entry:'WhatsApp lead',requestId:'',declined:'Yes',name:'Keisha B',whatsapp:'+18765550100',cameFrom:'Facebook or Instagram ad',adOrPost:'Protect your family',sourceUrl:'https://fb.me/abc'});
assert.equal(parseWhatsAppLead({declined:'Yes'},'18765550100',randomUUID(),today)!.name,'','no profile name is fine');
// GIP advert starts its own questionnaire and persists every specialist answer in the existing Help with column.
session=null;type('Hi, I am a security and I am interested in the GIP',{sourceType:'ad',headline:'Guards Income Protector',sourceUrl:'https://fb.me/gip'});
assert.match(body(),/Guards Income Protector/);pick('Yes, that’s fine');type('GIP Test');type('14/02/1991');pick('Married');pick('No, I don’t smoke');pick('Yes, employed');
assert.match(body(),/security company/);type('Example Security');type('Kingston');pick('Not sure');pick('Need more details');
assert.equal(session!.step,'done');saved=parseWhatsAppLead(lead!,'18765550100',randomUUID(),today) as Record<string,unknown>|null;
assert.ok(saved);assert.match(String(saved!.interest),/Example Security/);assert.match(String(saved!.interest),/Work parish: Kingston/);assert.match(String(saved!.interest),/Salary deduction: Not sure/);assert.match(String(saved!.interest),/Need more details/);assert.equal(saved!.adOrPost,'Guards Income Protector');
assert.equal(parseWhatsAppLead({...lead!,securityCompany:''},'18765550100',randomUUID(),today),null);
session=null;type('hello',{sourceType:'ad',headline:'Guards Income Protector'});assert.match(body(),/Guards Income Protector/);type('restart');assert.match(body(),/Guards Income Protector/);type('agent');type('GIP');assert.equal(last.length,0,'does not interrupt a human handoff');
console.log('WhatsApp flow passed, including GIP routing, complete answer persistence, referral routing, restart, human handoff and message limits.');
