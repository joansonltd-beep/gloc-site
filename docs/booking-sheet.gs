// Opens only the fixed Joanson Leads spreadsheet.
// Bound to Joanson™ Leads. Never return rows or accept unsigned requests.
function doPost(e) {
  var lock = LockService.getScriptLock();
  var stage='verify_secret';
  try {
    var envelope = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('BOOKING_SHEET_WEBHOOK_SECRET');
    if(!secret)throw Error('Rejected');
    stage='verify_time';
    if (!secret || typeof envelope.payload !== 'string' || envelope.payload.length > 512000 || typeof envelope.timestamp !== 'number' || Math.abs(Date.now()-envelope.timestamp)>300000) throw Error('Rejected');
    stage='verify_signature';
    var expected = Utilities.computeHmacSha256Signature(envelope.timestamp+'.'+envelope.payload,secret).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2);}).join('');
    if (typeof envelope.signature !== 'string' || envelope.signature.length !== expected.length) throw Error('Rejected');
    var difference=0;
    for(var i=0;i<expected.length;i++) difference |= expected.charCodeAt(i)^envelope.signature.charCodeAt(i);
    if(difference) throw Error('Rejected');
    stage='route';
    var data=JSON.parse(envelope.payload);
    if(envelope.payload.length>16384 && data.entry!=='Health enrollment')throw Error('Rejected');
    if(data.entry==='Health enrollment'){stage='health pdf';lock.waitLock(10000);return saveGipEnrollment(data);}
    if(data.entry==='GIP enrollment'){stage='gip pdf';lock.waitLock(10000);return saveGipEnrollment(data);}
    // WhatsApp leads carry `whatsapp`, not `phone`, so they are routed before the general checks below.
    if(data.entry==='WhatsApp lead'){lock.waitLock(10000);return saveWhatsAppLead(data);}
    if(data.entry==='WhatsApp alert') return sendWhatsAppAlert(data);
    if(data.entry==='Checkup lead'){lock.waitLock(10000);return saveCheckupLead(data);}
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
    var row=[data.name,data.phone,data.email,data.emailConsent?'Permission given':'Permission not given',data.dateOfBirth,data.employment,data.employmentBasis,data.incomeAmount,data.incomeType,data.incomeFrequency,data.goal,data.currentCover,data.method,data.messagingPermission,list(data.contactDays),list(data.contactWindows),data.notes,'New lead','','',data.company,data.headcount,data.coverAmount,data.purpose,data.entry,receivedAt,receivedAt,data.requestId,'1',JSON.stringify(Object.assign({},data,{receivedAt:receivedAt})),data.monthlyBudget];
    // Prefix strings so spreadsheet formulas in visitor input remain literal text.
    row=row.map(function(value){return value===undefined || value===null?'':"'"+String(value);});
    sheet.getRange(Math.max(6,last+1),2,1,30).setValues([row]);
    SpreadsheetApp.flush();
    return reply({ok:true,saved:true,requestId:data.requestId});
  } catch(error) {
    console.error('[enrollment] '+stage+': '+(['Rejected','Wrong Drive account','Drive not configured','Folder must be private'].indexOf(error.message)>=0?error.message:error.name));
    return reply({ok:false,saved:false,code:stage});
  } finally {
    if(lock.hasLock()) lock.releaseLock();
  }
}
function doGet(){return reply({ok:true,service:'Joanson booking intake'});}

// Run once from the editor to authorize Drive and prepare the private folder.
function setupGipDrive(){
  if(Session.getEffectiveUser().getEmail().toLowerCase()!=='joansonltd@gmail.com')throw Error('Wrong Drive account');
  var props=PropertiesService.getScriptProperties(),id=props.getProperty('GIP_DRIVE_FOLDER_ID');
  var folder=id?DriveApp.getFolderById(id):DriveApp.createFolder('Bulwark GIP Enrollments');
  if(folder.getSharingAccess()!==DriveApp.Access.PRIVATE||folder.getOwner().getEmail().toLowerCase()!=='joansonltd@gmail.com')throw Error('Folder must be private and owned by Joanson');
  props.setProperty('GIP_DRIVE_FOLDER_ID',folder.getId());
  console.log('Private GIP enrollment folder ready.');
}
function saveGipEnrollment(data){
  if(!/^[0-9a-f-]{36}$/i.test(data.requestId)||!data.name||data.name.length>500||!/^\d{4}-\d{2}-\d{2}$/.test(data.dateOfBirth)||!Array.isArray(data.sections)||data.sections.length<5||data.sections.length>700||!data.authorizationText||!data.privacyText)throw Error('Rejected');
  if(Session.getEffectiveUser().getEmail().toLowerCase()!=='joansonltd@gmail.com')throw Error('Wrong Drive account');
  var health=data.entry==='Health enrollment',group=health&&Number(data.applicantCount)>1;
  var period=!health&&data.paymentFrequency==='Fortnightly'?'Fortnightly':'Monthly',amount=period==='Fortnightly'?Number(data.paymentTotal):Number(data.monthlyTotal);
  if(!isFinite(amount)||amount<=0)throw Error('Invalid premium');
  var id=PropertiesService.getScriptProperties().getProperty(health?'HEALTH_DRIVE_FOLDER_ID':'GIP_DRIVE_FOLDER_ID');if(!id)throw Error('Drive not configured');
  var folder=DriveApp.getFolderById(id);
  if(folder.getSharingAccess()!==DriveApp.Access.PRIVATE||folder.getOwner().getEmail().toLowerCase()!=='joansonltd@gmail.com')throw Error('Folder must be private');
  var date=data.dateOfBirth.split('-'),safeName=data.name.replace(/[\\/:*?"<>|\x00-\x1f]/g,'').replace(/\s+/g,' ').trim();
  if(!safeName)throw Error('Rejected');
  var company=String(data.company||'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'').replace(/\s+/g,' ').trim();
  if(group&&(!company||!Array.isArray(data.applicantNames)||data.applicantNames.length!==data.applicantCount||data.applicantCount>30))throw Error('Rejected');
  var filename=group?company+' — '+data.applicantCount+' employees.pdf':safeName+' '+date[2]+date[1]+date[0]+'.pdf',description=(health?'Health request ':'GIP request ')+data.requestId,files=folder.getFilesByName(filename);
  while(files.hasNext()){if(files.next().getDescription()===description)return reply({ok:true,saved:true,requestId:data.requestId});}
  var esc=function(v){return String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');};
  var html='<html><head><meta charset="UTF-8"><style>@page{size:A4;margin:18mm}body{font-family:Arial,sans-serif;font-size:10pt;color:#111}h1{font-size:20pt}h2{font-size:13pt;margin-top:20px;page-break-after:avoid}table{width:100%;border-collapse:collapse}td{border:1px solid #ccc;padding:7px;vertical-align:top;word-wrap:break-word}td:first-child{width:36%;font-weight:bold}tr{page-break-inside:avoid}p{line-height:1.45}.meta{font-size:9pt;color:#444}.cover{page-break-after:always}.cover h1{font-size:30pt;margin-top:60px}</style></head><body>';
  if(group){html+='<div class="cover"><h1>Group Application</h1><h2>'+esc(company)+'</h2><p>'+esc(data.applicantCount)+' employees</p><h2>Applicants</h2><ol>';data.applicantNames.forEach(function(name){html+='<li>'+esc(name)+'</li>';});html+='</ol><p>Bulwark health insurance · Submitted through Joanson</p><p class="meta">Received: '+esc(new Date().toISOString())+'<br>Request: '+esc(data.requestId)+'</p></div>';}
  if(!group)html+='<h1>'+(health?'Health insurance enrollment':'Guards Income Protector enrollment')+'</h1><p>Bulwark Insurance Agency · Submitted through Joanson</p><p class="meta">Received: '+esc(new Date().toISOString())+'<br>Request: '+esc(data.requestId)+'</p><h2>Selected insurance</h2><p>'+esc(data.plan)+(group?'':' · Children: '+esc(data.childCount)+' · Spouse: '+(data.includeSpouse?'Yes':'No'))+'<br>'+(health?'Monthly premium':('Total '+period.toLowerCase()+' salary deduction'))+': J$'+esc(amount.toFixed(2))+'</p>';
  data.sections.forEach(function(section){if(!section.title||!Array.isArray(section.rows)||section.rows.length>20)throw Error('Rejected');html+='<h2'+(group&&/^Applicant [0-9]+:/.test(section.title)?' style="page-break-before:always"':'')+'>'+esc(section.title)+'</h2><table style="table-layout:fixed">';section.rows.forEach(function(row){if(typeof row.label!=='string'||typeof row.value!=='string'||row.value.length>1000)throw Error('Rejected');var value=row.value;if(/date|birth/i.test(row.label)&&/^\d{4}-\d{2}-\d{2}$/.test(value)){var p=value.split('-');value=p[2]+'/'+p[1]+'/'+p[0];}html+='<tr><td style="width:36%;word-break:normal">'+esc(row.label)+'</td><td style="width:64%;word-break:normal">'+esc(value).replace(/\n/g,'<br>')+'</td></tr>';});html+='</table>';});
  html+='<h2>'+(health?'Applicant authorization':'Confirmed salary deduction authorization')+'</h2><p>'+esc(data.authorizationText)+'</p><p>'+period+' amount: J$'+esc(amount.toFixed(2))+'</p><h2>Consent confirmed</h2><p>'+esc(data.privacyText)+'</p><p class="meta">This document records an enrollment request and the applicant’s typed signature. It is not confirmation that insurance is in place.</p></body></html>';
  var pdf=Utilities.newBlob(html,'text/html','enrollment.html').getAs(MimeType.PDF).setName(filename);
  var file=folder.createFile(pdf);file.setDescription(description);
  return reply({ok:true,saved:true,requestId:data.requestId});
}
function setupHealthDrive(){
  if(Session.getEffectiveUser().getEmail().toLowerCase()!=='joansonltd@gmail.com')throw Error('Wrong Drive account');
  var props=PropertiesService.getScriptProperties(),id=props.getProperty('HEALTH_DRIVE_FOLDER_ID');
  var folder=id?DriveApp.getFolderById(id):DriveApp.createFolder('Bulwark Health Applications');
  if(folder.getSharingAccess()!==DriveApp.Access.PRIVATE||folder.getOwner().getEmail().toLowerCase()!=='joansonltd@gmail.com')throw Error('Folder must be private and owned by Joanson');
  props.setProperty('HEALTH_DRIVE_FOLDER_ID',folder.getId());
  console.log('Private health enrollment folder ready.');
}
function reply(body){return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);}

function saveBrochureRequest(data) {
  if(!data.email || !data.product || !data.pageId || data.contactConsent!==true) throw Error('Rejected');
  var sheet=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s').getSheetByName('Brochure Requests');
  if(!sheet || sheet.getRange('B5').getValue()!=='Name' || sheet.getRange('N5').getValue()!=='Request ID') throw Error('Sheet changed');
  var last=sheet.getLastRow();
  if(last>=6 && sheet.getRange(6,14,last-5,1).getDisplayValues().some(function(row){return row[0]===data.requestId;})) return reply({ok:true,saved:true,requestId:data.requestId});
  var receivedAt=new Date().toISOString();
  var row=[data.name,data.phone,data.email,data.product,data.type,data.age,data.pageId,data.utmSource,data.consentText,receivedAt,'New request','',data.requestId,JSON.stringify(Object.assign({},data,{receivedAt:receivedAt})),data.monthlyBudget];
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
  var row=[data.name,data.title,data.phone,data.email,data.emailPermission,data.dateOfBirth,data.age,data.gender,data.country,data.maritalStatus,data.smokingStatus,data.employment,data.employmentBasis,data.occupation,data.company,data.insuranceStatus,data.interest,data.securityGuard,data.groupRates,data.moreThan10,data.income,data.bestTime,data.comments,data.consentText,data.whatsappPermission,receivedAt,'New request','',data.sourcePage,data.requestId,JSON.stringify(Object.assign({},data,{receivedAt:receivedAt})),data.monthlyBudget];
  row=row.map(function(value,index){if(index===31&&typeof value==='number'&&isFinite(value))return value;return value===undefined || value===null?'':"'"+String(value);});
  sheet.getRange(Math.max(6,last+1),2,1,32).setValues([row]);
  SpreadsheetApp.flush();
  return reply({ok:true,saved:true,requestId:data.requestId});
}

function saveWhatsAppLead(data) {
  var declined=data.declined==='Yes';
  // Someone who said no to the questions is still saved: their number, WhatsApp profile name and where they came from.
  if(!/^[0-9a-f-]{36}$/i.test(data.requestId) || !data.whatsapp || (data.partial!==true && !declined && (!data.name || !data.dateOfBirth || !data.employment || !data.occupation || !data.interest))) throw Error('Rejected');
  var book=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');
  var headers=['Received at','Name','WhatsApp number','Date of birth','Age','Marital status','Smoker','Employment','Occupation','Help with','Payer needed','Payer name','Payer date of birth','Payer age','Payer employment','Payer occupation','Payer phone','Came from','Ad or post','Link','Status','Notes','Request ID'];
  var sheet=book.getSheetByName('WhatsApp Leads');
  if(!sheet){sheet=book.insertSheet('WhatsApp Leads');sheet.getRange(1,1,1,headers.length).setValues([headers]);sheet.setFrozenRows(1);}
  // A tab made before marital status and smoker were asked gets those two columns added after Age.
  if(sheet.getRange(1,6).getValue()==='Employment' && sheet.getRange(1,21).getValue()==='Request ID'){sheet.insertColumnsAfter(5,2);sheet.getRange(1,6,1,2).setValues([['Marital status','Smoker']]);}
  if(sheet.getRange(1,23).getValue()!=='Request ID') throw Error('Sheet changed');
  var last=sheet.getLastRow();
  var partial=data.partial===true, revision=data.revision;
  var index=last<2?-1:sheet.getRange(2,23,last-1,1).getDisplayValues().findIndex(function(r){return r[0]===data.requestId;});
  var ok={ok:true,saved:true,requestId:data.requestId};
  if(revision!==undefined){
    if(!Number.isSafeInteger(revision)||revision<1||!/^\+\d{7,15}$/.test(data.whatsapp))throw Error('Bad progress');
    var header=sheet.getRange(1,24);
    if(header.isBlank())header.setValue('Intake revision');
    if(header.getValue()!=='Intake revision')throw Error('Check column X');
  }else if(index>=0)return reply(ok);
  var target=index<0?Math.max(2,last+1):index+2;
  var row=[new Date().toISOString(),data.name,data.whatsapp,data.dateOfBirth,data.age,data.maritalStatus,data.smokingStatus,data.employment,data.occupation,data.interest,data.payerRequired,data.payerName,data.payerDateOfBirth,data.payerAge,data.payerEmployment,data.payerOccupation,data.payerPhone,data.cameFrom,data.adOrPost,data.sourceUrl,partial?'Incomplete':declined?'Said no to questions':'New lead',declined && data.name?'Name is from their WhatsApp profile':'',data.requestId];
  row=row.map(function(value){return value===undefined || value===null?'':"'"+String(value);});
  if(revision!==undefined){
    row.push(revision);
    if(index>=0){
      var old=sheet.getRange(target,1,1,24).getValues()[0];
      if(old[2]!==data.whatsapp||!old[23])throw Error('Lead mismatch');
      if(Number(old[23])>=revision)return reply(ok);
      if(old[20]!=='Incomplete')row[20]="'"+old[20];
      sheet.getRange(target,2,1,20).setValues([row.slice(1,21)]);
      sheet.getRange(target,24).setValue(revision);
    }
  }
  if(index<0)sheet.getRange(target,1,1,row.length).setValues([row]);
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


// Coverage & Wealth Review quiz leads, tab "Checkup Leads" in Joanson Leads.
// Creates the tab on first use. Never returns rows.
var CHECKUP_HEADERS=['Received at','First name','WhatsApp number','Email','Branch','Goal','Dependents','Life stage','Age','Answer 5','Answer 6','Answer 6 (second question)','Answer 7','Answer 7 (second question)','Health','Smoking','Budget choice','Monthly budget (J$)','Selected tier','Tier monthly (J$)','Tier daily (J$)','Contact consent','Marketing consent','Consent text','Consent version','Source page','Status','Notes','Request ID','Monthly income (before deductions)'];
var CHECKUP_ID_COLUMN=29;
function saveCheckupLead(data) {
  if(!/^[0-9a-f-]{36}$/i.test(data.requestId) || !data.firstName || String(data.firstName).length>100 || !/^1876\d{7}$/.test(String(data.whatsapp)) || !data.email || String(data.email).length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email)) || ['A','B','C','D'].indexOf(data.branch)<0 || data.contactConsent!==true || !data.consentText || data.consentVersion!=='checkup-consent-v1' || String(data.income||'').length>60) throw Error('Rejected');
  var book=SpreadsheetApp.openById('1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s');
  var sheet=book.getSheetByName('Checkup Leads');
  if(!sheet){sheet=book.insertSheet('Checkup Leads');sheet.getRange(1,1,1,CHECKUP_HEADERS.length).setValues([CHECKUP_HEADERS]);sheet.setFrozenRows(1);}
  if(sheet.getRange(1,CHECKUP_ID_COLUMN).getValue()!=='Request ID') throw Error('Sheet changed');
  if(sheet.getRange(1,30).isBlank()) sheet.getRange(1,30).setValue(CHECKUP_HEADERS[29]);
  var last=sheet.getLastRow();
  if(last>=2){
    var ids=sheet.getRange(2,CHECKUP_ID_COLUMN,last-1,1).getDisplayValues();
    var match=ids.findIndex(function(r){return r[0]===data.requestId;});
    if(match>=0){
      var existing=sheet.getRange(match+2,3,1,2).getDisplayValues()[0];
      if(existing[0]!==data.whatsapp || existing[1]!==data.email)throw Error('Rejected');
      if(!data.selectedTier || typeof data.tierMonthly!=='number' || !isFinite(data.tierMonthly) || data.tierMonthly<=0 || typeof data.tierDaily!=='number' || !isFinite(data.tierDaily) || data.tierDaily<=0)throw Error('Rejected');
      sheet.getRange(match+2,19,1,3).setValues([["'"+String(data.selectedTier),data.tierMonthly,data.tierDaily]]);
      SpreadsheetApp.flush();
      return reply({ok:true,saved:true,requestId:data.requestId});
    }
  }
  var list=function(value){return Array.isArray(value)?value.join(', '):'';};
  var row=[new Date().toISOString(),data.firstName,data.whatsapp,data.email,data.branch,data.goal,list(data.dependents),list(data.lifeStage),data.age,data.answer5,data.answer6,data.answer6b,data.answer7,data.answer7b,data.health,data.smoking,data.budgetChoice,data.monthlyBudget,data.selectedTier,data.tierMonthly,data.tierDaily,'Permission given',data.marketingConsent===true?'Permission given':'Permission not given',data.consentText+(data.marketingConsentText?'\n\nOptional marketing consent: '+data.marketingConsentText:''),data.consentVersion,data.sourcePage,data.status==='Test'?'Test':'New lead',data.status==='Test'?'TEST ONLY. GPT: ignore. Do not contact.':'',data.requestId,data.income];
  // Money columns stay numbers. Every other value is prefixed so visitor text can never run as a formula.
  row=row.map(function(value,index){if((index===17||index===19||index===20)&&typeof value==='number'&&isFinite(value))return value;return value===undefined || value===null?'':"'"+String(value);});
  sheet.getRange(Math.max(2,last+1),1,1,row.length).setValues([row]);
  SpreadsheetApp.flush();
  return reply({ok:true,saved:true,requestId:data.requestId});
}

// Run once from the editor (select it, then Run) to create the tab and add one test row.
function testCheckupLeadRow() {
  var result=saveCheckupLead({requestId:Utilities.getUuid(),firstName:'Victor Lengham',whatsapp:'18765550100',email:'test@example.com',branch:'A',goal:'Protect my family if something happens to me (Life Insurance)',dependents:['My children'],lifeStage:['Raising young children'],age:'30 to 39',income:'J$150,000 to J$300,000',answer5:'About 10 years',answer6:'J$5 million to J$15 million',answer7:'Yes, but I don\'t know how much',health:'Very good, no ongoing conditions',smoking:'No',budgetChoice:'J$10,000 to J$25,000 a month',selectedTier:'Family Income Plan',tierMonthly:18000,tierDaily:600,contactConsent:true,marketingConsent:false,consentText:'TEST ROW',consentVersion:'checkup-consent-v1',sourcePage:'/review (editor test)',status:'Test'});
  console.log(result.getContent());
}
