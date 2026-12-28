// WhatsApp assistant for people who message the business (often from the
// Facebook page or an ad): the conversation itself, with no network or storage.
// It asks a few questions one at a time, then hands the answers back as a lead.
import {quoteMarital,quoteSmoking,quoteEmployment,quotePayerEmployment,quoteAge,quoteNeedsPayer} from '../quote-request';

export type Reply =
  | {kind:'contacts';body:string;name:string;phone:string}
  | {kind:'text';body:string}
  | {kind:'buttons';body:string;buttons:{id:string;title:string}[]}
  | {kind:'list';body:string;button:string;rows:{id:string;title:string;description?:string}[]};
export type Referral={sourceType?:string;headline?:string;sourceUrl?:string};
export type Incoming={text?:string;choiceId?:string;referral?:Referral};
export type Session={step:'questions'|'handoff'|'done';answers:Record<string,string>;updatedAt:number;seen:string[];optedOut?:boolean;mediaReplyAt?:number};
export type FlowResult={session:Session;replies:Reply[];lead?:Record<string,string>};

const DAY=24*60*60*1000;

export function redirectMedia(previous:Session|null,now=Date.now()):FlowResult{
  const session:Session=previous??{step:'questions',answers:{},updatedAt:now,seen:[]};
  // One card for a burst of photos or voice notes. Keep the current question and answers.
  if(session.optedOut||(session.mediaReplyAt!==undefined&&now-session.mediaReplyAt<60000))
    return {session,replies:[]};
  const phone='+1 876-210-9898';
  return {session:{...session,mediaReplyAt:now},replies:[
    {kind:'text',body:`This is an automated reply. I can’t review images or voice notes here. Please open Zoe’s contact card and resend your image or voice note to her on WhatsApp at ${phone}. Zoe is Joanson’s assistant.`},
    {kind:'contacts',name:'Zoe',phone,body:`Zoe | ${phone}`},
  ]};
}

type Choice={title:string;value:string;description?:string};
type Question={
  key:string;
  when?:(a:Record<string,string>)=>boolean;
  prompt:string;
  choices?:Choice[];
  list?:boolean;
  check?:(text:string)=>string|{error:string};
};
const opts=(values:string[],titles:string[]):Choice[]=>values.map((value,i)=>({value,title:titles[i]}));
const needsPayer=(a:Record<string,string>)=>quoteNeedsPayer(a.employment??'');
const length=(min:number,max:number,error:string)=>(text:string)=>text.length>=min&&text.length<=max?text:{error};
const dobError='Please send the date of birth as DD/MM/YYYY, for example 14/02/1991.';
function birthDate(text:string,minAge:number){
  const m=text.match(/^(\d{1,2})[/\-. ](\d{1,2})[/\-. ](\d{4})$/);
  if(!m)return {error:dobError};
  const iso=`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
  const age=quoteAge(iso);
  if(age===null)return {error:dobError};
  if(age<minAge)return {error:'The person paying must be 18 or older. Please send their date of birth as DD/MM/YYYY.'};
  return iso;
}

// What people can pick for "What would you like help with?": the title shown
// (24 characters at most), the line under it, and the product saved to the sheet.
export const whatsappHelp:[string,string,string][]=[
  ['Looking after my family','Life cover so they are cared for if I die','Life insurance'],
  ['Covering mortgage/loans','Life cover to help clear a mortgage or loan','Mortgage or loan life cover'],
  ['Taking care of my health','A health card for doctor and hospital costs','Health insurance'],
  ['Preparing for illness','A lump sum if I am diagnosed with a serious illness','Critical illness'],
  ['Protecting my income','Money coming in if I can’t work through illness or injury','Income protection'],
  ['If I have an accident','Cover for injury or death from an accident','Accident cover'],
  ['Medical-free cover','Cover without a medical exam','No medical exam insurance'],
  ['Planning my retirement','An income for when I stop working','Pension'],
  ['Building my savings','Saving and investing for the future','Savings and investing'],
  ['Covering staff/coworkers','Group life, health or pension plans for salaried individuals','Group plans'],
];
export const whatsappHelpValues=whatsappHelp.map(([title,,product])=>`${title} (${product})`);
const INTRO='May I ask you a few questions? If that’s okay, please reply with your first name. You can also say “No thanks.”';
function firstName(text:string){
  const value=text.trim().replace(/^(?:(?:yes|sure|ok(?:ay)?|hi|hello)[,! ]+)?(?:my (?:first )?name is|i am|i['’]m|it['’]s|call me)\s+/i,'').replace(/^(?:yes|sure|ok(?:ay)?)[, ]+/i,'').replace(/[.!]+$/,'').trim();
  const first=value.split(/\s+/)[0];
  if(!/^[\p{L}][\p{L}\p{M}'’-]{0,49}(?:\s+[\p{L}][\p{L}\p{M}'’-]{0,49}){0,2}$/u.test(value)||/^(?:y|n|yes|no|okay|ok|k|hi|hey|hello|thanks|please|sure|go|fine|yeah|yep|yup|alright|of|i|my|what|how|can|need|help|interested|insurance|health|life|gip|good|tell|call|send|why|more|price|want|stop|not|nope|nah|info|morning|thanks)$/i.test(first))return {error:'Please type your first name or say “No thanks.”'};
  return first;
}
const gip=(a:Record<string,string>)=>a.enquiry==='GIP';
export const GIP_INTEREST='Guards Income Protector (GIP)';
export const gipFields=['securityCompany','workParish','salaryDeduction','premiumReadiness'] as const;
export function gipSummary(a:Record<string,string>){
  return `${GIP_INTEREST}\nSecurity company: ${a.securityCompany}\nWork parish: ${a.workParish}\nSalary deduction: ${a.salaryDeduction}\nComfortable considering J$1,700 per fortnight: ${a.premiumReadiness}`;
}
// The order here is the order of the conversation.
const QUESTIONS:Question[]=[
  {key:'name',prompt:'What’s your first name?',check:firstName},
  {key:'dateOfBirth',prompt:'What is your date of birth? Please send it as DD/MM/YYYY.',check:t=>birthDate(t,0)},
  {key:'maritalStatus',list:true,prompt:'What is your marital status?',choices:opts(quoteMarital,quoteMarital)},
  {key:'smokingStatus',prompt:'Do you smoke?',choices:opts(quoteSmoking,['No, I don’t smoke','Yes, I smoke'])},
  {key:'employment',list:true,prompt:'Are you employed?',choices:opts(quoteEmployment,['Yes, employed','Not employed','Self employed','Retired','Student'])},
  {key:'occupation',when:a=>!gip(a),prompt:'What is your occupation?',check:length(2,100,'Please type your occupation.')},
  {key:'securityCompany',when:gip,prompt:'Which security company do you currently work with? If you are between jobs, please say so.',check:length(2,100,'Please send the security company’s name, or say that you are between jobs.')},
  {key:'workParish',when:gip,prompt:'Which parish do you work in?',check:length(2,100,'Please send the parish where you work.')},
  {key:'salaryDeduction',when:gip,prompt:'Can your employer arrange salary deductions for insurance?',choices:opts(['Yes','No','Not sure'],['Yes','No','Not sure'])},
  {key:'premiumReadiness',when:gip,prompt:'GIP plans start at J$1,700 per fortnight. Are you comfortable considering that cost? Benefits depend on the plan selected.',choices:opts(['Yes','Need more details','Not at the moment'],['Yes','Need more details','Not at the moment'])},
  {key:'payerName',when:needsPayer,prompt:'Because you’re a student or not employed, I also need some details for the person who would pay for the cover. They must be 18 or older.\n\nWhat is the payer’s full name?',check:length(2,100,'Please send the payer’s full name.')},
  {key:'payerDateOfBirth',when:needsPayer,prompt:'What is the payer’s date of birth? Please send it as DD/MM/YYYY.',check:t=>birthDate(t,18)},
  {key:'payerEmployment',when:needsPayer,prompt:'Is the payer employed?',choices:opts(quotePayerEmployment,['Employed','Self employed','Retired'])},
  {key:'payerOccupation',when:needsPayer,prompt:'What is the payer’s occupation?',check:length(2,100,'Please type the payer’s occupation.')},
  {key:'payerPhone',when:needsPayer,prompt:'What is the payer’s phone number? Include the area code.',check:t=>/^[+\d\s()-]+$/.test(t)&&t.replace(/\D/g,'').length>=7&&t.replace(/\D/g,'').length<=15?t:{error:'Please send a phone number with the area code, for example 876 555 0100.'}},
  {key:'interest',when:a=>!gip(a),list:true,prompt:'What would you like help with?',choices:whatsappHelp.map(([title,description,product])=>({value:`${title} (${product})`,title,description}))},
];

function nextQuestion(a:Record<string,string>){return QUESTIONS.find(q=>(q.when?.(a)??true)&&!(q.key in a));}

function ask(q:Question):Reply{
  if(q.choices&&q.list)return {kind:'list',body:q.prompt,button:'Choose',rows:q.choices.map((c,i)=>({id:`${q.key}:${i}`,title:c.title,...(c.description&&c.description!==c.title?{description:c.description}:{})}))};
  if(q.choices)return {kind:'buttons',body:q.prompt,buttons:q.choices.map((c,i)=>({id:`${q.key}:${i}`,title:c.title}))};
  return {kind:'text',body:q.prompt};
}

function answer(q:Question,input:Incoming):string|{error:string}{
  const text=(input.text??'').trim();
  if(q.choices){
    if(input.choiceId?.startsWith(q.key+':')){const c=q.choices[Number(input.choiceId.slice(q.key.length+1))];if(c)return c.value;}
    const lower=text.toLowerCase(),n=Number(text);

    const c=q.choices.find(c=>c.title.toLowerCase()===lower||c.value.toLowerCase()===lower)??(Number.isInteger(n)&&n>=1?q.choices[n-1]:undefined);
    return c?c.value:{error:'Please tap one of the options below.'};
  }
  if(!text)return {error:'Please type your answer.'};
  return q.check?q.check(text):text;
}

function source(referral?:Referral):Record<string,string>{
  if(!referral)return {cameFrom:'Direct message'};
  const type=referral.sourceType==='ad'?'Facebook or Instagram ad':referral.sourceType==='post'?'Facebook or Instagram post':'Ad or post';
  return {cameFrom:type,adOrPost:(referral.headline??'').slice(0,200),sourceUrl:(referral.sourceUrl??'').slice(0,300)};
}

const handoff:Reply={kind:'text',body:'No problem. You can call Joanson on +1 (876) 319-5639 or WhatsApp him at +1 (876) 210-9898. He’ll respond within 24 hours.'};

export function handle(previous:Session|null,input:Incoming,now=Date.now()):FlowResult{
  const text=(input.text??'').trim(),idle=previous?now-previous.updatedAt:Infinity;
  const seen=previous?.seen??[];
  const start=():FlowResult=>{
    const isGip=/\bGIP\b|guards income protector/i.test(text+' '+(input.referral?.headline??''));
    const answers={...source(input.referral),...(isGip?{enquiry:'GIP',occupation:'Security guard',interest:GIP_INTEREST}:{})};
    return {session:{step:'questions',answers,updatedAt:now,seen},replies:[{kind:'text',body:(isGip?'Thanks for your interest in the Guards Income Protector! ':'Hi, thanks for reaching out 😊 ')+INTRO}]};
  };
  // Resume unfinished questionnaires. Only start over on an explicit restart.
  if(/^(?:stop|unsubscribe|do not contact me|don['’]t contact me)[.! ]*$/i.test(text))
    return {session:{step:'handoff',answers:{},updatedAt:now,seen,optedOut:true},replies:[]};
  if(!previous||(previous.step!=='questions'&&idle>30*DAY))return start();
  if(/^(restart|start over)$/i.test(text)){
    const restarted=start();
    if(gip(previous.answers))return handle(null,{text:'GIP',referral:input.referral},now);
    return restarted;
  }
  // An explicit new GIP enquiry can switch a general questionnaire, but never interrupts a human handoff.
  if(previous.step==='questions'&&!gip(previous.answers)&&/\bGIP\b|guards income protector/i.test(text))return start();
  if(/^(agent|human|talk to joanson)$/i.test(text))return {session:{step:'handoff',answers:{},updatedAt:now,seen},replies:[handoff]};
  // While Joanson is handling a chat, or after the questions are done, the assistant stays quiet.
  if(previous.step!=='questions')return {session:{...previous,updatedAt:now},replies:[]};
  const answers={...previous.answers};
  const q=nextQuestion(answers)!;
  if(q.key==='name'){
    if(input.choiceId==='okay:1'||/^(?:n|no|nope|nah|not now|no thanks|no thank you|2)[.!, ]*$/i.test(text))
      return {session:{step:'handoff',answers:{},updatedAt:now,seen,optedOut:true},lead:{...answers,declined:'Yes'},replies:[handoff]};
    if(input.choiceId==='okay:0'||/^(?:y|yes|yeah|sure|okay|ok|1|go ahead)[.! ]*$/i.test(text))
      return {session:{...previous,updatedAt:now},replies:[ask(q)]};
  }
  const value=answer(q,input);
  if(typeof value!=='string')return {session:{...previous,updatedAt:now},replies:[{kind:'text',body:value.error},ask(q)]};
  answers[q.key]=value;
  const next=nextQuestion(answers);
  if(next)return {session:{...previous,answers,updatedAt:now},replies:[ask(next)]};
  const name=answers.name.split(' ')[0];
  // Answers go to the lead sheet; the saved conversation keeps none of them.
  return {session:{step:'done',answers:{},updatedAt:now,seen},lead:answers,replies:[{kind:'text',body:`Thanks, ${name}. Joanson will get back to you within 24 hours, by call from +1 (876) 319-5639 or WhatsApp from +1 (876) 210-9898.`}]};
}

// Joanson replied from the WhatsApp Business app, so the assistant steps back.
export function joansonReplied(previous:Session|null,now=Date.now()):Session{
  return {step:'handoff',answers:{},updatedAt:now,seen:previous?.seen??[]};
}
