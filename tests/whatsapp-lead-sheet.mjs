import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
import {createHmac} from 'node:crypto';

// A fake spreadsheet: the WhatsApp Leads tab starts missing; any other tab write is recorded as a mistake.
function load(source,tabs={}){
  const otherWrites=[];
  // Row 1 is the header; data rows are arrays. Column numbers start at 1.
  const makeSheet=(name)=>{const header=[];const rows=[];return {name,header,rows,setFrozenRows:()=>{},getLastRow:()=>1+rows.length,
    insertColumnsAfter:(after,n)=>{header.splice(after,0,...Array(n).fill(''));rows.forEach(row=>row.splice(after,0,...Array(n).fill('')));},
    getRange:(r,c,h,w)=>({
    getValue:()=>r===1?header[c-1]:rows[r-2]?.[c-1],
    getDisplayValues:()=>rows.slice(r-2,r-2+h).map(row=>[String(row[c-1]).replace(/^'/,'')]),
    setValues:values=>{if(r===1){values[0].forEach((v,i)=>header[c-1+i]=v);}else{assert.equal(c,1);assert.equal(values[0].length,header.length);rows.push(...values);}}})};};
  const book={tabs,getSheetByName:n=>{if(n!=='WhatsApp Leads'){otherWrites.push(n);return null;}return tabs[n]??null;},insertSheet:n=>(tabs[n]=makeSheet(n))};
  const mail=[];
  const context=vm.createContext({MailApp:{sendEmail:(to,subject,body)=>mail.push({to,subject,body})},LockService:{getScriptLock:()=>{let held=false;return {waitLock:()=>held=true,hasLock:()=>held,releaseLock:()=>held=false};}},PropertiesService:{getScriptProperties:()=>({getProperty:()=>'fixture-only'})},Utilities:{computeHmacSha256Signature:(data,key)=>Array.from(createHmac('sha256',key).update(data).digest())},SpreadsheetApp:{openById:id=>{assert.equal(id,'1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');return book;},flush:()=>{}},ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})}});
  vm.runInContext(source,context);
  return {context,tabs,otherWrites,mail};
}
const lead={entry:'WhatsApp lead',requestId:'8f3c2a91-0000-4000-8000-123456789abc',name:'=HYPERLINK("x")',whatsapp:'+18765550100',dateOfBirth:'2007-03-10',age:19,maritalStatus:'Single',smokingStatus:'Non-smoker',employment:'Student',occupation:'Student',interest:'Health insurance',payerRequired:'Yes',payerName:'Marcia Smith',payerDateOfBirth:'1975-01-01',payerAge:51,payerEmployment:'Self employed',payerOccupation:'Shop owner',payerPhone:'876 555 0199',cameFrom:'Facebook or Instagram ad',adOrPost:'Protect your family',sourceUrl:'https://fb.me/x'};
const envelope=(data)=>{const timestamp=Date.now(),payload=JSON.stringify(data);return {postData:{contents:JSON.stringify({timestamp,payload,signature:createHmac('sha256','fixture-only').update(`${timestamp}.${payload}`).digest('hex')})}};};

// Updated script: creates the tab with headers, saves once, keeps formulas as text.
const updated=load(readFileSync('docs/booking-sheet.gs','utf8'));
assert.equal(updated.context.doPost(envelope(lead)).saved,true);
const tab=updated.tabs['WhatsApp Leads'];assert.ok(tab,'tab created');
assert.equal(tab.rows.length,1);assert.equal(tab.rows[0][1],'\'=HYPERLINK("x")');assert.equal(tab.rows[0][2],"'+18765550100");
const col=name=>tab.rows[0][tab.header.indexOf(name)];
assert.equal(col('Marital status'),"'Single");assert.equal(col('Smoker'),"'Non-smoker");assert.equal(col('Payer name'),"'Marcia Smith");assert.equal(col('Came from'),"'Facebook or Instagram ad");assert.equal(col('Status'),"'New lead");
assert.equal(updated.context.doPost(envelope(lead)).saved,true);assert.equal(tab.rows.length,1,'retries are not saved twice');
assert.equal(updated.context.doPost(envelope({...lead,requestId:'8f3c2a91-0000-4000-8000-123456789abd',occupation:''})).saved,false);
// Someone who said no: saved with only their number, profile name and source.
assert.equal(updated.context.doPost(envelope({entry:'WhatsApp lead',requestId:'8f3c2a91-0000-4000-8000-1234567890aa',declined:'Yes',name:'Keisha B',whatsapp:'+18765550111',cameFrom:'Facebook or Instagram ad',adOrPost:'Protect your family',sourceUrl:''})).saved,true);
const no=tab.rows.at(-1),at=name=>no[tab.header.indexOf(name)];
assert.equal(at('Name'),"'Keisha B");assert.equal(at('WhatsApp number'),"'+18765550111");assert.equal(at('Date of birth'),'');assert.equal(at('Status'),"'Said no to questions");assert.equal(at('Notes'),"'Name is from their WhatsApp profile");
assert.equal(updated.context.doPost(envelope({entry:'WhatsApp lead',requestId:'8f3c2a91-0000-4000-8000-1234567890ab',name:'X',whatsapp:'+18765550112'})).saved,false,'a lead without answers that did not say no is still rejected');
// Health alerts: fixed recipients, problem and fixed emails, nothing written to the sheet.
assert.equal(updated.context.doPost(envelope({entry:'WhatsApp alert',requestId:'8f3c2a91-0000-4000-8000-1234567890ac',kind:'problem',problems:['the access token has expired'],to:'someone@else.com'})).saved,true);
assert.equal(updated.mail.length,1);assert.equal(updated.mail[0].to,'joanson@joansonbjames.com,joansonltd@gmail.com','recipients fixed in the script');assert.match(updated.mail[0].body,/- the access token has expired/);
assert.equal(updated.context.doPost(envelope({entry:'WhatsApp alert',requestId:'8f3c2a91-0000-4000-8000-1234567890ad',kind:'fixed'})).saved,true);assert.match(updated.mail[1].subject,/working again/);
assert.equal(updated.context.doPost(envelope({entry:'WhatsApp alert',requestId:'8f3c2a91-0000-4000-8000-1234567890ae',kind:'spam'})).saved,false);assert.equal(updated.mail.length,2);
assert.deepEqual(updated.otherWrites,[],'no other tab touched');

// A tab made by the first WhatsApp Leads script (commit 288044e, no marital or smoker columns):
// the new script inserts the two columns after Age and earlier rows stay lined up.
const oldTabs={};
const first=load(execFileSync('git',['show','288044e:docs/booking-sheet.gs'],{encoding:'utf8'}),oldTabs);
assert.equal(first.context.doPost(envelope(lead)).saved,true);
const migrated=oldTabs['WhatsApp Leads'];assert.equal(migrated.header.length,21);
const second=load(readFileSync('docs/booking-sheet.gs','utf8'),oldTabs);
assert.equal(second.context.doPost(envelope({...lead,requestId:'8f3c2a91-0000-4000-8000-123456789abe'})).saved,true);
assert.deepEqual(migrated.header.slice(4,8),['Age','Marital status','Smoker','Employment']);assert.equal(migrated.header[22],'Request ID');
assert.equal(migrated.rows[0][7],"'Student",'old row shifted with its header');assert.equal(migrated.rows[0][5],'');
assert.equal(migrated.rows[1][5],"'Single");assert.equal(migrated.rows[1][22],"'8f3c2a91-0000-4000-8000-123456789abe");
assert.equal(second.context.doPost(envelope(lead)).saved,true);assert.equal(migrated.rows.length,2,'old row still found as a duplicate');

// Script before the WhatsApp Leads tab (commit ff18081): a WhatsApp lead is rejected, not written to the Leads tab.
const before=load(execFileSync('git',['show','ff18081:docs/booking-sheet.gs'],{encoding:'utf8'}));
assert.equal(before.context.doPost(envelope(lead)).saved,false);
assert.deepEqual(before.otherWrites,[],'old script does not write the lead anywhere');
console.log('WhatsApp lead sheet passed: new tab with headers, payer and ad source columns, formula safety, deduplication, required fields, leads who said no, alert emails to fixed addresses, and old script rejects instead of misfiling, and an existing tab gets marital and smoker columns added in place.');
