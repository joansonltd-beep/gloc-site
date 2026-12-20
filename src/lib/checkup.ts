import content from './checkup-content.json';

export const checkupContent = content;
export type Branch = 'A' | 'B' | 'C' | 'D';
export type TierIndex = 0 | 1 | 2;
export type QuizAnswers = Record<string, string | string[]>;
export type QuizQuestion = {key:string; heading:string; options:string[]};
export type QuizScreen = {questions:QuizQuestion[]; multi?:boolean; subtext?:string; helper?:string};
export const screens:Record<string,QuizScreen> = content.screens;
export const consentVersion = 'checkup-consent-v1';
export const saveError = "I couldn't save your answers just now. Please try again. Trying again won't create a duplicate.";
export const shortGoals:Record<Branch,string> = {A:'protecting my family',B:'health and critical illness insurance',C:'retirement income',D:'a full financial review'};
const branches:Branch[] = ['A','B','C','D'];
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

export function branchFor(goal:unknown):Branch|null {
  const index=screens.goal.questions[0].options.indexOf(String(goal));
  return index>=0?branches[index]:null;
}
export function screenFor(step:number,branch:Branch):QuizScreen|null {
  const key=({1:'goal',2:'dependents',3:'lifeStage',4:'age',5:'income',9:'health',10:'budgetChoice'} as Record<number,string>)[step] || (step>=6&&step<=8?`${branch}${step-1}`:'');
  return screens[key] || null;
}
export function normalizeCheckupPhone(value:unknown) {
  if(typeof value!=='string'||value.length>40||!/^\+?[\d\s()-]+$/.test(value.trim()))return '';
  const digits=value.replace(/\D/g,'');
  return /^876\d{7}$/.test(digits)?'1'+digits:/^1876\d{7}$/.test(digits)?digits:'';
}
export function toggleCheckupChoice(selected:string[],option:string,key:string) {
  const nobody='Nobody right now, only me';
  if(key==='dependents'&&option===nobody)return selected.includes(nobody)?[]:[nobody];
  const next=selected.includes(option)?selected.filter(item=>item!==option):[...selected,option];
  return key==='dependents'?next.filter(item=>item!==nobody):next;
}
export function clearBranchAnswers(answers:QuizAnswers):QuizAnswers {
  return {...answers,answer5:'',answer6:'',answer6b:'',answer7:'',answer7b:''};
}
export function checkupSourcePage(value:string) {
  try {
    const url=new URL(value,'https://www.joansonbjames.com');
    if(url.pathname!=='/review')return '/review';
    const params=new URLSearchParams();
    for(const [key,item] of url.searchParams)if(/^(utm_[a-z0-9_]+|ad[a-z0-9_]*|campaign[a-z0-9_]*|gclid|fbclid)$/.test(key)&&item.length<=160&&!/[\x00-\x1f]/.test(item))params.set(key,item);
    return '/review'+(params.size?'?'+params.toString():'');
  } catch {return '/review';}
}
export function checkupPrices(budgetChoice:string,monthlyBudget?:number) {
  const index=screens.budgetChoice.questions[0].options.indexOf(budgetChoice);
  const presets=[[4500,7500,12000],[9000,18000,27000],[21000,37500,54000],[39000,60000,90000]];
  const typed=index===4;
  if(index<0||(typed&&(!Number.isInteger(monthlyBudget)||monthlyBudget!<2000||monthlyBudget!>1000000)))return null;
  const monthly=typed?[.6,1,1.5].map(factor=>Math.max(1000,Math.round(monthlyBudget!*factor/500)*500)):presets[index];
  return monthly.map(value=>({monthly:value,daily:typed?Math.round(value/30/10)*10:value/30}));
}

export function parseCheckup(body:Record<string,unknown>,now=new Date()) {
  const text=(key:string,max=300)=>typeof body[key]==='string'&&body[key].length<=max?body[key].trim():'';
  const requestId=text('requestId',36),firstName=text('firstName',100),email=text('email',254),whatsapp=normalizeCheckupPhone(body.whatsapp),goal=text('goal');
  const branch=branchFor(goal);
  if(!uuid.test(requestId)||!firstName||/[<>\x00-\x1f]/.test(firstName)||!whatsapp||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||body.contactConsent!==true||typeof body.marketingConsent!=='boolean'||!branch||body.branch!==branch||body.website||body.consentText!==content.contactConsent||body.consentVersion!==consentVersion)return null;
  const selected:QuizAnswers={goal};
  for(const step of [2,3,4,5,6,7,8,9,10]) {
    const screen=screenFor(step,branch)!;
    for(const question of screen.questions) {
      const value=body[question.key];
      if(screen.multi) {
        if(!Array.isArray(value)||!value.length||value.length>question.options.length||new Set(value).size!==value.length||!value.every(item=>typeof item==='string'&&question.options.includes(item)))return null;
        if(question.key==='dependents'&&value.includes('Nobody right now, only me')&&value.length!==1)return null;
        selected[question.key]=question.options.filter(item=>value.includes(item));
      } else {
        if(typeof value!=='string'||!question.options.includes(value))return null;
        selected[question.key]=value;
      }
    }
  }
  for(const key of ['answer6b','answer7b'])if(!(key in selected)&&body[key]!==undefined&&body[key]!=='')return null;
  const budgetLabel=String(selected.budgetChoice),typed=budgetLabel===screens.budgetChoice.questions[0].options[4];
  const amount=typed&&(typeof body.monthlyBudget==='string'||typeof body.monthlyBudget==='number')?String(body.monthlyBudget):'';
  if(typed&&!/^\d{4,7}$/.test(amount))return null;
  if(!typed&&body.monthlyBudget!==undefined&&body.monthlyBudget!==''&&body.monthlyBudget!==null)return null;
  const monthlyBudget=typed?Number(amount):undefined,prices=checkupPrices(budgetLabel,monthlyBudget);
  if(!prices)return null;
  const tierIndex=content.tiers[branch].findIndex(tier=>tier.name===body.selectedTier);
  if(tierIndex<0)return null;
  const price=prices[tierIndex];
  return {entry:'Checkup lead' as const,requestId,firstName,whatsapp,email,branch,goal,
    dependents:selected.dependents as string[],lifeStage:selected.lifeStage as string[],age:String(selected.age),income:String(selected.income),
    answer5:String(selected.answer5),answer6:String(selected.answer6),answer6b:String(selected.answer6b||''),answer7:String(selected.answer7),answer7b:String(selected.answer7b||''),health:String(selected.health),smoking:String(selected.smoking),
    budgetChoice:typed?'Typed amount':budgetLabel,monthlyBudget:monthlyBudget??'',selectedTier:content.tiers[branch][tierIndex].name,tierMonthly:price.monthly,tierDaily:price.daily,
    contactConsent:true as const,marketingConsent:body.marketingConsent,consentText:content.contactConsent,marketingConsentText:content.marketingConsent,consentVersion,submittedAt:now.toISOString(),sourcePage:checkupSourcePage(text('sourcePage',1600)),website:''};
}
export type CheckupLead = NonNullable<ReturnType<typeof parseCheckup>>;

export function checkupSummary(branch:Branch,answers:QuizAnswers) {
  const incomePhrases:Record<string,string>={'Under J$80,000':'under J$80,000','J$80,000 to J$150,000':'J$80,000 to J$150,000','J$150,000 to J$300,000':'J$150,000 to J$300,000','J$300,000 to J$500,000':'J$300,000 to J$500,000','Over J$500,000':'over J$500,000'};
  const agePhrases:Record<string,string>={'18 to 29':'18 to 29','30 to 39':'30 to 39','40 to 49':'40 to 49','50 to 59':'50 to 59','60 or older':'60 or older'};
  const monthPhrases:Record<string,string>={'Less than 1 month':'less than 1 month','1 to 3 months':'1 to 3 months','3 to 6 months':'3 to 6 months','More than 6 months':'more than 6 months'};
  const points:string[]=[];
  const income=String(answers.income||'');
  const incomeRange=incomePhrases[income];
  const duration:Record<string,string>={
    'About 3 years, to give them time to adjust':'for about 3 years',
    'About 5 years':'for about 5 years',
    'About 10 years':'for about 10 years',
    'Until my youngest child finishes school':'until your youngest child finishes school',
  };
  const familyDuration=duration[String(answers.answer5)];
  const incomeLine=income && income!=="I'd rather not say" ? branch==='A'
    ? familyDuration
      ? `With an income of ${incomeRange} a month, we'll start by working out how much your family would need to replace it ${familyDuration}.`
      : `With an income of ${incomeRange} a month, we'll work out together how long your family would need it replaced.`
    : branch==='D' ? `With an income of ${incomeRange} a month, the first thing we'll work out is how much your family would need if that income stopped.` : '' : '';
  if(branch==='A') {
    const support=incomeLine || (familyDuration?`You told me your family would need support ${familyDuration}.`:"We'll work out together how long your family would need support.");
    const loans:Record<string,string>={'No major loans':"You don't have any major loans.",'Under J$5 million':'Your biggest loan is under J$5 million.','J$5 million to J$15 million':'Your biggest loan is between J$5 million and J$15 million.','J$15 million to J$30 million':'Your biggest loan is between J$15 million and J$30 million.','Over J$30 million':'Your biggest loan is over J$30 million.'};
    const loan=loans[String(answers.answer6)];
    points.push(`You want to make sure the people who count on you are looked after if something happens to you. ${support} ${loan}`);
    if(answers.answer7==="Yes, but I don't know how much")points.push("Your life insurance through work is a good start. It usually ends when you leave the job, and it isn't sized to your family's needs. We'll look at it together.");
    if(["No, I don't have any through work","I'm self-employed or run a business"].includes(String(answers.answer7)))points.push("At the moment, your family would have no life insurance payout to fall back on. That's the first thing I'd fix.");
    if(screens.A6.questions[0].options.indexOf(String(answers.answer6))>=2)points.push('Mortgage protection pays the lender. Your family would still need money to live on.');
  }
  if(branch==='B') {
    const people:Record<string,string>={'Just me':'you','Me and my partner':'you and your partner','Me and my children':'you and your children','My whole household':'your whole household','My parents or an older relative':'your parents or an older relative'};
    const priorities:Record<string,string>={'Doctor visits, tests and prescriptions':'doctor visits, tests and prescriptions','Hospital stays and surgery':'hospital stays and surgery','Treatment overseas for serious illness':'treatment overseas for serious illness','All of the above':'doctor visits, hospital stays and treatment overseas'};
    const priority=priorities[String(answers.answer6)];
    points.push(`You want to make sure a big medical bill or a serious diagnosis doesn't set your family back. You're looking at insurance for ${people[String(answers.answer5)]}, and your top priority is ${priority}.`);
    if(['Only my NHF card','No health insurance'].includes(String(answers.answer7)))points.push('Right now, a hospital stay or surgery would come out of your own pocket.');
    if(['Less than 1 month','1 to 3 months'].includes(String(answers.answer7b)))points.push('If an illness stopped you from working, your savings would run low quickly. A critical illness lump sum would give you breathing room.');
  }
  if(branch==='C') {
    const retirementAge:Record<string,string>={'Before 55':'aiming to retire before 55','55 to 59':'aiming to retire between 55 and 59','60 to 64':'aiming to retire between 60 and 64','65 or later':'aiming to retire at 65 or later'};
    const lifestyle:Record<string,string>={'Covering the basics: bills, food and medication':'the basics: bills, food and medication','Living about the way I live now':'a retirement that lets you live about the way you live now','Travel, helping family and doing more':'travel, helping family and doing more','I want to retire early and keep working on my own terms':'retiring early and working on your own terms'};
    const target=retirementAge[String(answers.answer5)];
    const age=agePhrases[String(answers.age)],plans=lifestyle[String(answers.answer7)];
    points.push(target?`You want to build income for when you stop working. You're ${age}, ${target}, and you're planning for ${plans}.`:`You're ${age} and you haven't picked a retirement age yet. You're planning for ${plans}.`);
    if(["No, only NIS deductions from my pay","No, I'm not contributing to anything yet"].includes(String(answers.answer6)))points.push('NIS gives you a base, but on its own it is unlikely to cover the lifestyle you described. Starting now gives your money more years to grow.');
    if(answers.answer6==="Yes, through my employer's pension plan")points.push("You're already building something. We'll check whether your contributions are on track for your target age, and whether adding your own scheme could lower your tax.");
  }
  if(branch==='D') {
    points.push("You want the full picture: protection for your family, medical insurance and a plan for retirement. "+(incomeLine?incomeLine+' ':'')+"Here's what stood out from your answers.");
    if(['Less than 1 month','1 to 3 months'].includes(String(answers.answer5)))points.push(`If your income stopped, your household could only cover bills for ${monthPhrases[String(answers.answer5)]}.`);
    if(['Only my NHF card','No health insurance'].includes(String(answers.answer6)))points.push('Major medical costs would come out of pocket today.');
    if(['No, only NIS','No, nothing yet'].includes(String(answers.answer7)))points.push('Your retirement income would depend mainly on NIS.');
  }
  if(answers.smoking==='Yes')points.push("Because you smoke or vape, the same budget buys less life and critical illness insurance. I'll show you how that changes if you stop for 12 months.");
  if(answers.health==="I'm managing a condition like high blood pressure or diabetes")points.push("A health condition doesn't rule you out. Some plans ask for more medical details, and I'll guide you to insurers that fit your situation.");
  return points;
}
