"use client";

import Link from 'next/link';
import {useCallback,useEffect,useRef,useState} from 'react';
import {useWhatsAppLink} from './SiteSettingsProvider';
import {branchFor,checkupContent as copy,checkupPrices,checkupSourcePage,checkupSummary,clearBranchAnswers,consentVersion,normalizeCheckupPhone,saveError,screenFor,shortGoals,toggleCheckupChoice,type QuizAnswers,type TierIndex} from '@/lib/checkup';
import styles from './CheckupQuiz.module.css';

const money=(value:number)=>'J$'+value.toLocaleString('en-JM');
export default function CheckupQuiz() {
  const [step,setStep]=useState(1),[answers,setAnswers]=useState<QuizAnswers>({});
  const [monthlyBudget,setMonthlyBudget]=useState('');
  const [contact,setContact]=useState({firstName:'',whatsapp:'',email:'',contactConsent:false,marketingConsent:false,website:''});
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [status,setStatus]=useState<'idle'|'sending'|'saved'>('idle');
  const [tier,setTier]=useState<TierIndex>(1),[phase,setPhase]=useState(0);
  const [savedReference,setSavedReference]=useState('');
  const [savingTier,setSavingTier]=useState(false),[saveFailed,setSaveFailed]=useState(false);
  const requestId=useRef(''),sourcePage=useRef(''),heading=useRef<HTMLHeadingElement>(null),inFlight=useRef(false);
  const whatsappLink=useWhatsAppLink();
  const branch=branchFor(answers.goal)||'A';
  const screen=screenFor(step,branch);
  const typed=answers.budgetChoice===copy.screens.budgetChoice.questions[0].options[4];
  const prices=checkupPrices(String(answers.budgetChoice||''),typed?Number(monthlyBudget):undefined);
  const moveTo=useCallback((next:number)=>{setPhase(0);setErrors({});setStep(next);},[]);

  useEffect(()=>{heading.current?.focus();},[step,status]);
  useEffect(()=>{
    if(step!==11)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers=[700,1700,2700].map((delay,index)=>setTimeout(()=>setPhase(index+1),reduced?0:delay));
    timers.push(setTimeout(()=>moveTo(12),reduced?0:4000));
    return ()=>timers.forEach(clearTimeout);
  },[step,moveTo]);

  function pick(key:string,value:string) {
    let next:QuizAnswers={...answers,[key]:value};
    if(key==='goal'&&value!==answers.goal)next={...clearBranchAnswers(answers),goal:value};
    if(screen?.multi)next={...answers,[key]:toggleCheckupChoice((answers[key]||[]) as string[],value,key)};
    setAnswers(next);
    if(!screen?.multi&&!(step===10&&value===copy.screens.budgetChoice.questions[0].options[4])&&screen?.questions.every(question=>Boolean(next[question.key])))moveTo(step+1);
  }
  function nextMulti() {
    if(!screen?.questions.every(question=>Array.isArray(answers[question.key])&&(answers[question.key] as string[]).length))return;
    moveTo(step+1);
  }
  function nextBudget() {
    if(!/^\d+$/.test(monthlyBudget)||Number(monthlyBudget)<2000||Number(monthlyBudget)>1000000){setErrors({monthlyBudget:'Enter a whole-dollar amount from J$2,000 to J$1,000,000.'});return;}
    moveTo(11);
  }
  function contactErrors() {
    const next:Record<string,string>={};
    if(!contact.firstName.trim()||contact.firstName.trim().length>100||/[<>\x00-\x1f]/.test(contact.firstName))next.firstName='Please add your first name.';
    if(!normalizeCheckupPhone(contact.whatsapp))next.whatsapp='Please check your number. It should look like 876 555 1234.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())||contact.email.length>254)next.email="That email doesn't look right. Mind checking it?";
    if(!contact.contactConsent)next.contactConsent='Please tick the first box so I can send your results.';
    return next;
  }
  async function persist(selected:TierIndex) {
    requestId.current ||= crypto.randomUUID();
    sourcePage.current ||= checkupSourcePage(window.location.href);
    const response=await fetch('/api/checkup',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
      body:JSON.stringify({...answers,...contact,branch,monthlyBudget:typed?monthlyBudget:'',requestId:requestId.current,
        selectedTier:copy.tiers[branch][selected].name,consentText:copy.contactConsent,consentVersion,submittedAt:new Date().toISOString(),sourcePage:sourcePage.current}),signal:AbortSignal.timeout(25000)});
    const result=await response.json();
    if(!response.ok||result.ok!==true||result.saved!==true||result.requestId!==requestId.current)throw Error('Save failed');
    setSavedReference(requestId.current.slice(0,8).toUpperCase());
  }
  async function submit(event:React.FormEvent) {
    event.preventDefault();
    if(inFlight.current)return;
    const invalid=contactErrors();setErrors(invalid);
    if(Object.keys(invalid).length){document.getElementById('checkup-'+Object.keys(invalid)[0])?.focus();return;}
    inFlight.current=true;setStatus('sending');setSaveFailed(false);
    try {await persist(tier);setStatus('saved');}
    catch {setStatus('idle');setSaveFailed(true);}
    finally {inFlight.current=false;}
  }
  async function selectTier(selected:TierIndex) {
    if(inFlight.current||tier===selected)return;
    inFlight.current=true;setSavingTier(true);setSaveFailed(false);
    try {await persist(selected);setTier(selected);}
    catch {setSaveFailed(true);}
    finally {inFlight.current=false;setSavingTier(false);}
  }
  function updateContact(key:'firstName'|'whatsapp'|'email'|'website',value:string) {setContact(previous=>({...previous,[key]:value}));}

  return <div className={styles.quiz}>
    <h1>Coverage &amp; Wealth Review</h1>
    {status==='saved'&&prices ? <section aria-label="Your blueprint" className={styles.results}>
      <h2 ref={heading} tabIndex={-1}>{contact.firstName.trim()}, here&apos;s your Coverage &amp; Wealth Blueprint</h2>
      <p>Based on what you told me, here&apos;s where you stand and three ways to move forward.</p>
      <div className={styles.summary}>{checkupSummary(branch,answers).map(paragraph=><p key={paragraph}>{paragraph}</p>)}<p className={styles.disclaimer}>{copy.disclaimer}</p></div>
      <div className={styles.tiers} role="group" aria-label="Choose a starting point">
        {copy.tiers[branch].map((option,index)=><section key={option.name} className={styles.tier} data-selected={tier===index}>
          <button type="button" aria-pressed={tier===index} disabled={savingTier} onClick={()=>selectTier(index as TierIndex)}><span>{option.label}</span><span className={styles.tierName}>{option.name}</span>{index===1&&<span className={styles.suggested}>Suggested starting point for you</span>}</button>
          <p>{option.description}</p><p>{option.copy}</p>
          {branch==='B'&&index===0&&answers.budgetChoice===copy.screens.budgetChoice.questions[0].options[0]&&answers.answer5!=='Just me'&&<p>{option.extra}</p>}
          <p className={styles.price}>{money(prices[index].monthly)} a month <span>about {money(prices[index].daily)} a day</span></p><p className={styles.disclaimer}>{copy.disclaimer}</p>
        </section>)}
      </div>
      <p role="status" aria-live="polite">{savingTier?'Saving your selection...':''}</p>
      {saveFailed&&<p role="alert">{saveError}</p>}
      <section className={styles.cta}><h2>Let&apos;s go through it together</h2><p>I&apos;ll go through your blueprint with you, answer your questions and confirm real prices from the insurers. You&apos;re not obliged to buy anything.</p>
        <a className="button-primary" aria-disabled={savingTier} onClick={event=>{if(savingTier)event.preventDefault();}} href={whatsappLink(`Hi Joanson, I'm ${contact.firstName.trim()}. I just finished the Coverage & Wealth Review. I'm focused on ${shortGoals[branch]}, and the ${copy.tiers[branch][tier].name} at about ${money(prices[tier].monthly)} a month looks like a good fit. When can we go through it? Ref ${savedReference}`)}>Lock In My Free 15-Min Coverage Review</a>
      </section>
    </section> : <section className={styles.screen} aria-label="Review questions">
      <div className={styles.progress}><span>Step {step} of 12</span>{step>1&&<button type="button" disabled={status==='sending'} onClick={()=>moveTo(step===12?10:step-1)}>Back</button>}</div>
      {step===11 ? <><h2 ref={heading} tabIndex={-1}>Calculating your custom protection &amp; pension gap...</h2><ul className={styles.checklist}>{['Reviewing who depends on you','Matching your answers to plan types','Fitting options to your budget'].map((line,index)=><li key={line}><span aria-label={phase>index?'Complete':'Pending'}>{phase>index?'✓':'○'}</span>{line}</li>)}</ul><p className={styles.insight}>{copy.insights[branch]}</p></> : step===12 ? <>
        <h2 ref={heading} tabIndex={-1}>Your blueprint is ready. Where should I send it?</h2><p>You&apos;ll see your results on the next screen.</p>
        <form onSubmit={submit} noValidate className={styles.contact}>
          <div hidden aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={contact.website} onChange={event=>updateContact('website',event.target.value)}/></label></div>
          {([['firstName','First name','text','given-name'],['whatsapp','WhatsApp number','tel','tel'],['email','Email address','email','email']] as const).map(([key,label,type,autoComplete])=><label key={key} htmlFor={'checkup-'+key}>{label}<input id={'checkup-'+key} type={type} autoComplete={autoComplete} aria-label={label} required maxLength={key==='email'?254:key==='whatsapp'?40:100} disabled={status==='sending'} value={contact[key]} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key]?'error-'+key:undefined} onChange={event=>updateContact(key,event.target.value)}/>{errors[key]&&<span id={'error-'+key} className={styles.error}>{errors[key]}</span>}</label>)}
          <label className={styles.consent}><input id="checkup-contactConsent" type="checkbox" required checked={contact.contactConsent} disabled={status==='sending'} aria-invalid={Boolean(errors.contactConsent)} aria-describedby={errors.contactConsent?'error-contactConsent':undefined} onChange={event=>setContact(previous=>({...previous,contactConsent:event.target.checked}))}/><span>{copy.contactConsent}</span></label>
          {errors.contactConsent&&<p id="error-contactConsent" className={styles.error}>{errors.contactConsent}</p>}
          <label className={styles.consent}><input type="checkbox" checked={contact.marketingConsent} disabled={status==='sending'} onChange={event=>setContact(previous=>({...previous,marketingConsent:event.target.checked}))}/><span>{copy.marketingConsent}</span></label>
          <p className={styles.privacy}>{copy.privacy} <Link href="/privacy">Read my Privacy Notice</Link></p>
          {saveFailed&&<p role="alert" className={styles.error}>{saveError}</p>}
          <button className="button-primary" disabled={status==='sending'} type="submit">{status==='sending'?'Saving...':'Show My Blueprint'}</button>
        </form>
      </> : screen ? <>
        <h2 ref={heading} tabIndex={-1}>{screen.questions[0].heading}</h2>{screen.subtext&&<p>{screen.subtext}</p>}
        {screen.questions.map((question,index)=><div key={question.key} className={styles.question} role="group" aria-label={question.heading}>
          {index>0&&<h3>{question.heading}</h3>}
          {question.options.map(option=><button className={styles.answer} type="button" key={option} aria-pressed={screen.multi?(answers[question.key] as string[]||[]).includes(option):answers[question.key]===option} onClick={()=>pick(question.key,option)}>{question.key==='goal'?option.replace(/\s*\([^)]*\)$/,''):option}</button>)}
        </div>)}
        {screen.helper&&<p className={styles.helper}>{screen.helper}</p>}
        {screen.multi&&<button type="button" className="button-primary" disabled={!screen.questions.every(question=>Array.isArray(answers[question.key])&&(answers[question.key] as string[]).length)} onClick={nextMulti}>Next</button>}
        {step===10&&typed&&<div className={styles.custom}><label htmlFor="checkup-budget">Monthly amount in J$</label><input id="checkup-budget" inputMode="numeric" type="number" min={2000} max={1000000} step={1} value={monthlyBudget} aria-describedby={errors.monthlyBudget?'checkup-budget-error':undefined} onChange={event=>setMonthlyBudget(event.target.value)}/>{errors.monthlyBudget&&<p id="checkup-budget-error" role="alert" className={styles.error}>{errors.monthlyBudget}</p>}<button type="button" className="button-primary" onClick={nextBudget}>Next</button></div>}
      </> : null}
      <p className={styles.trust}>Your answers stay private. I never sell your information.</p>
    </section>}
    <footer className={styles.important}><h2>Important information</h2>{copy.footer.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</footer>
  </div>;
}
