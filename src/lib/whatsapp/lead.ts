import {quoteMarital,quoteSmoking,quoteEmployment,quotePayerEmployment,quoteAge,quoteNeedsPayer} from '../quote-request';
import {whatsappHelpValues,GIP_INTEREST,gipFields,gipSummary} from './flow';

// Checks the assistant's answers before they go to the WhatsApp Leads tab.
// The number is sent as `whatsapp`, never `phone`: the sheet script's older
// general path requires `phone`, so an out-of-date script rejects these
// instead of writing them to the wrong tab.
export function parseWhatsAppLead(a:Record<string,string>,waId:string,requestId:string,today=new Date(),profileName=''){
  if(!/^\d{7,15}$/.test(waId))return null;
  const source={cameFrom:a.cameFrom??'Direct message',adOrPost:a.adOrPost??'',sourceUrl:a.sourceUrl??''};
  // Said no to the questions: only the number, their WhatsApp profile name and where they came from.
  if(a.declined==='Yes')return {entry:'WhatsApp lead' as const,requestId,declined:'Yes' as const,name:profileName.trim().slice(0,100),whatsapp:'+'+waId,...source};
  const age=quoteAge(a.dateOfBirth??'',today);
  const isGip=a.enquiry==='GIP'&&a.interest===GIP_INTEREST;
  if(isGip&&gipFields.some(k=>!a[k]||a[k].length>100))return null;
  if(!a.name||age===null||!quoteMarital.includes(a.maritalStatus)||!quoteSmoking.includes(a.smokingStatus)||!quoteEmployment.includes(a.employment)||!a.occupation||(!isGip&&!whatsappHelpValues.includes(a.interest))||!/^\d{7,15}$/.test(waId))return null;
  const needsPayer=quoteNeedsPayer(a.employment);
  let payer={};
  if(needsPayer){
    const payerAge=quoteAge(a.payerDateOfBirth??'',today);
    if(!a.payerName||payerAge===null||payerAge<18||!quotePayerEmployment.includes(a.payerEmployment)||!a.payerOccupation||!a.payerPhone)return null;
    payer={payerName:a.payerName,payerDateOfBirth:a.payerDateOfBirth,payerAge,payerEmployment:a.payerEmployment,payerOccupation:a.payerOccupation,payerPhone:a.payerPhone};
  }
  return {entry:'WhatsApp lead',requestId,name:a.name,whatsapp:'+'+waId,dateOfBirth:a.dateOfBirth,age,maritalStatus:a.maritalStatus,smokingStatus:a.smokingStatus,employment:a.employment,occupation:a.occupation,interest:isGip?gipSummary(a):a.interest,payerRequired:needsPayer?'Yes':'No',...payer,...source};
}
export type WhatsAppLead=NonNullable<ReturnType<typeof parseWhatsAppLead>>;
