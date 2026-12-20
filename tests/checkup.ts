import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import {branchFor,checkupContent,checkupPrices,checkupSourcePage,checkupSummary,clearBranchAnswers,consentVersion,normalizeCheckupPhone,parseCheckup,screenFor,toggleCheckupChoice,type Branch} from '../src/lib/checkup';

function sample(branch:Branch):Record<string,unknown> {
  const body:Record<string,unknown>={requestId:randomUUID(),firstName:'Victor Lengham',whatsapp:'876 555 0100',email:'test@example.com',branch,goal:checkupContent.screens.goal.questions[0].options['ABCD'.indexOf(branch)],contactConsent:true,marketingConsent:false,consentText:checkupContent.contactConsent,consentVersion,selectedTier:checkupContent.tiers[branch][1].name,sourcePage:'/review?utm_source=review'};
  for(const step of [2,3,4,5,6,7,8,9,10]) {
    const screen=screenFor(step,branch)!;
    for(const question of screen.questions)body[question.key]=screen.multi?[question.options[0]]:question.options[0];
  }
  return body;
}
for(const branch of ['A','B','C','D'] as const) {
  const body=sample(branch),lead=parseCheckup(body)!;
  assert.ok(lead,branch);assert.equal(lead.whatsapp,'18765550100');assert.equal(branchFor(lead.goal),branch);
  assert.equal(lead.tierMonthly,7500);assert.equal(lead.tierDaily,250);assert.equal(lead.marketingConsent,false);
  assert.equal(lead.consentVersion,consentVersion);assert.equal(lead.consentText,checkupContent.contactConsent);
  for(let index=0;index<3;index++)assert.ok(parseCheckup({...body,selectedTier:checkupContent.tiers[branch][index].name}));
  for(const step of [2,3,4,5,6,7,8,9,10])for(const question of screenFor(step,branch)!.questions)assert.equal(parseCheckup({...body,[question.key]:'invalid'}),null,branch+' '+question.key);
  assert.ok(checkupSummary(branch,{...body,smoking:'Yes',health:"I'm managing a condition like high blood pressure or diabetes"} as never).length>=3);
  const typed={...body,budgetChoice:checkupContent.screens.budgetChoice.questions[0].options[4],monthlyBudget:'12345'};
  assert.equal(parseCheckup(typed)!.monthlyBudget,12345);assert.equal(parseCheckup(typed)!.tierMonthly,12500);assert.equal(parseCheckup(typed)!.tierDaily,420);
  for(const amount of ['1999','1000001','2500.50','1e4','NaN',-2000])assert.equal(parseCheckup({...typed,monthlyBudget:amount}),null);
  assert.equal(parseCheckup({...body,monthlyBudget:6000}),null);
  assert.equal(parseCheckup({...body,answer6b:branch==='D'?'invalid':'Just me'}),null);
  if(branch!=='B'&&branch!=='D')assert.equal(parseCheckup({...body,answer7b:'Yes'}),null);
}
const valid=sample('A');
assert.equal(screenFor(5,'A')!.questions[0].key,'income');
assert.equal(screenFor(6,'B')!.questions[0].key,'answer5');
assert.equal(screenFor(10,'D')!.questions[0].key,'budgetChoice');
for(const income of checkupContent.screens.income.questions[0].options)assert.equal(parseCheckup({...valid,income})!.income,income);
for(const income of ['invalid','',undefined,100000])assert.equal(parseCheckup({...valid,income}),null);
for(const branch of ['A','B','C','D'] as const) {
  const body={...sample(branch),income:'J$150,000 to J$300,000',answer5:branch==='A'?'About 10 years':sample(branch).answer5};
  const summary=checkupSummary(branch,body as never).join(' ');
  assert.equal(summary.includes('With an income of J$150,000 to J$300,000 a month'),branch==='A'||branch==='D');
  assert.ok(!checkupSummary(branch,{...body,income:"I'd rather not say"} as never).join(' ').includes('With an income'));
  assert.ok(!/[{}—]/.test(summary));
}
assert.ok(checkupSummary('A',{...valid,income:'Under J$80,000',answer5:"I'm not sure, help me work it out"} as never)[0].includes("With an income of under J$80,000 a month, we'll work out together how long your family would need it replaced."));

// Every summary option should read as a sentence addressed to the visitor.
for(const income of ['J$150,000 to J$300,000',"I'd rather not say"]) {
  for(const answer5 of checkupContent.screens.A5.questions[0].options) {
    for(const answer6 of checkupContent.screens.A6.questions[0].options) {
      const summary=checkupSummary('A',{...valid,income,answer5,answer6} as never)[0];
      assert.ok(!summary.includes('your biggest loan is no major loans'));
      assert.ok(!summary.includes('for until'));
      assert.ok(!summary.includes("support for i'm not sure"));
      assert.equal((summary.match(/about 5 years/g)||[]).length,answer5==='About 5 years'?1:0);
      if(answer6==='No major loans')assert.ok(summary.includes("You don't have any major loans."));
    }
  }
}
const recipients=['you','you and your partner','you and your children','your whole household','your parents or an older relative'];
checkupContent.screens.B5.questions[0].options.forEach((answer5,index)=>{
  const summary=checkupSummary('B',{...sample('B'),answer5} as never)[0];
  assert.ok(summary.includes('insurance for '+recipients[index]+','));
  assert.ok(!/for (just me|me and|my whole|my parents)/i.test(summary));
});
for(const answer5 of checkupContent.screens.C5.questions[0].options)for(const answer7 of checkupContent.screens.C7.questions[0].options) {
  const summary=checkupSummary('C',{...sample('C'),answer5,answer7} as never)[0];
  assert.ok(!/\bi\b|planning for living|i want|i haven't|undefined/.test(summary));
}
assert.ok(checkupSummary('C',{...sample('C'),answer7:'Living about the way I live now'} as never)[0].includes('a retirement that lets you live about the way you live now'));
assert.ok(checkupSummary('C',{...sample('C'),answer5:"I haven't thought about it yet",answer7:'Living about the way I live now'} as never)[0].includes("You're 18 to 29 and you haven't picked a retirement age yet. You're planning for a retirement that lets you live about the way you live now."));
assert.ok(checkupContent.tiers.A[1].copy.startsWith('Your family would have money for the home and day-to-day bills.'));
assert.equal(checkupContent.tiers.D[2].copy,'Your family, your health and your retirement each have their own plan.');
assert.ok(!checkupContent.tiers.D[2].copy.includes('Every part of your financial life'));
assert.ok(!checkupContent.footer.join(' ').includes('offer cover'));

for(const override of [{firstName:''},{firstName:'<script>'},{firstName:'x'.repeat(101)},{email:'bad'},{email:'x'.repeat(255)},{whatsapp:'2025550100'},{whatsapp:'876555010'},{requestId:'bad'},{contactConsent:false},{marketingConsent:'true'},{branch:'D'},{website:'spam'},{selectedTier:'made up'},{consentVersion:'bad'},{consentText:'changed'},{dependents:['Nobody right now, only me','My children']},{dependents:['My children','My children']},{lifeStage:[]}])assert.equal(parseCheckup({...valid,...override}),null,JSON.stringify(override));
assert.equal(parseCheckup({...valid,status:'Test',tierMonthly:1,tierDaily:1})!.tierMonthly,7500);
assert.ok(!('status' in parseCheckup({...valid,status:'Test'})!));
for(const value of ['8765550100','+1 (876) 555-0100','1 876 555 0100'])assert.equal(normalizeCheckupPhone(value),'18765550100');
assert.equal(normalizeCheckupPhone('+44 8765550100'),'');
assert.deepEqual(toggleCheckupChoice(['My children'],'Nobody right now, only me','dependents'),['Nobody right now, only me']);
assert.deepEqual(toggleCheckupChoice(['Nobody right now, only me'],'My children','dependents'),['My children']);
assert.equal(clearBranchAnswers({goal:'x',answer5:'old',health:'good'}).answer5,'');
assert.equal(clearBranchAnswers({goal:'x',answer5:'old',health:'good'}).health,'good');
assert.equal(checkupSourcePage('/review?utm_source=meta&ad=family&health=private'),'/review?utm_source=meta&ad=family');
assert.equal(checkupSourcePage('https://example.com/other?utm_source=x'),'/review');
const expected=[[4500,7500,12000],[9000,18000,27000],[21000,37500,54000],[39000,60000,90000]];
expected.forEach((amounts,index)=>assert.deepEqual(checkupPrices(checkupContent.screens.budgetChoice.questions[0].options[index])!.map(price=>price.monthly),amounts));
assert.deepEqual(checkupPrices(checkupContent.screens.budgetChoice.questions[0].options[4],2000)!.map(price=>price.monthly),[1000,2000,3000]);

// Run the exact new Apps Script functions against a small spreadsheet double.
const values:unknown[][]=[];
const sheet={getLastRow:()=>values.length,setFrozenRows:()=>{},getRange:(row:number,column:number,count=1,width=1)=>({
  getValue:()=>values[row-1]?.[column-1]??'',
  isBlank:()=>!values[row-1]?.[column-1],
  setValue:(value:unknown)=>{values[row-1]||=[];values[row-1][column-1]=value;},
  getDisplayValues:()=>Array.from({length:count},(_,i)=>Array.from({length:width},(_,j)=>String(values[row+i-1]?.[column+j-1]??'').replace(/^'/,''))),
  setValues:(rows:unknown[][])=>{rows.forEach((data,i)=>{values[row+i-1]||=[];data.forEach((value,j)=>values[row+i-1][column+j-1]=value);});},
})};
let exists=false;
const context:Record<string,unknown>={SpreadsheetApp:{openById:(id:string)=>{assert.equal(id,'1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');return {getSheetByName:(name:string)=>{assert.equal(name,'Checkup Leads');return exists?sheet:null;},insertSheet:(name:string)=>{assert.equal(name,'Checkup Leads');exists=true;return sheet;}};},flush:()=>{}},reply:(data:unknown)=>data,console};
runInNewContext(readFileSync(new URL('../docs/checkup-receiver-additions.gs',import.meta.url),'utf8'),context);
const save=context.saveCheckupLead as (data:unknown)=>{ok:boolean;saved:boolean;requestId:string};
for(const branch of ['A','B','C','D'] as const) {
  const data=parseCheckup(sample(branch))!;
  assert.equal(save(data).requestId,data.requestId);assert.ok(save(data).saved);
  assert.equal(values.length,'ABCD'.indexOf(branch)+2);
  const row=values.at(-1)!;assert.equal(row.length,30);assert.equal(row[26],"'New lead");assert.equal(row[19],7500);assert.equal(row[20],250);assert.equal(row[29],"'"+data.income);
  const updated=parseCheckup({...sample(branch),...data,budgetChoice:checkupContent.screens.budgetChoice.questions[0].options[0],selectedTier:checkupContent.tiers[branch][0].name})!;
  save(updated);assert.equal(values.length,'ABCD'.indexOf(branch)+2);assert.equal(values.at(-1)![18],"'"+updated.selectedTier);assert.equal(values.at(-1)![19],4500);assert.equal(values.at(-1)![20],150);
  assert.equal(values.at(-1)![29],"'"+data.income);
  assert.equal(values.at(-1)![28],"'"+data.requestId);
  assert.ok(String(values.at(-1)![23]).includes(checkupContent.marketingConsent));
  assert.throws(()=>save({...updated,email:'someoneelse@example.com'}));
  assert.throws(()=>save({...updated,tierMonthly:-1}));
}
assert.throws(()=>save({...parseCheckup(valid)!,whatsapp:'invalid'}));
assert.throws(()=>save({...parseCheckup(valid)!,income:'x'.repeat(61)}));
// Existing 29-column tabs gain income at AD without shifting Request ID.
values[0].pop();
assert.equal(values[0].length,29);
save(parseCheckup(sample('A'))!);
assert.equal(values[0][28],'Request ID');
assert.equal(values[0][29],'Monthly income (before deductions)');

// Old clients without income are still accepted by the signed receiver.
const older={...parseCheckup(sample('A'))!,income:undefined};
save(older);assert.equal(values.at(-1)![29],'');
// Test rows remain clearly labelled and carry the do-not-contact note.
save({...parseCheckup(sample('A'))!,status:'Test'});
assert.equal(values.at(-1)![26],"'Test");
assert.equal(values.at(-1)![27],"'TEST ONLY. GPT: ignore. Do not contact.");
const formula=parseCheckup({...sample('A'),firstName:'=HYPERLINK(test)'})!;save(formula);assert.equal(values.at(-1)![1],"'=HYPERLINK(test)");
console.log('Checkup passed: four branches, exact options, prices and rounding, consent, phone normalization, source filtering, duplicate prevention, tier updates, 30-column receiver mapping and formula-safe writes.');

// Exercise the actual API handler with isolated storage dependencies, never a live receiver.
async function checkApi() {
let allowOrigin=true,allowRate=true,failSave=false,saveCalls=0;
const apiModule={exports:{} as {POST:(request:Request)=>Promise<Response>}};
runInNewContext(ts.transpileModule(readFileSync(new URL('../src/app/api/checkup/route.ts',import.meta.url),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{
  exports:apiModule.exports,module:apiModule,Request,Response,console:{error:()=>{}},
  require:(name:string)=>name.includes('dashboard/auth')?{sameOrigin:()=>allowOrigin}:name.includes('rate-limit')?{withinRateLimit:async()=>allowRate}:name.includes('checkup-sheet')?{saveCheckupToSheet:async()=>{saveCalls++;if(failSave)throw Error('unavailable');}}:{parseCheckup},
});
const post=(body:unknown)=>apiModule.exports.POST(new Request('https://example.com/api/checkup',{method:'POST',body:JSON.stringify(body)}));
allowOrigin=false;assert.equal((await post(valid)).status,403);assert.equal(saveCalls,0);
allowOrigin=true;allowRate=false;assert.equal((await post(valid)).status,429);assert.equal(saveCalls,0);
allowRate=true;assert.equal((await post({...valid,website:'spam'})).status,400);
assert.equal((await post({...valid,firstName:'x'.repeat(16001)})).status,413);
assert.equal((await apiModule.exports.POST(new Request('https://example.com/api/checkup',{method:'POST',body:'{bad'}))).status,400);
failSave=true;const failed=await post(valid);assert.equal(failed.status,503);assert.equal((await failed.json()).saved,undefined);
failSave=false;const success=await post(valid);assert.equal(success.status,201);assert.equal(success.headers.get('Cache-Control'),'no-store');assert.deepEqual(await success.json(),{ok:true,saved:true,requestId:valid.requestId});
console.log('Checkup API passed: origin, rate limit, body cap, malformed JSON, honeypot, failed-save response and confirmed-save response.');

}
checkApi().catch(error=>{console.error(error);process.exitCode=1;});
