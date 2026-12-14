'use client';
import {useRef,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {monthlyBudgets,budgetEmployment,medicalChoices,salaryChoices,readinessChoices,startChoices,budgetQuoteConsent} from '@/lib/budget-quote';
export default function BudgetQuoteForm(){
 const [smoking,setSmoking]=useState(''),[cover,setCover]=useState(''),[status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle');const requestId=useRef('');const busy=useRef(false);
 const select=(name:string,label:string,options:string[])=><label>{label}<select name={name} required defaultValue=""><option value="" disabled>Choose an option</option>{options.map(v=><option key={v}>{v}</option>)}</select></label>;
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy.current||status==='success')return;busy.current=true;setStatus('sending');try{if(!requestId.current)requestId.current=crypto.randomUUID();const data=Object.fromEntries(new FormData(e.currentTarget));const response=await fetch('/api/budget-quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,requestId:requestId.current,whatsappConsent:data.whatsappConsent==='on'}),signal:AbortSignal.timeout(25000)});const result=await response.json();setStatus(response.ok&&result.saved===true?'success':'error');}catch{setStatus('error');}finally{busy.current=false;}}
 return <section className="quote-request" aria-labelledby="budget-title"><h1 id="budget-title">See what your monthly budget could get you.</h1><p>Tell me a little about yourself so I can prepare suitable life insurance options. Requesting a quote does not commit you to purchasing a policy.</p><p>All fields are required. You must be 18 or older to request a quote using this form.</p>{status==='success'?<p role="status" className="quote-success">Your quote request has been received. I’ll contact you via WhatsApp about your enquiry.</p>:<form onSubmit={submit}><fieldset disabled={status==='sending'}><div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div><div className="quote-grid">
 {select('monthlyBudget','Which monthly budget would you like me to work with?',monthlyBudgets)}
 <label>Full name<input name="name" required autoComplete="name" maxLength={100}/></label>
 <label>Date of birth<input name="dateOfBirth" type="date" required min="1926-01-01" max={new Date(new Date().setFullYear(new Date().getFullYear()-18)).toISOString().slice(0,10)}/></label>
 {select('gender','Gender',['Female','Male','Prefer to discuss'])}
 <label>WhatsApp number<input name="phone" type="tel" required autoComplete="tel" maxLength={40} placeholder="Include your country/area code"/></label>
 <label>Email address<input name="email" type="email" required autoComplete="email" maxLength={254}/></label>
 <label>Occupation<input name="occupation" required maxLength={100} autoComplete="organization-title"/></label>
 <label>Do you smoke or use tobacco or nicotine products?<select name="smokingStatus" required value={smoking} onChange={e=>setSmoking(e.target.value)}><option value="" disabled>Choose an option</option>{['Yes','No','Previously'].map(v=><option key={v}>{v}</option>)}</select></label>
 {smoking==='Previously'&&<label>When did you stop?<input name="stoppedSmoking" required maxLength={100}/></label>}
 {select('medicalWillingness','If the insurer requires a medical examination or tests, would you be willing to complete them?',medicalChoices)}
 <label>Do you have a particular amount of life insurance in mind?<select name="coverChoice" required value={cover} onChange={e=>setCover(e.target.value)}><option value="" disabled>Choose an option</option>{['Yes','I’d like help working that out'].map(v=><option key={v}>{v}</option>)}</select></label>
 {cover==='Yes'&&<label>Amount of life insurance (J$)<input name="desiredCover" type="number" required min="1" step="0.01"/></label>}
 {select('employment','Which best describes your employment?',budgetEmployment)}
 {select('salaryDeduction','If you are employed, is salary deduction available through your employer?',salaryChoices)}
 {select('premiumReadiness','If a suitable plan fits your budget, are you prepared to begin paying the premium?',readinessChoices)}
 {select('startWhen','When would you like to start?',startChoices)}
 </div><p>The insurer’s definitions determine how tobacco, nicotine and previous use affect the quotation. This is an enquiry, not an insurance application.</p><label className="quote-check"><input name="whatsappConsent" type="checkbox" required/><span>{budgetQuoteConsent} <Link href="/privacy">Privacy Notice</Link></span></label><p>All submissions will receive a response by phone or WhatsApp within 48 hours.</p>{status==='error'&&<p role="alert">Your request could not be confirmed. Your answers are still here. Please check them and try again.</p>}<button type="submit" className="button-primary">{status==='sending'?'Sending…':'Request my quote'}</button></fieldset></form>}</section>;
}
