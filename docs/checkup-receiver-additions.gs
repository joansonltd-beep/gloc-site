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
