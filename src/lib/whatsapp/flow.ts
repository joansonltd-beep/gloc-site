// WhatsApp quote assistant: the conversation itself, with no network or storage.
// It asks the same questions as the website quote form, one at a time, and
// returns the replies to send plus, once confirmed, a request body for
// parseQuoteRequest (the same checks and sheet as the website form).
import {quoteInterests,quoteEmployment,quotePayerEmployment,quoteMarital,quoteSmoking,quoteGenders,quotePayout,quoteAge,quoteNeedsPayer} from '../quote-request';

export type Reply =
  | {kind:'text';body:string}
  | {kind:'buttons';body:string;buttons:{id:string;title:string}[]}
  | {kind:'list';body:string;button:string;rows:{id:string;title:string;description?:string}[]};
export type Incoming={text?:string;choiceId?:string};
export type Session={step:'menu'|'questions'|'confirm'|'handoff'|'done';answers:Record<string,string>;updatedAt:number;seen:string[]};
export type FlowResult={session:Session;replies:Reply[];submit?:Record<string,string>};

const DAY=24*60*60*1000;
const PRIVACY='https://www.joansonbjames.com/privacy';
const GROUP=quoteInterests[quoteInterests.length-1];
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Choice={title:string;value:string;description?:string};
type Question={
  key:string;
  when?:(a:Record<string,string>)=>boolean;
  prompt:(a:Record<string,string>)=>string;
  choices?:Choice[];
  list?:boolean;
  optional?:boolean;
  check?:(text:string,a:Record<string,string>)=>string|{error:string};
};
const opts=(values:string[],titles?:string[]):Choice[]=>values.map((value,i)=>({value,title:titles?.[i]??value}));
const needsPayer=(a:Record<string,string>)=>quoteNeedsPayer(a.employment??'');
const length=(min:number,max:number,error:string)=>(text:string)=>text.length>=min&&text.length<=max?text:{error};
function birthDate(text:string,minAge:number,error:string){
  const m=text.match(/^(\d{1,2})[/\-. ](\d{1,2})[/\-. ](\d{4})$/);
  if(!m)return {error};
  const iso=`${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;
  const age=quoteAge(iso);
  if(age===null)return {error};
  if(age<minAge)return {error:'The person paying must be 18 or older. Please send their date of birth as DD/MM/YYYY.'};
  return iso;
}
const dobError='Please send the date of birth as DD/MM/YYYY, for example 14/02/1991.';

// The order here is the order of the conversation.
const QUESTIONS:Question[]=[
  {key:'insuranceStatus',prompt:()=> 'Where are you with insurance right now?',choices:[{title:'I have insurance',value:'I have insurance'},{title:'No insurance yet',value:"I don't have insurance"}]},
  {key:'interest',list:true,prompt:()=> 'What would you like help with?',choices:quoteInterests.map((value,i)=>({value,description:value,title:['Life cover for family','Life cover for a loan','Health insurance','Critical illness','Pension and retirement','Saving and investing','Group plans for a team'][i]}))},
  {key:'moreThan10',when:a=>a.interest===GROUP,prompt:()=> 'Does the group have more than 10 people?',choices:opts(['Yes','No'])},
  {key:'name',prompt:()=> 'What is your full name?',check:length(2,100,'Please send your full name.')},
  {key:'dateOfBirth',prompt:()=> 'What is your date of birth? Please send it as DD/MM/YYYY.',check:t=>birthDate(t,0,dobError)},
  {key:'gender',prompt:()=> 'Sex or gender?',choices:opts(quoteGenders)},
  {key:'countryChoice',prompt:()=> 'Which country do you live in?',choices:[{title:'Jamaica',value:'Jamaica'},{title:'Another country',value:'Other'}]},
  {key:'countryOther',when:a=>a.countryChoice==='Other',prompt:()=> 'Please type the name of the country you live in.',check:length(2,100,'Please type the country name.')},
  {key:'maritalStatus',list:true,prompt:()=> 'Marital status?',choices:opts(quoteMarital)},
  {key:'smokingStatus',prompt:()=> 'Do you smoke?',choices:opts(quoteSmoking)},
  {key:'employment',list:true,prompt:()=> 'Are you employed?',choices:opts(quoteEmployment,['Yes, employed','Not employed','Self employed','Retired','Student'])},
  {key:'occupation',prompt:()=> 'What is your occupation?',check:length(2,100,'Please type your occupation.')},
  {key:'payout',list:true,prompt:()=> 'What payout amount would you like the cover to provide?',choices:quotePayout.map((value,i)=>({value,description:value,title:['Under J$1 million','J$1M to J$3M','J$3M to J$5M','J$5M to J$10M','J$10M to J$20M','Over J$20 million','Not sure yet'][i]}))},
  {key:'email',optional:true,prompt:()=> 'What is your email address? Type it, or tap Skip.',check:t=>emailPattern.test(t)&&t.length<=254?t:{error:'That email address doesn’t look right. Please check it, or tap Skip.'}},
  {key:'emailConsent',when:a=>!!a.email,prompt:()=> 'May Joanson email you about this request?',choices:[{title:'Yes, email me',value:'Yes'},{title:'No thanks',value:'No'}]},
  {key:'payerName',when:needsPayer,prompt:()=> 'Because you’re a student or not employed, I also need the details of the person who will pay for the cover. They must be 18 or older.\n\nWhat is the payer’s full name?',check:length(2,100,'Please send the payer’s full name.')},
  {key:'payerDateOfBirth',when:needsPayer,prompt:()=> 'What is the payer’s date of birth? Please send it as DD/MM/YYYY.',check:t=>birthDate(t,18,dobError)},
  {key:'payerGender',when:needsPayer,prompt:()=> 'The payer’s sex or gender?',choices:opts(quoteGenders)},
  {key:'payerCountryChoice',when:needsPayer,prompt:()=> 'Which country does the payer live in?',choices:[{title:'Jamaica',value:'Jamaica'},{title:'Another country',value:'Other'}]},
  {key:'payerCountryOther',when:a=>needsPayer(a)&&a.payerCountryChoice==='Other',prompt:()=> 'Please type the payer’s country.',check:length(2,100,'Please type the country name.')},
  {key:'payerMaritalStatus',when:needsPayer,list:true,prompt:()=> 'The payer’s marital status?',choices:opts(quoteMarital)},
  {key:'payerSmokingStatus',when:needsPayer,prompt:()=> 'Does the payer smoke?',choices:opts(quoteSmoking)},
  {key:'payerEmployment',when:needsPayer,prompt:()=> 'Is the payer employed?',choices:opts(quotePayerEmployment,['Employed','Self employed','Retired'])},
  {key:'payerOccupation',when:needsPayer,prompt:()=> 'What is the payer’s occupation?',check:length(2,100,'Please type the payer’s occupation.')},
  {key:'payerPhone',when:needsPayer,prompt:()=> 'What is the payer’s phone number? Include the area code.',check:t=>/^[+\d\s()-]+$/.test(t)&&t.replace(/\D/g,'').length>=7&&t.replace(/\D/g,'').length<=15?t:{error:'Please send a phone number with the area code, for example 876 555 0100.'}},
  {key:'payerEmail',when:needsPayer,optional:true,prompt:()=> 'The payer’s email address? Type it, or tap Skip.',check:t=>emailPattern.test(t)&&t.length<=254?t:{error:'That email address doesn’t look right. Please check it, or tap Skip.'}},
  {key:'comments',optional:true,prompt:()=> 'Anything else you’d like Joanson to know? Type it, or tap Skip.',check:length(1,1000,'Please keep it under 1,000 characters.')},
];

function nextQuestion(a:Record<string,string>){return QUESTIONS.find(q=>(q.when?.(a)??true)&&!(q.key in a));}

function ask(q:Question,a:Record<string,string>):Reply{
  const body=q.prompt(a);
  if(q.choices&&q.list)return {kind:'list',body,button:'Choose',rows:q.choices.map((c,i)=>({id:`${q.key}:${i}`,title:c.title,...(c.description&&c.description!==c.title?{description:c.description}:{})}))};
  if(q.choices)return {kind:'buttons',body,buttons:q.choices.map((c,i)=>({id:`${q.key}:${i}`,title:c.title}))};
  if(q.optional)return {kind:'buttons',body,buttons:[{id:`${q.key}:skip`,title:'Skip'}]};
  return {kind:'text',body};
}

function answer(q:Question,input:Incoming,a:Record<string,string>):string|{error:string}{
  const text=(input.text??'').trim();
  if(q.choices){
    if(input.choiceId?.startsWith(q.key+':')){const c=q.choices[Number(input.choiceId.slice(q.key.length+1))];if(c)return c.value;}
    const lower=text.toLowerCase(),n=Number(text);
    const c=q.choices.find(c=>c.title.toLowerCase()===lower||c.value.toLowerCase()===lower)??(Number.isInteger(n)&&n>=1?q.choices[n-1]:undefined);
    return c?c.value:{error:'Please tap one of the options below.'};
  }
  if(q.optional&&(input.choiceId===`${q.key}:skip`||/^skip$/i.test(text)))return '';
  if(!text)return {error:'Please type your answer.'};
  return q.check?q.check(text,a):text;
}

const greeting:Reply[]=[{kind:'buttons',body:`Hi, thanks for messaging Joanson Baptiste James. I can take a few details for a free insurance quote. It takes about 3 minutes.\n\nBy tapping Get a quote, you agree that Joanson may use these details to contact you about your insurance and financial planning options. Privacy policy: ${PRIVACY}`,buttons:[{id:'menu:quote',title:'Get a quote'},{id:'menu:talk',title:'Talk to Joanson'}]}];
const handoff:Reply={kind:'text',body:'No problem. Joanson will reply to you here personally. He’s not available from sunset Friday to sunset Saturday. If you’d like a quote later, send the word quote.'};

function summary(a:Record<string,string>):string{
  const line=(label:string,v?:string)=>v?`${label}: ${v}`:'';
  const country=(choice?:string,other?:string)=>choice==='Other'?other:choice;
  return ['Please check your details:',
    line('Help with',a.interest),line('Name',a.name),line('Date of birth',a.dateOfBirth&&a.dateOfBirth.split('-').reverse().join('/')),line('Sex or gender',a.gender),line('Country',country(a.countryChoice,a.countryOther)),line('Marital status',a.maritalStatus),line('Smoking',a.smokingStatus),line('Employed',a.employment),line('Occupation',a.occupation),line('Payout',a.payout),line('Email',a.email),
    a.payerName?'\nPerson paying:':'',line('Name',a.payerName),line('Date of birth',a.payerDateOfBirth&&a.payerDateOfBirth.split('-').reverse().join('/')),line('Employed',a.payerEmployment),line('Occupation',a.payerOccupation),line('Phone',a.payerPhone),
  ].filter(Boolean).join('\n');
}

export function requestBody(a:Record<string,string>,waId:string,requestId:string):Record<string,unknown>{
  const payer=needsPayer(a)?{payerName:a.payerName,payerDateOfBirth:a.payerDateOfBirth,payerGender:a.payerGender,payerCountry:a.payerCountryChoice,payerCountryOther:a.payerCountryOther,payerMaritalStatus:a.payerMaritalStatus,payerSmokingStatus:a.payerSmokingStatus,payerEmployment:a.payerEmployment,payerOccupation:a.payerOccupation,payerPhone:a.payerPhone,payerEmail:a.payerEmail??''}:{};
  return {requestId,name:a.name,phone:'+'+waId,email:a.email??'',emailConsent:a.emailConsent==='Yes',dateOfBirth:a.dateOfBirth,gender:a.gender,country:a.countryChoice,countryOther:a.countryOther??'',maritalStatus:a.maritalStatus,smokingStatus:a.smokingStatus,employment:a.employment,occupation:a.occupation,insuranceStatus:a.insuranceStatus,interest:a.interest,payout:a.payout,groupRates:a.interest===GROUP,moreThan10:a.moreThan10==='Yes',securityGuard:false,comments:a.comments??'',contactConsent:true,whatsappConsent:true,sourcePage:'WhatsApp',...payer};
}

export function handle(previous:Session|null,input:Incoming,now=Date.now()):FlowResult{
  const text=(input.text??'').trim(),idle=previous?now-previous.updatedAt:Infinity;
  const fresh=(step:Session['step'],answers:Record<string,string>={}):Session=>({step,answers,updatedAt:now,seen:previous?.seen??[]});
  const start=():FlowResult=>{const s=fresh('questions');return {session:s,replies:[ask(nextQuestion(s.answers)!,s.answers)]};};
  // A conversation left for a week (or a finished one after a month) starts again with the greeting.
  if(!previous||(previous.step==='done'?idle>30*DAY:idle>7*DAY))return {session:fresh('menu'),replies:greeting};
  if(/^(restart|start over)$/i.test(text))return start();
  if(/^(agent|human|talk to joanson)$/i.test(text)||input.choiceId==='menu:talk')return {session:fresh('handoff'),replies:[handoff]};
  // While Joanson is handling a chat, or after a request is sent, the assistant stays quiet unless asked.
  if(previous.step==='handoff'||previous.step==='done')return /^quote$/i.test(text)?start():{session:{...previous,updatedAt:now},replies:[]};
  if(previous.step==='menu'){
    if(input.choiceId==='menu:quote'||/^(get a quote|quote|yes|start)$/i.test(text))return start();
    return {session:{...previous,updatedAt:now},replies:greeting};
  }
  const answers={...previous.answers};
  if(previous.step==='confirm'){
    if(input.choiceId==='confirm:send'||/^(send|send request|yes)$/i.test(text))return {session:{...previous,updatedAt:now},replies:[],submit:answers};
    if(input.choiceId==='confirm:restart')return start();
    return {session:{...previous,updatedAt:now},replies:[{kind:'buttons',body:'Is everything correct?',buttons:[{id:'confirm:send',title:'Send request'},{id:'confirm:restart',title:'Start over'}]}]};
  }
  const q=nextQuestion(answers)!;
  const value=answer(q,input,answers);
  if(typeof value!=='string')return {session:{...previous,updatedAt:now},replies:[{kind:'text',body:value.error},ask(q,answers)]};
  answers[q.key]=value;
  const next=nextQuestion(answers);
  if(next)return {session:{...previous,step:'questions',answers,updatedAt:now},replies:[ask(next,answers)]};
  return {session:{...previous,step:'confirm',answers,updatedAt:now},replies:[{kind:'text',body:summary(answers)},{kind:'buttons',body:'Is everything correct?',buttons:[{id:'confirm:send',title:'Send request'},{id:'confirm:restart',title:'Start over'}]}]};
}

export function submitted(session:Session,now=Date.now()):FlowResult{
  const name=(session.answers.name??'').split(' ')[0];
  // Answers now live in the quote sheet; the saved conversation keeps none of them.
  return {session:{step:'done',answers:{},updatedAt:now,seen:session.seen},replies:[{kind:'text',body:`Thanks${name?', '+name:''}. Your quote request is in. Joanson will contact you here on WhatsApp. He’s not available from sunset Friday to sunset Saturday.`}]};
}
