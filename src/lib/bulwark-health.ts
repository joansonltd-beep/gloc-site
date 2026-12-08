import {authorization,authorizationText,beneficiary,child,employer,nextOfKin,parseGip,personal,privacyText,spouse,trustee,type GipInput,type Section} from './bulwark-gip';
export const healthCategories=['Individual (Over the Counter)','Individual (Salaried)','Group (10 or more)'] as const;
export const healthHouseholds=['Individual','Couple (spouse or domestic partner)','Parent and one child','Family'] as const;
// Prices transcribed from the three owner-supplied rate sheets; JMD monthly.
export const healthRates=[
 [[7024.01,8696.03,9881.95],[11773.68,14337.14,18899.37],[15712.68,20156.72,23841.06]],
 [[6569.59,8082.64,9543.18,13147.93],[11302.71,13799.86,17264.22,23601.76],[15234.88,19326.97,23330.23,31930.37]],
 [[5760.70,7087.50,8368.10,11529],[9903.80,12085,15362.80,20955.22],[13339.40,16895.20,20416,27942.40]],
];
export const healthQuarterlyOtc=[[21072.03,26088.09,29645.85],[35321.04,43011.42,56698.11],[47138.04,60470.16,71523.18]];
export const healthBenefits=[['Doctor visit','1,000','1,600','2,000','3,500'],['Dental','15,000 combined with optical','10,000','15,000','20,000'],['Optical','Included with dental','10,000','15,000','20,000'],['Labs & X-rays','5,000 + major medical','7,000 + major medical','15,000 + major medical','20,000 + major medical'],['Prescriptions','20,000','25,000','30,000','40,000'],['Major medical','1,500,000','3,000,000','6,000,000','8,000,000'],['Group life insurance','1,000,000','1,000,000','1,000,000','1,000,000']];
export type HealthInput=GipInput&{category:number;household:number;groupSize:string};
export function healthRate(category:number,household:number,option:number){return healthRates[category]?.[household===0?0:household===3?2:1]?.[option];}
export function healthSections(d:HealthInput):Section[]{return [personal,{...employer,fields:employer.fields.map(f=>({...f,optional:d.category===0}))},...Array.from({length:d.beneficiaryCount},(_,i)=>beneficiary(i)),...(d.includeTrustee?[trustee]:[]),{...authorization,title:d.category===0?'Applicant declaration':'Salary deduction authorization',fields:authorization.fields.filter(f=>d.category!==0||f.key!=='startDate').map(f=>d.category===0&&f.key==='name'?{...f,label:'Applicant name'}:f)},nextOfKin,...(d.includeSpouse?[{...spouse,title:'Spouse or domestic partner information'}]:[]),...Array.from({length:d.childCount},(_,i)=>child(i))];}
export function parseHealth(input:unknown,now=new Date()):HealthInput|null{
 if(!input||typeof input!=='object')return null;const d=input as HealthInput;
 if(!Number.isInteger(d.category)||d.category<0||d.category>2||!Number.isInteger(d.household)||d.household<0||d.household>3||healthRate(d.category,d.household,d.plan)===undefined)return null;
 if(d.household===0&&(d.includeSpouse||d.childCount!==0)||d.household===1&&(!d.includeSpouse||d.childCount!==0)||d.household===2&&(d.includeSpouse||d.childCount!==1)||d.household===3&&(!d.includeSpouse||d.childCount<1))return null;
 if(d.category===2&&(!/^\d{2,5}$/.test(d.groupSize)||Number(d.groupSize)<10))return null;
 const parsed=parseGip(d,now,{sections:()=>healthSections(d),maxChildren:10});
 return parsed?{...parsed,category:d.category,household:d.household,groupSize:d.category===2?d.groupSize:''}:null;
}
export function healthPdfPayload(d:HealthInput){return {entry:'Health enrollment',requestId:d.requestId,name:[d.values['personal.firstName'],d.values['personal.middleName'],d.values['personal.lastName']].filter(Boolean).join(' '),dateOfBirth:d.values['personal.dateOfBirth'],sections:[{title:'Health plan selection',rows:[{label:'Category',value:healthCategories[d.category]},{label:'Household',value:healthHouseholds[d.household]},{label:'Medical option',value:`Option ${d.plan+1}`},{label:'People in the group',value:d.groupSize||'Not applicable'},...healthBenefits.map(row=>({label:row[0],value:'J$'+row[d.plan+1]}))]},...healthSections(d).map(s=>({title:s.title,rows:s.fields.map(f=>({label:f.label,value:d.values[s.key+'.'+f.key]||'Not provided'}))}))],plan:`${healthCategories[d.category]} — Option ${d.plan+1} — ${healthHouseholds[d.household]}`,monthlyTotal:healthRate(d.category,d.household,d.plan),childCount:d.childCount,includeSpouse:d.includeSpouse,authorizationText:d.category===0?'I confirm that the details in this health insurance enrollment request are accurate to the best of my knowledge. I request review of the selected plan. No salary deduction is authorized by this over-the-counter application.':authorizationText,privacyText};}
export type HealthBatch={requestId:string;company:string;applicants:HealthInput[]};
export function parseHealthBatch(input:unknown,now=new Date()):HealthBatch|null{
 if(!input||typeof input!=='object')return null;const d=input as HealthBatch;
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(d.requestId)||!Array.isArray(d.applicants)||d.applicants.length<1||d.applicants.length>30||typeof d.company!=='string'||d.company.trim().length>160||d.applicants.length>1&&!d.company.trim())return null;
 const applicants=d.applicants.map(a=>parseHealth(a,now));if(applicants.some(a=>!a))return null;
 if(new Set(applicants.map(a=>a!.requestId)).size!==applicants.length)return null;
 return {requestId:d.requestId,company:d.company.trim(),applicants:applicants as HealthInput[]};
}
export function healthBatchPdfPayload(batch:HealthBatch){
 const applicants=batch.applicants.map(healthPdfPayload),group=applicants.length>1;
 return {...applicants[0],requestId:batch.requestId,company:batch.company,applicantNames:applicants.map(a=>a.name),applicantCount:applicants.length,
 sections:group?applicants.flatMap((a,i)=>[{title:`Applicant ${i+1}: ${a.name}`,rows:[{label:'Selected plan',value:a.plan},{label:'Monthly premium',value:`J$${a.monthlyTotal!.toFixed(2)}`}]},...a.sections.map(s=>({...s,title:`Applicant ${i+1} — ${s.title}`})),{title:`Applicant ${i+1} — Declaration and consent`,rows:[{label:'Authorization confirmed',value:a.authorizationText},{label:'Consent confirmed',value:a.privacyText}]}]):applicants[0].sections,
 plan:group?'Group application — individual plan selections follow':applicants[0].plan,monthlyTotal:Math.round(applicants.reduce((sum,a)=>sum+a.monthlyTotal!,0)*100)/100,
 authorizationText:group?'Each applicant’s declaration and authorization is recorded with their application below.':applicants[0].authorizationText};
}
