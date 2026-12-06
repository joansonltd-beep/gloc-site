export const quoteInterests=["Life insurance for my family","Life insurance to help repay a mortgage or other loan","Getting health insurance (a health card)","Critical illness insurance","Pension and retirement planning","Saving and investing for the future","Group life, health or pension plans for a team"];
export const quoteEmployment=["Employed Full time","Employed Part time","Self-employed","Retired","Not employed"];
export const quoteMarital=["Single","Married","Domestic partnership","Separated","Divorced","Widowed"];
export const quoteSmoking=["Non-smoker","Smoker"];
export const quoteGenders=["Female","Male","Prefer to discuss"];
export const quoteCountries=["Jamaica","Antigua and Barbuda","The Bahamas","Barbados","Belize","Dominica","Grenada","Guyana","Haiti","Montserrat","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Suriname","Trinidad and Tobago","Other"];
export const quoteIncome=["J$0–50,000","J$50,001–150,000","J$150,001–300,000","J$300,001–500,000","J$500,001+"];
export const quoteConsent="By requesting a quote, I agree that Joanson Baptiste James may use these details to contact me and discuss my insurance and financial planning options. My email and WhatsApp preferences will be respected.";
export function parseQuoteRequest(body:Record<string,unknown>,today=new Date()) {
  const text=(key:string,max=200)=>typeof body[key]==='string'&&body[key].length<=max?body[key].trim():'';
  const name=text('name',100),phone=text('phone',40).replace(/[\u2010-\u2015\u2212]/g,'-').replace(/\./g,' '),email=text('email',254),requestId=text('requestId',36),dateOfBirth=text('dateOfBirth',10);
  const birth=new Date(dateOfBirth+'T00:00:00Z');
  if(!name||!/^[+\d\s()-]+$/.test(phone)||phone.replace(/\D/g,'').length<7||phone.replace(/\D/g,'').length>15||!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)||!Number.isFinite(birth.getTime())||birth.toISOString().slice(0,10)!==dateOfBirth||birth>today||birth.getUTCFullYear()<1900||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(requestId)||body.contactConsent!==true)return null;
  if((email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||(body.emailConsent===true&&!email))return null;
  const insuranceStatus=text('insuranceStatus'),interest=text('interest'),employment=text('employment'),maritalStatus=text('maritalStatus'),smokingStatus=text('smokingStatus'),gender=text('gender'),country=text('country'),countryOther=text('countryOther',100),bestTime=text('bestTime',250),income=text('income');
  if(!["I have insurance","I don't have insurance"].includes(insuranceStatus)||!quoteInterests.includes(interest)||!quoteEmployment.includes(employment)||!quoteMarital.includes(maritalStatus)||!quoteSmoking.includes(smokingStatus)||!quoteGenders.includes(gender)||!quoteCountries.includes(country)||(country==='Other'&&!countryOther)||!bestTime||(income&&!quoteIncome.includes(income)))return null;
  const employed=employment.startsWith('Employed '),working=employed||employment==='Self-employed',occupation=text('occupation',100),employmentBasis=employed?text('employmentBasis'):'';
  if((working&&!occupation)||(employed&&!['Permanent','Temporary/Contract'].includes(employmentBasis)))return null;
  let age=today.getUTCFullYear()-birth.getUTCFullYear();
  if(today.getUTCMonth()<birth.getUTCMonth()||(today.getUTCMonth()===birth.getUTCMonth()&&today.getUTCDate()<birth.getUTCDate()))age--;
  return {entry:'Quote request',requestId,name,title:text('title',20),phone,email,emailPermission:body.emailConsent===true?'Permission given':'Permission not given',dateOfBirth,age,gender,country:country==='Other'?countryOther:country,maritalStatus,smokingStatus,employment,employmentBasis,occupation,company:working?text('company',100):'',insuranceStatus,interest,securityGuard:body.securityGuard===true?'Yes':'No',groupRates:body.groupRates===true?'Yes':'No',moreThan10:body.groupRates===true&&body.moreThan10===true?'Yes':'No',income,bestTime,comments:text('comments',1000),contactConsent:true,consentText:quoteConsent,whatsappPermission:body.whatsappConsent===true?'Permission given':'Permission not given',sourcePage:text('sourcePage',200)};
}
export type QuoteRequest=NonNullable<ReturnType<typeof parseQuoteRequest>>;
