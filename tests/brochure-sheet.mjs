import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createHmac} from 'node:crypto';
const rows=[];let locked=false;
const sheet={getLastRow:()=>5+rows.length,getRange:(r,c,h,w)=>({getValue:()=>r==='B5'?'Name':'Request ID',getDisplayValues:()=>rows.map(row=>[row[12].slice(1)]),setValues:values=>{assert.equal(c,2);assert.equal(w,14);assert.equal(values[0].length,14);rows.push(...values)}})};
const context=vm.createContext({LockService:{getScriptLock:()=>({waitLock:()=>locked=true,hasLock:()=>locked,releaseLock:()=>locked=false})},PropertiesService:{getScriptProperties:()=>({getProperty:()=> 'fixture-only'})},Utilities:{computeHmacSha256Signature:(data,key)=>Array.from(createHmac('sha256',key).update(data).digest())},SpreadsheetApp:{openById:id=>{assert.equal(id,'1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');return {getSheetByName:name=>{assert.equal(name,'Brochure Requests');return sheet}}},flush:()=>{}},ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})}});
vm.runInContext(readFileSync('docs/booking-sheet.gs','utf8'),context);
const data={requestId:'8f3c2a91-0000-4000-8000-123456789abc',entry:'Brochure request',name:'=FORMULA()',phone:'+12025550147',email:'test@example.invalid',product:'Sagicor Purple Shield',type:'life-insurance',age:'18 to 25',pageId:'1.1',utmSource:'test',contactConsent:true,consentText:'By requesting these brochures, you agree to be contacted about this request using the contact information provided. Your email and WhatsApp contact preferences will be respected.'};
const envelope=(change={})=>{const timestamp=Date.now(),payload=JSON.stringify(data);return {postData:{contents:JSON.stringify({timestamp,payload,signature:createHmac('sha256','fixture-only').update(`${timestamp}.${payload}`).digest('hex'),...change})}}};
assert.equal(context.doPost(envelope()).saved,true);assert.equal(rows.length,1);assert.equal(rows[0][0],"'=FORMULA()");assert.equal(rows[0][3],"'Sagicor Purple Shield");assert.equal(rows[0][6],"'1.1");assert.equal(rows[0][8],"'"+data.consentText);assert.equal(rows[0][12],"'"+data.requestId);
assert.equal(context.doPost(envelope()).saved,true);assert.equal(rows.length,1);
assert.equal(context.doPost(envelope({signature:'bad'})).saved,false);assert.equal(context.doPost(envelope({timestamp:0})).saved,false);assert.equal(locked,false);assert.equal('rows' in context.doGet(),false);
console.log('Brochure receiver passed: fixed tab,14 columns, metadata and consent, formula safety, deduplication and signature rejection.');
import ts from 'typescript';
const source=readFileSync('src/lib/brochure-sheet.ts','utf8').replace(/^import 'server-only';\r?\n/,'').replace(/^import \{ brochureConsent.*\r?\n/m,'const brochureConsent="By requesting these brochures, you agree to be contacted about this request using the contact information provided. Your email and WhatsApp contact preferences will be respected.";\n');
const compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {saveBrochureToSheet}=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
process.env.BOOKING_SHEET_WEBHOOK_URL='https://script.google.com/macros/s/fixture/exec';process.env.BOOKING_SHEET_WEBHOOK_SECRET='fixture-only';
const originalFetch=globalThis.fetch;
for(const permission of ['Yes','No']){
 globalThis.fetch=async(url,options)=>{const envelope=JSON.parse(options.body),payload=JSON.parse(envelope.payload);assert.equal(payload.messagingPermission,permission);assert.equal(payload.consentText,'By requesting these brochures, you agree to be contacted about this request using the contact information provided. Your email and WhatsApp contact preferences will be respected. WhatsApp permission: '+(permission==='Yes'?'given':'not given')+'. Email permission: not given.');return Response.json({ok:true,saved:true,requestId:data.requestId})};
 await saveBrochureToSheet({...data,messagingPermission:permission});
}
globalThis.fetch=originalFetch;delete process.env.BOOKING_SHEET_WEBHOOK_URL;delete process.env.BOOKING_SHEET_WEBHOOK_SECRET;
console.log('Phone permission delivery passed: unchecked explicitly not given, checked explicitly given.');
