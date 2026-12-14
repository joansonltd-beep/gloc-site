export const quoteInterests=["Life insurance for my family","Life insurance to help repay a mortgage or other loan","Getting health insurance (a health card)","Critical illness insurance","Pension and retirement planning","Saving and investing for the future","Group life, health or pension plans for a team"];
export const quoteEmployment=["Yes","No","Self employed","Retired","Student"];
// A quote needs someone with income behind it, so the payer cannot be unemployed or a student.
export const quotePayerEmployment=["Yes","Self employed","Retired"];
export function quoteAge(dateOfBirth:string,today=new Date()){
  const birth=new Date(dateOfBirth+'T00:00:00Z');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)||!Number.isFinite(birth.getTime())||birth.toISOString().slice(0,10)!==dateOfBirth||birth>today||birth.getUTCFullYear()<1900)return null;
  let age=today.getUTCFullYear()-birth.getUTCFullYear();
  if(today.getUTCMonth()<birth.getUTCMonth()||(today.getUTCMonth()===birth.getUTCMonth()&&today.getUTCDate()<birth.getUTCDate()))age--;
  return age;
}
export const quoteNeedsPayer=(employment:string)=>employment==='No'||employment==='Student';
const validPhone=(phone:string)=>/^[+\d\s()-]+$/.test(phone)&&phone.replace(/\D/g,'').length>=7&&phone.replace(/\D/g,'').length<=15;
const cleanPhone=(phone:string)=>phone.replace(/[\u2010-\u2015\u2212]/g,'-').replace(/\./g,' ');
export const quoteMarital=["Single","Married","Domestic partnership","Separated","Divorced","Widowed"];
export const quoteSmoking=["Non-smoker","Smoker"];
export const quoteGenders=["Female","Male","Prefer to discuss"];
export const quoteCountries=["Jamaica","Antigua and Barbuda","The Bahamas","Barbados","Belize","Dominica","Grenada","Guyana","Haiti","Montserrat","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Suriname","Trinidad and Tobago","Other"];
export const quotePayout=["Under J$1 million","J$1 million to J$3 million","J$3 million to J$5 million","J$5 million to J$10 million","J$10 million to J$20 million","Over J$20 million","Not sure yet"];
export const quoteConsent="By requesting a quote, I agree that Joanson Baptiste James may use these details to contact me and discuss my insurance and financial planning options. My email and WhatsApp preferences will be respected.";
export function parseQuoteRequest(body:Record<string,unknown>,today=new Date()) {
  const text=(key:string,max=200)=>typeof body[key]==='string'&&body[key].length<=max?body[key].trim():'';
  const name=text('name',100),phone=cleanPhone(text('phone',40)),email=text('email',254),requestId=text('requestId',36),dateOfBirth=text('dateOfBirth',10);
  const age=quoteAge(dateOfBirth,today);
  if(!name||!validPhone(phone)||age===null||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(requestId)||body.contactConsent!==true)return null;
  if((email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||(body.emailConsent===true&&!email))return null;
  const insuranceStatus=text('insuranceStatus'),interest=text('interest'),employment=text('employment'),maritalStatus=text('maritalStatus'),smokingStatus=text('smokingStatus'),gender=text('gender'),country=text('country'),countryOther=text('countryOther',100),payout=text('payout');
  if(!["I have insurance","I don't have insurance"].includes(insuranceStatus)||!quoteInterests.includes(interest)||!quoteEmployment.includes(employment)||!quoteMarital.includes(maritalStatus)||!quoteSmoking.includes(smokingStatus)||!quoteGenders.includes(gender)||!quoteCountries.includes(country)||(country==='Other'&&!countryOther)||!quotePayout.includes(payout))return null;
  const budgetChoice=text('monthlyBudget',20),otherBudget=text('monthlyBudgetOther',20);
  if(body.monthlyBudget!==undefined&&!['10000','7000','5000','Other'].includes(budgetChoice))return null;
  if(budgetChoice==='Other'&&(!/^\d+(\.\d{1,2})?$/.test(otherBudget)||Number(otherBudget)<=0||Number(otherBudget)>100000000))return null;
  const monthlyBudget=budgetChoice==='Other'?Number(otherBudget):budgetChoice?Number(budgetChoice):undefined;
  const medicalExamWillingness=text('medicalExamWillingness',20);
  if(body.medicalExamWillingness!==undefined&&!['Willing','Not willing'].includes(medicalExamWillingness))return null;
  const comments=[medicalExamWillingness?`Free medical examination: ${medicalExamWillingness}`:'',monthlyBudget!==undefined?`Monthly budget: J$${monthlyBudget.toLocaleString('en-JM',{maximumFractionDigits:2})}`:'',text('comments',1000)].filter(Boolean).join('\n');
  const occupation=text('occupation',100);
  if(!occupation)return null;
  const needsPayer=quoteNeedsPayer(employment);
  let payer:{payerTitle?:string;payerName?:string;payerPhone?:string;payerEmail?:string;payerDateOfBirth?:string;payerAge?:number;payerGender?:string;payerCountry?:string;payerMaritalStatus?:string;payerSmokingStatus?:string;payerEmployment?:string;payerOccupation?:string}={};
  if(needsPayer){
    const payerName=text('payerName',100),payerPhone=cleanPhone(text('payerPhone',40)),payerEmail=text('payerEmail',254),payerDateOfBirth=text('payerDateOfBirth',10),payerAge=quoteAge(payerDateOfBirth,today);
    const payerGender=text('payerGender'),payerCountry=text('payerCountry'),payerCountryOther=text('payerCountryOther',100),payerMaritalStatus=text('payerMaritalStatus'),payerSmokingStatus=text('payerSmokingStatus'),payerEmployment=text('payerEmployment'),payerOccupation=text('payerOccupation',100);
    if(!payerName||!validPhone(payerPhone)||payerAge===null||payerAge<18||(payerEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payerEmail))||!quoteGenders.includes(payerGender)||!quoteCountries.includes(payerCountry)||(payerCountry==='Other'&&!payerCountryOther)||!quoteMarital.includes(payerMaritalStatus)||!quoteSmoking.includes(payerSmokingStatus)||!quotePayerEmployment.includes(payerEmployment)||!payerOccupation)return null;
    payer={payerTitle:text('payerTitle',20),payerName,payerPhone,payerEmail,payerDateOfBirth,payerAge,payerGender,payerCountry:payerCountry==='Other'?payerCountryOther:payerCountry,payerMaritalStatus,payerSmokingStatus,payerEmployment,payerOccupation};
  }
  // The quote sheet's former "income" column receives the desired payout, so the deployed Apps Script needs no change.
  return {entry:'Quote request',requestId,name,title:text('title',20),phone,email,emailPermission:body.emailConsent===true?'Permission given':'Permission not given',dateOfBirth,age,gender,country:country==='Other'?countryOther:country,maritalStatus,smokingStatus,employment,occupation,insuranceStatus,interest,securityGuard:body.securityGuard===true?'Yes':'No',groupRates:body.groupRates===true?'Yes':'No',moreThan10:body.groupRates===true&&body.moreThan10===true?'Yes':'No',desiredPayout:payout,income:payout,monthlyBudget,...(medicalExamWillingness?{medicalExamWillingness}:{}),comments,contactConsent:true,consentText:quoteConsent,whatsappPermission:body.whatsappConsent===true?'Permission given':'Permission not given',sourcePage:text('sourcePage',200),payerRequired:needsPayer?'Yes':'No',...payer};
}
export type QuoteRequest=NonNullable<ReturnType<typeof parseQuoteRequest>>;
