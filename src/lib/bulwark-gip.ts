export type Field = {key:string;label:string;type?:'date'|'email'|'tel'|'textarea'|'number';optional?:boolean;options?:string[]};
export type Section = {key:string;title:string;fields:Field[]};
const names:Field[]=[{key:'firstName',label:'First name'},{key:'middleName',label:'Middle name',optional:true},{key:'lastName',label:'Last name'}];
const gender:Field={key:'gender',label:'Gender',options:['Male','Female']};
const dob:Field={key:'dateOfBirth',label:'Date of birth',type:'date'};
const contact:Field[]=[{key:'address',label:'Home address',type:'textarea'},{key:'phone',label:'Phone number',type:'tel'},{key:'network',label:'Phone network',options:['Digi','Flow'],optional:true},{key:'phone2',label:'Second phone number',type:'tel',optional:true},{key:'network2',label:'Second phone network',options:['Digi','Flow'],optional:true},{key:'email',label:'Email',type:'email',optional:true}];
export const personal:Section={key:'personal',title:'Personal information',fields:[...names,dob,gender,...contact]};
export const employer:Section={key:'employer',title:'Employer’s information',fields:[{key:'name',label:'Name of employer'},{key:'address',label:'Address of employer',type:'textarea'},{key:'employeeId',label:'Employee ID number'},{key:'location',label:'Location'},{key:'parish',label:'Parish'}]};
export const beneficiary=(i:number):Section=>({key:`beneficiary${i}`,title:`Beneficiary ${i+1}`,fields:[...names,{key:'relationship',label:'Relationship'},gender,dob,{key:'split',label:'Benefit share (%)',type:'number'}]});
export const trustee:Section={key:'trustee',title:'Trustee information',fields:[...names,{key:'relationship',label:'Relationship'},dob,{key:'phone',label:'Phone number',type:'tel'},gender]};
export const nextOfKin:Section={key:'nextOfKin',title:'Next of kin information',fields:[...names,dob,gender,...contact]};
export const spouse:Section={key:'spouse',title:'Spouse information',fields:[...names,dob,gender,...contact]};
export const child=(i:number):Section=>({key:`child${i}`,title:`Child ${i+1} information`,fields:[...names,dob,gender,...contact.map(f=>({...f,optional:true}))]});
export const authorization:Section={key:'authorization',title:'Salary deduction authorization',fields:[{key:'startDate',label:'Deduction start date',type:'date'},{key:'name',label:'Name authorizing salary deduction'},{key:'signature',label:'Signature (type your full name)'},{key:'trn',label:'TRN'},{key:'date',label:'Date signed',type:'date'}]};
export const plans=[{name:'Option 1',fortnightly:1700},{name:'Option 2',fortnightly:2000},{name:'Option 3',fortnightly:2350},{name:'Option 4',fortnightly:2700},{name:'Option 5',fortnightly:2950}];
export const gipHealthHouseholds=['Individual','Couple (spouse or domestic partner)','Parent and one child','Family (spouse or domestic partner and children)'];
export const gipHealthRates=[[2880.35,3543.75,4184.05],[4951.90,6042.50,7681.40],[6669.70,8447.60,10208]];
export const gipRateSheet='/rates/gip-health-security-guards-december-2026.pdf?v=2026-contact';
export const gipAuthorizationText='I authorize my employer to deduct the total fortnightly amount shown for my selected GIP plan, any selected GIP dependant insurance and, if requested, the selected health plan, starting on the date I have selected. This records my enrollment request and does not confirm acceptance or that insurance is in place.';
export const authorizationText='I am aware that the completion and submission of this application form cancels all previous authorization. I hereby authorize my employer to deduct from my salary the total monthly amount shown, starting on the date I have selected. This order may not be canceled except upon the authority of the insured or the insurance company.';
export const privacyText='I agree that the information I provide, including details of my beneficiaries and dependants, may be collected and saved as a private PDF in Joanson’s Google Drive to process this enrollment request. I confirm that I am authorized to provide these details.';
export type GipInput={requestId:string;values:Record<string,string>;beneficiaryCount:number;childCount:number;includeSpouse:boolean;includeTrustee:boolean;plan:number;authorized:boolean;consent:boolean;website?:string;includeHealth?:boolean;healthPlan?:number;healthHousehold?:number;healthChildCount?:number};
export function fortnightlyTotal(plan:number,children:number,spouseSelected:boolean){return (plans[plan]?.fortnightly??0)+children*200+(spouseSelected?300:0);}
export function gipHealthPremium(d:Pick<GipInput,'includeHealth'|'healthPlan'|'healthHousehold'>){return d.includeHealth?gipHealthRates[d.healthHousehold===0?0:d.healthHousehold===3?2:1]?.[d.healthPlan??0]??0:0;}
export function gipTotal(d:Pick<GipInput,'plan'|'childCount'|'includeSpouse'|'includeHealth'|'healthPlan'|'healthHousehold'>){return Math.round((fortnightlyTotal(d.plan,d.childCount,d.includeSpouse)+gipHealthPremium(d))*100)/100;}
export function gipNeedsSpouse(d:Pick<GipInput,'includeSpouse'|'includeHealth'|'healthHousehold'>){return d.includeSpouse||Boolean(d.includeHealth&&(d.healthHousehold===1||d.healthHousehold===3));}
export function gipDependentChildren(d:Pick<GipInput,'childCount'|'includeHealth'|'healthChildCount'>){return Math.max(d.childCount,d.includeHealth?d.healthChildCount??0:0);}
export function sectionsFor(d:Pick<GipInput,'beneficiaryCount'|'childCount'|'includeSpouse'|'includeTrustee'|'includeHealth'|'healthHousehold'|'healthChildCount'>){return [personal,employer,...Array.from({length:d.beneficiaryCount},(_,i)=>beneficiary(i)),...(d.includeTrustee?[trustee]:[]),authorization,nextOfKin,...(gipNeedsSpouse(d)?[{...spouse,title:d.includeHealth?'Spouse or domestic partner information':spouse.title}]:[]),...Array.from({length:gipDependentChildren(d)},(_,i)=>child(i))];}

function dateAge(s:string,now:Date){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s||s>now.toISOString().slice(0,10))return null;return now.getUTCFullYear()-d.getUTCFullYear()-(now.toISOString().slice(5,10)<s.slice(5)?1:0);}
export function parseGip(input:unknown,now=new Date(),profile?:{sections:(d:GipInput)=>Section[];maxChildren:number}):GipInput|null{
 if(!input||typeof input!=='object')return null;const d=input as GipInput;
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(d.requestId)||!d.values||typeof d.values!=='object'||Array.isArray(d.values)||d.authorized!==true||d.consent!==true||Boolean(d.website))return null;
 if(!Number.isInteger(d.beneficiaryCount)||d.beneficiaryCount<1||d.beneficiaryCount>4||!Number.isInteger(d.childCount)||d.childCount<0||d.childCount>(profile?.maxChildren??3)||!Number.isInteger(d.plan)||d.plan<0||d.plan>(profile?3:4)||typeof d.includeSpouse!=='boolean'||typeof d.includeTrustee!=='boolean')return null;
 if(!profile){
  if(d.includeHealth!==undefined&&typeof d.includeHealth!=='boolean')return null;
  if(d.includeHealth){
   if(!Number.isInteger(d.healthPlan)||d.healthPlan!<0||d.healthPlan!>2||!Number.isInteger(d.healthHousehold)||d.healthHousehold!<0||d.healthHousehold!>3||!Number.isInteger(d.healthChildCount)||d.healthChildCount!<0||d.healthChildCount!>10)return null;
   if((d.healthHousehold===0||d.healthHousehold===1)&&d.healthChildCount!==0||d.healthHousehold===2&&d.healthChildCount!==1||d.healthHousehold===3&&d.healthChildCount!<1)return null;
  }
 }
 const values:Record<string,string>={};
 for(const section of (profile?.sections??sectionsFor)(d))for(const f of section.fields){const key=section.key+'.'+f.key;const raw=d.values[key];if(raw!==undefined&&typeof raw!=='string')return null;const v=(raw??'').trim();if((!f.optional&&!v)||v.length>(f.type==='textarea'?1000:160)||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(v))return null;
 if(v&&f.options&&!f.options.includes(v))return null;
 if(v&&f.type==='date'&&f.key!=='startDate'&&dateAge(v,now)===null)return null;
 if(v&&f.key==='startDate'){const dt=new Date(v+'T00:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(dt.getTime())||dt.toISOString().slice(0,10)!==v)return null;}
 if(v&&f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))return null;
 if(v&&f.type==='tel'&&(!/^[+\d\s().-]+$/.test(v)||v.replace(/\D/g,'').length<7||v.replace(/\D/g,'').length>15))return null;
 values[key]=v;}
 const shares=Array.from({length:d.beneficiaryCount},(_,i)=>Number(values[`beneficiary${i}.split`]));if(shares.some(n=>!Number.isFinite(n)||n<=0||n>100)||Math.abs(shares.reduce((a,b)=>a+b,0)-100)>.001)return null;
 if(Array.from({length:d.beneficiaryCount},(_,i)=>dateAge(values[`beneficiary${i}.dateOfBirth`],now)!).some(age=>age<18)&&!d.includeTrustee)return null;
 if(d.includeTrustee&&dateAge(values['trustee.dateOfBirth'],now)!<18)return null;
 if(Array.from({length:profile?d.childCount:gipDependentChildren(d)},(_,i)=>dateAge(values[`child${i}.dateOfBirth`],now)!).some(age=>age>25))return null;
 if(!/^\d{9}$/.test(values['authorization.trn'].replace(/[\s-]/g,'')))return null;
 return {requestId:d.requestId,values,beneficiaryCount:d.beneficiaryCount,childCount:d.childCount,includeSpouse:d.includeSpouse,includeTrustee:d.includeTrustee,plan:d.plan,authorized:true,consent:true,...(!profile?{includeHealth:d.includeHealth===true,healthPlan:d.includeHealth?d.healthPlan:undefined,healthHousehold:d.includeHealth?d.healthHousehold:undefined,healthChildCount:d.includeHealth?d.healthChildCount:undefined}:{})};
}
export function gipPdfPayload(d:GipInput){const total=gipTotal(d);return {entry:'GIP enrollment',requestId:d.requestId,name:[d.values['personal.firstName'],d.values['personal.middleName'],d.values['personal.lastName']].filter(Boolean).join(' '),dateOfBirth:d.values['personal.dateOfBirth'],sections:[{title:'Insurance selection and fortnightly premiums',rows:[{label:'GIP option',value:plans[d.plan].name},{label:'GIP premium including selected dependants',value:`J$${fortnightlyTotal(d.plan,d.childCount,d.includeSpouse).toFixed(2)} fortnightly`},{label:'Health plan requested',value:d.includeHealth?'Yes':'No'},...(d.includeHealth?[{label:'Health option',value:`Option ${d.healthPlan!+1}`},{label:'Health household',value:gipHealthHouseholds[d.healthHousehold!]},{label:'Children on health plan',value:String(d.healthChildCount??0)},{label:'Health premium',value:`J$${gipHealthPremium(d).toFixed(2)} fortnightly`}]:[]),{label:'Total fortnightly deduction authorized',value:`J$${total.toFixed(2)}`},{label:'Rate sheet',value:'GIP and Health Rates up to December 2026'}]},...sectionsFor(d).map(s=>({title:s.title,rows:s.fields.map(f=>({label:f.label,value:d.values[s.key+'.'+f.key]||'Not provided'}))}))],plan:`${plans[d.plan].name}${d.includeHealth?` + Health Option ${d.healthPlan!+1}`:''}`,paymentFrequency:'Fortnightly',paymentTotal:total,monthlyTotal:Math.round(total*2*100)/100,childCount:d.childCount,includeSpouse:d.includeSpouse,authorizationText:gipAuthorizationText,privacyText};}
