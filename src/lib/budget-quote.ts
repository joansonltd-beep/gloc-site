import {quoteAge} from './quote-request';
export const monthlyBudgets=['J$5,000','J$7,000','J$10,000','Show me suitable options before I decide'];
export const budgetEmployment=['Permanently employed','Employed on contract','Self-employed','Retired','Not currently working'];
export const medicalChoices=['Yes','I’d like to understand what is involved first','No'];
export const salaryChoices=['Yes','No','I’m unsure','Not applicable, I’m self-employed'];
export const readinessChoices=['Yes','I need to review the options first','I’m researching for later'];
export const startChoices=['As soon as a suitable application is approved','Within the next three months','I haven’t decided'];
export const budgetQuoteConsent='I agree to be contacted via WhatsApp about my insurance enquiry and quotation. I have read the Privacy Notice.';
export function parseBudgetQuote(body:Record<string,unknown>,today=new Date()){
  const text=(key:string,max=200)=>typeof body[key]==='string'&&body[key].length<=max?body[key].trim():'';
  const name=text('name',100),phone=text('phone',40),email=text('email',254),dateOfBirth=text('dateOfBirth',10),age=quoteAge(dateOfBirth,today),requestId=text('requestId',36);
  const gender=text('gender'),occupation=text('occupation',100),monthlyBudget=text('monthlyBudget'),smokingStatus=text('smokingStatus'),stoppedSmoking=text('stoppedSmoking',100),medicalWillingness=text('medicalWillingness'),employment=text('employment'),salaryDeduction=text('salaryDeduction'),premiumReadiness=text('premiumReadiness'),startWhen=text('startWhen'),coverChoice=text('coverChoice'),desiredCover=text('desiredCover',30);
  if(!name||!occupation||! /^[+\d\s()-]+$/.test(phone)||phone.replace(/\D/g,'').length<7||phone.replace(/\D/g,'').length>15||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||age===null||age<18||age>100||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(requestId)||body.whatsappConsent!==true)return null;
  if(!['Female','Male','Prefer to discuss'].includes(gender)||!monthlyBudgets.includes(monthlyBudget)||!['Yes','No','Previously'].includes(smokingStatus)||(smokingStatus==='Previously'&&!stoppedSmoking)||!medicalChoices.includes(medicalWillingness)||!budgetEmployment.includes(employment)||!salaryChoices.includes(salaryDeduction)||!readinessChoices.includes(premiumReadiness)||!startChoices.includes(startWhen)||!['Yes','I’d like help working that out'].includes(coverChoice)||(coverChoice==='Yes'&&(!/^\d+(\.\d{1,2})?$/.test(desiredCover)||Number(desiredCover)<=0)))return null;
  const payout=coverChoice==='Yes'?'J$'+desiredCover:'I’d like help working that out';
  const comments=[`Monthly premium budget: ${monthlyBudget}`,`Nicotine or tobacco use: ${smokingStatus}`,stoppedSmoking?`Stopped: ${stoppedSmoking}`:'',`Medical examination: ${medicalWillingness}`,`Salary deduction: ${salaryDeduction}`,`Prepared to begin premiums: ${premiumReadiness}`,`Preferred start: ${startWhen}`].filter(Boolean).join('\n');
  return {entry:'Quote request',requestId,name,title:'',phone,email,emailPermission:'Permission not given',dateOfBirth,age,gender,country:'Jamaica',maritalStatus:'Not collected',smokingStatus,employment,occupation,insuranceStatus:'Not collected',interest:'Life insurance for my family',securityGuard:'No',groupRates:'No',moreThan10:'No',desiredPayout:payout,income:payout,comments,contactConsent:true as const,consentText:budgetQuoteConsent,whatsappPermission:'Permission given',sourcePage:'/quote?ad=budget',payerRequired:'No',monthlyBudget:monthlyBudget.startsWith('J$')?Number(monthlyBudget.replace(/[^0-9]/g,'')):undefined,budgetChoice:monthlyBudget,stoppedSmoking,medicalWillingness,salaryDeduction,premiumReadiness,startWhen};
}

