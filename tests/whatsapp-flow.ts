import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {handle,submitted,requestBody,type Session,type Reply,type Incoming} from '../src/lib/whatsapp/flow';
import {parseQuoteRequest} from '../src/lib/quote-request';

let session:Session|null=null,now=Date.UTC(2026,11,7,12),last:Reply[]=[];
function say(input:Incoming){const r=handle(session,input,now+=1000);session=r.session;last=r.replies;return r;}
const tap=(choiceId:string)=>say({choiceId});
const type=(text:string)=>say({text});
const rowId=(title:string)=>{const r=last.at(-1)!;const items=r.kind==='list'?r.rows:r.kind==='buttons'?r.buttons:[];const hit=items.find(i=>i.title===title);assert.ok(hit,`option "${title}" offered`);return hit.id;};
const pick=(title:string)=>tap(rowId(title));

// WhatsApp limits: 3 buttons of 20 characters, 10 list rows of 24 (description 72), body 1024.
function checkLimits(replies:Reply[]){for(const r of replies){
  if(r.kind==='buttons'){assert.ok(r.buttons.length<=3);r.buttons.forEach(b=>assert.ok(b.title.length<=20,b.title));assert.ok(r.body.length<=1024);}
  if(r.kind==='list'){assert.ok(r.rows.length<=10);r.rows.forEach(x=>{assert.ok(x.title.length<=24,x.title);assert.ok((x.description??'').length<=72,x.description);});assert.ok(r.body.length<=1024);}
}}

// 1. Employed adult, all taps, email skipped
type('Hi');assert.equal(session!.step,'questions');checkLimits(last);
assert.equal((last[0] as {body:string}).body,'Hi, thanks for messaging Joanson Baptiste James. Where are you with insurance right now?','first message goes straight to the first question');
assert.doesNotMatch(JSON.stringify(last),/privacy/i,'no privacy notice');
for(const step of [()=>pick('No insurance yet'),()=>pick('Life cover for family'),()=>type('Keisha Brown'),()=>type('14/02/1991'),()=>pick('Female'),()=>pick('Jamaica'),()=>pick('Single'),()=>pick('Non-smoker'),()=>pick('Yes, employed'),()=>type('Security guard'),()=>pick('J$3M to J$5M'),()=>pick('Skip'),()=>pick('Skip')]){step();checkLimits(last);}
assert.equal(session!.step,'confirm');
assert.match((last[0] as {body:string}).body,/Name: Keisha Brown/);
let r=pick('Send request');assert.ok(r.submit);
let quote=parseQuoteRequest(requestBody(r.submit!,'18765550100',randomUUID()),new Date('2026-12-07'));
assert.ok(quote,'employed request passes the website checks');
assert.equal(quote!.phone,'+18765550100');assert.equal(quote!.payerRequired,'No');assert.equal(quote!.income,'J$3 million to J$5 million');assert.equal(quote!.sourcePage,'WhatsApp');
session=submitted(session!,now).session;assert.equal(session.step,'done');assert.deepEqual(session.answers,{},'answers cleared after saving');
type('thanks!');assert.equal(last.length,0,'quiet after sending');
type('quote');assert.equal(session!.step,'questions','"quote" starts again');

// 2. Student with a payer, typed answers, a wrong date, another country, group plan
session=null;type('hello');
pick('I have insurance');pick('Group plans for a team');assert.equal((last[0] as {body:string}).body,'Does the group have more than 10 people?');type('yes');
type('Andre Smith');
type('31/02/2008');assert.equal((last[0] as {body:string}).body.startsWith('Please send the date of birth'),true,'invalid date re-asked');
type('3-8-2008');type('male');pick('Another country');type('Barbados');type('2');type('Smoker');pick('Student');type('Student');pick('Not sure yet');
type('andre@example.com');pick('Yes, email me');
assert.match((last[0] as {body:string}).body,/person who will pay/);
type('Marcia Smith');type('01/01/2010');assert.match((last[0] as {body:string}).body,/18 or older/,'payer under 18 refused');
type('01/01/1975');pick('Female');pick('Jamaica');pick('Married');pick('Non-smoker');pick('Self employed');type('Shop owner');type('876 555 0199');pick('Skip');type('Please call after 5');
assert.equal(session!.step,'confirm');
r=pick('Send request');
quote=parseQuoteRequest(requestBody(r.submit!,'12465550123',randomUUID()),new Date('2026-12-07'));
assert.ok(quote,'student request with payer passes the website checks');
assert.equal(quote!.payerRequired,'Yes');assert.equal(quote!.payerName,'Marcia Smith');assert.equal(quote!.country,'Barbados');assert.equal(quote!.groupRates,'Yes');assert.equal(quote!.moreThan10,'Yes');assert.equal(quote!.emailPermission,'Permission given');assert.equal(quote!.maritalStatus,'Married');assert.equal(quote!.comments,'Please call after 5');

// 3. Restart, handoff, stale taps, expiry
session=null;type('hi');pick('No insurance yet');
tap('payout:0');assert.equal((last[0] as {body:string}).body,'Please tap one of the options below.','old button ignored');
type('restart');assert.deepEqual(session!.answers,{});
type('agent');assert.equal(session!.step,'handoff');type('are you there?');assert.equal(last.length,0,'quiet while Joanson handles it');
now+=8*24*60*60*1000;type('hi again');assert.equal(session!.step,'questions','first question again after a week');assert.deepEqual(session!.answers,{});
console.log('WhatsApp flow passed: full employed and student-with-payer conversations, typed answers, date checks, payer age, restart, handoff, expiry and WhatsApp size limits.');
