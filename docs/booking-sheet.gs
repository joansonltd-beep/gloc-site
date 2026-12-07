// Opens only the fixed Joanson Leads spreadsheet.
// Bound to Joanson™ Leads. Never return rows or accept unsigned requests.
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var envelope = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('BOOKING_SHEET_WEBHOOK_SECRET');
    if (!secret || typeof envelope.payload !== 'string' || envelope.payload.length > 16384 || typeof envelope.timestamp !== 'number' || Math.abs(Date.now()-envelope.timestamp)>300000) throw Error('Rejected');
    var expected = Utilities.computeHmacSha256Signature(envelope.timestamp+'.'+envelope.payload,secret).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');
    if (typeof envelope.signature !== 'string' || envelope.signature.length !== expected.length) throw Error('Rejected');
    var difference=0;
    for(var i=0;i<expected.length;i++) difference |= expected.charCodeAt(i)^envelope.signature.charCodeAt(i);
    if(difference) throw Error('Rejected');
    var data=JSON.parse(envelope.payload);
    // WhatsApp leads carry `whatsapp`, not `phone`, so they are routed before the general checks below.
    if(data.entry==='WhatsApp lead'){lock.waitLock(10000);return saveWhatsAppLead(data);}
    if(data.entry==='WhatsApp alert') return sendWhatsAppAlert(data);
    if(!/^[0-9a-f-]{36}$/i.test(data.requestId) || !data.name || !data.phone) throw Error('Rejected');
    lock.waitLock(10000);
    if(data.entry==='Quote request') return saveQuoteRequest(data);
    if(data.entry==='Brochure request') return saveBrochureRequest(data);
    var sheet=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s').getSheetByName('Leads');
    if(!sheet || sheet.getRange('B5').getValue()!=='Name' || sheet.getRange('AC5').getValue()!=='Request ID') throw Error('Sheet changed');
    var last=sheet.getLastRow();
    if(last>=6 && sheet.getRange(6,29,last-5,1).getDisplayValues().some(function(row){return row[0]===data.requestId;})) return reply({ok:true,saved:true,requestId:data.requestId});
    var receivedAt=new Date().toISOString();
    var list=function(value){return Array.isArray(value)?value.join(', '):'';};
    var row=[data.name,data.phone,data.email,data.emailConsent?'Permission given':'Permission not given',data.dateOfBirth,data.employment,data.employmentBasis,data.incomeAmount,data.incomeType,data.incomeFrequency,data.goal,data.currentCover,data.method,data.messagingPermission,list(data.contactDays),list(data.contactWindows),data.notes,'New lead','','',data.company,data.headcount,data.coverAmount,data.purpose,data.entry,receivedAt,receivedAt,data.requestId,'1',JSON.stringify(Object.assign({},data,{receivedAt:receivedAt}))];
    // Prefix strings so spreadsheet formulas in visitor input remain literal text.
    row=row.map(function(value){return value===undefined || value===null?'':"'"+String(value);});
    sheet.getRange(Math.max(6,last+1),2,1,30).setValues([row]);
    SpreadsheetApp.flush();
    return reply({ok:true,saved:true,requestId:data.requestId});
  } catch(error) {
    return reply({ok:false,saved:false});
  } finally {
    if(lock.hasLock()) lock.releaseLock();
  }
}
function doGet(){return reply({ok:true,service:'Joanson booking intake'});}
function reply(body){return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);}

function saveBrochureRequest(data) {
  if(!data.email || !data.product || !data.pageId || data.contactConsent!==true) throw Error('Rejected');
  var sheet=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s').getSheetByName('Brochure Requests');
  if(!sheet || sheet.getRange('B5').getValue()!=='Name' || sheet.getRange('N5').getValue()!=='Request ID') throw Error('Sheet changed');
  var last=sheet.getLastRow();
  if(last>=6 && sheet.getRange(6,14,last-5,1).getDisplayValues().some(function(row){return row[0]===data.requestId;})) return reply({ok:true,saved:true,requestId:data.requestId});
  var receivedAt=new Date().toISOString();
  var row=[data.name,data.phone,data.email,data.product,data.type,data.age,data.pageId,data.utmSource,data.consentText,receivedAt,'New request','',data.requestId,JSON.stringify(Object.assign({},data,{receivedAt:receivedAt}))];
  row=row.map(function(value){return value===undefined || value===null?'':"'"+String(value);});
  sheet.getRange(Math.max(6,last+1),2,1,14).setValues([row]);
  SpreadsheetApp.flush();
  return reply({ok:true,saved:true,requestId:data.requestId});
}

function saveQuoteRequest(data) {
  if(data.contactConsent!==true || !data.dateOfBirth || !data.interest || !data.employment || !data.maritalStatus || !data.smokingStatus) throw Error('Rejected');
  var sheet=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s').getSheetByName('Quote Requests');
  if(!sheet || sheet.getRange('B5').getValue()!=='Name' || sheet.getRange('AE5').getValue()!=='Request ID') throw Error('Sheet changed');
  var last=sheet.getLastRow();
  if(last>=6 && sheet.getRange(6,31,last-5,1).getDisplayValues().some(function(row){return row[0]===data.requestId;})) return reply({ok:true,saved:true,requestId:data.requestId});
  var receivedAt=new Date().toISOString();
  var row=[data.name,data.title,data.phone,data.email,data.emailPermission,data.dateOfBirth,data.age,data.gender,data.country,data.maritalStatus,data.smokingStatus,data.employment,data.employmentBasis,data.occupation,data.company,data.insuranceStatus,data.interest,data.securityGuard,data.groupRates,data.moreThan10,data.income,data.bestTime,data.comments,data.consentText,data.whatsappPermission,receivedAt,'New request','',data.sourcePage,data.requestId,JSON.stringify(Object.assign({},data,{receivedAt:receivedAt}))];
  row=row.map(function(value){return value===undefined || value===null?'':"'"+String(value);});
  sheet.getRange(Math.max(6,last+1),2,1,31).setValues([row]);
  SpreadsheetApp.flush();
  return reply({ok:true,saved:true,requestId:data.requestId});
}

function saveWhatsAppLead(data) {
  var declined=data.declined==='Yes';
  // Someone who said no to the questions is still saved: their number, WhatsApp profile name and where they came from.
  if(!/^[0-9a-f-]{36}$/i.test(data.requestId) || !data.whatsapp || (!declined && (!data.name || !data.dateOfBirth || !data.employment || !data.occupation || !data.interest))) throw Error('Rejected');
  var book=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');
  var headers=['Received at','Name','WhatsApp number','Date of birth','Age','Marital status','Smoker','Employment','Occupation','Help with','Payer needed','Payer name','Payer date of birth','Payer age','Payer employment','Payer occupation','Payer phone','Came from','Ad or post','Link','Status','Notes','Request ID'];
  var sheet=book.getSheetByName('WhatsApp Leads');
  if(!sheet){sheet=book.insertSheet('WhatsApp Leads');sheet.getRange(1,1,1,headers.length).setValues([headers]);sheet.setFrozenRows(1);}
  // A tab made before marital status and smoker were asked gets those two columns added after Age.
  if(sheet.getRange(1,6).getValue()==='Employment' && sheet.getRange(1,21).getValue()==='Request ID'){sheet.insertColumnsAfter(5,2);sheet.getRange(1,6,1,2).setValues([['Marital status','Smoker']]);}
  if(sheet.getRange(1,23).getValue()!=='Request ID') throw Error('Sheet changed');
  var last=sheet.getLastRow();
  if(last>=2 && sheet.getRange(2,23,last-1,1).getDisplayValues().some(function(row){return row[0]===data.requestId;})) return reply({ok:true,saved:true,requestId:data.requestId});
  var row=[new Date().toISOString(),data.name,data.whatsapp,data.dateOfBirth,data.age,data.maritalStatus,data.smokingStatus,data.employment,data.occupation,data.interest,data.payerRequired,data.payerName,data.payerDateOfBirth,data.payerAge,data.payerEmployment,data.payerOccupation,data.payerPhone,data.cameFrom,data.adOrPost,data.sourceUrl,declined?'Said no to questions':'New lead',declined && data.name?'Name is from their WhatsApp profile':'',data.requestId];
  row=row.map(function(value){return value===undefined || value===null?'':"'"+String(value);});
  sheet.getRange(Math.max(2,last+1),1,1,row.length).setValues([row]);
  SpreadsheetApp.flush();
  return reply({ok:true,saved:true,requestId:data.requestId});
}

// Health alerts from the website's daily WhatsApp check. The recipients are fixed here,
// so a request can't send email anywhere else.
var WHATSAPP_ALERT_TO='joanson@joansonbjames.com,joansonltd@gmail.com';
function sendWhatsAppAlert(data) {
  if(!/^[0-9a-f-]{36}$/i.test(data.requestId) || (data.kind!=='problem' && data.kind!=='fixed')) throw Error('Rejected');
  var problems=(Array.isArray(data.problems)?data.problems:[]).slice(0,8).map(function(p){return '- '+String(p).slice(0,300);});
  if(data.kind==='fixed'){
    MailApp.sendEmail(WHATSAPP_ALERT_TO,'WhatsApp assistant is working again','The website\'s daily check found no problems with the WhatsApp assistant on +1 876-312-0015. It is replying again.');
  } else {
    MailApp.sendEmail(WHATSAPP_ALERT_TO,'WhatsApp assistant needs attention','The WhatsApp assistant on +1 876-312-0015 may not be replying to people.\n\nWhat the check found:\n'+problems.join('\n')+'\n\nMost often this is the access token. To fix it: business.facebook.com, Settings, System users, generate a new token (expiry Never, permissions whatsapp_business_messaging and whatsapp_business_management), then paste it into WHATSAPP_ACCESS_TOKEN in Vercel and redeploy.\n\nYou\'ll get one email a day while the problem lasts, and one when it\'s fixed.');
  }
  return reply({ok:true,saved:true,requestId:data.requestId});
}

// Run this once from the Apps Script editor (select it, then Run) to allow sending email
// and to check both inboxes receive it.
function testWhatsAppAlertEmail() {
  MailApp.sendEmail(WHATSAPP_ALERT_TO,'Test: WhatsApp assistant alerts','This is a test. Alerts about the WhatsApp assistant will come to these addresses.');
}
