import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
import {createHmac} from 'node:crypto';

// A fake spreadsheet: the WhatsApp Leads tab starts missing; any other tab write is recorded as a mistake.
function load(source){
  const tabs={},otherWrites=[];
  const makeSheet=(name)=>{const cells={};const rows=[];return {name,rows,setFrozenRows:()=>{},getLastRow:()=>1+rows.length,getRange:(r,c,h,w)=>({
    getValue:()=>cells[`${r},${c}`],
    getDisplayValues:()=>rows.map(row=>[String(row[20]).slice(1)]),
    setValues:values=>{if(r===1){values[0].forEach((v,i)=>cells[`1,${c+i}`]=v);}else{assert.equal(c,1);assert.equal(values[0].length,21);rows.push(...values);}}})};};
  const book={getSheetByName:n=>{if(n!=='WhatsApp Leads'){otherWrites.push(n);return null;}return tabs[n]??null;},insertSheet:n=>(tabs[n]=makeSheet(n))};
  const context=vm.createContext({LockService:{getScriptLock:()=>{let held=false;return {waitLock:()=>held=true,hasLock:()=>held,releaseLock:()=>held=false};}},PropertiesService:{getScriptProperties:()=>({getProperty:()=>'fixture-only'})},Utilities:{computeHmacSha256Signature:(data,key)=>Array.from(createHmac('sha256',key).update(data).digest())},SpreadsheetApp:{openById:id=>{assert.equal(id,'1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');return book;},flush:()=>{}},ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})}});
  vm.runInContext(source,context);
  return {context,tabs,otherWrites};
}
const lead={entry:'WhatsApp lead',requestId:'8f3c2a91-0000-4000-8000-123456789abc',name:'=HYPERLINK("x")',whatsapp:'+18765550100',dateOfBirth:'2007-03-10',age:19,employment:'Student',occupation:'Student',interest:'Health insurance',payerRequired:'Yes',payerName:'Marcia Smith',payerDateOfBirth:'1975-01-01',payerAge:51,payerEmployment:'Self employed',payerOccupation:'Shop owner',payerPhone:'876 555 0199',cameFrom:'Facebook or Instagram ad',adOrPost:'Protect your family',sourceUrl:'https://fb.me/x'};
const envelope=(data)=>{const timestamp=Date.now(),payload=JSON.stringify(data);return {postData:{contents:JSON.stringify({timestamp,payload,signature:createHmac('sha256','fixture-only').update(`${timestamp}.${payload}`).digest('hex')})}};};

// Updated script: creates the tab with headers, saves once, keeps formulas as text.
const updated=load(readFileSync('docs/booking-sheet.gs','utf8'));
assert.equal(updated.context.doPost(envelope(lead)).saved,true);
const tab=updated.tabs['WhatsApp Leads'];assert.ok(tab,'tab created');
assert.equal(tab.rows.length,1);assert.equal(tab.rows[0][1],'\'=HYPERLINK("x")');assert.equal(tab.rows[0][2],"'+18765550100");assert.equal(tab.rows[0][9],"'Marcia Smith");assert.equal(tab.rows[0][15],"'Facebook or Instagram ad");assert.equal(tab.rows[0][18],"'New lead");
assert.equal(updated.context.doPost(envelope(lead)).saved,true);assert.equal(tab.rows.length,1,'retries are not saved twice');
assert.equal(updated.context.doPost(envelope({...lead,requestId:'8f3c2a91-0000-4000-8000-123456789abd',occupation:''})).saved,false);
assert.deepEqual(updated.otherWrites,[],'no other tab touched');

// Script before the WhatsApp Leads tab (commit ff18081): a WhatsApp lead is rejected, not written to the Leads tab.
const before=load(execFileSync('git',['show','ff18081:docs/booking-sheet.gs'],{encoding:'utf8'}));
assert.equal(before.context.doPost(envelope(lead)).saved,false);
assert.deepEqual(before.otherWrites,[],'old script does not write the lead anywhere');
console.log('WhatsApp lead sheet passed: new tab with headers, payer and ad source columns, formula safety, deduplication, required fields, and old script rejects instead of misfiling.');
