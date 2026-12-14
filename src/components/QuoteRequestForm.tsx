"use client";
import {useRef,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {quoteInterests,quoteEmployment,quotePayerEmployment,quoteMarital,quoteSmoking,quoteGenders,quoteCountries,quotePayout,quoteConsent,quoteAge,quoteNeedsPayer} from '@/lib/quote-request';

const months=['January','February','March','April','May','June','July','August','September','October','November','December'];

function DateOfBirthField({name,legend,who,onChange}:{name:string;legend:string;who:string;onChange:(value:string)=>void}){
  const [day,setDay]=useState(''),[month,setMonth]=useState(''),[year,setYear]=useState('');
  const thisYear=new Date().getFullYear(),years=Array.from({length:thisYear-1919},(_,i)=>String(thisYear-i));
  const lastDay=(m:string,y:string)=>m?new Date(Number(y)||2000,Number(m),0).getDate():31;
  const value=day&&month&&year?`${year}-${month.padStart(2,'0')}-${day.padStart(2,'0')}`:'';
  function update(d:string,m:string,y:string){if(d&&Number(d)>lastDay(m,y))d='';setDay(d);setMonth(m);setYear(y);onChange(d&&m&&y?`${y}-${m.padStart(2,'0')}-${d.padStart(2,'0')}`:'');}
  return <fieldset className="quote-date">
    <legend>{legend}</legend>
    <div className="quote-date-parts">
      <select aria-label={who?`${who} day of birth`:'Day of birth'} required value={day} onChange={e=>update(e.target.value,month,year)}><option value="" disabled>Day</option>{Array.from({length:lastDay(month,year)},(_,i)=>String(i+1)).map(d=><option key={d} value={d}>{d}</option>)}</select>
      <select aria-label={who?`${who} month of birth`:'Month of birth'} required value={month} onChange={e=>update(day,e.target.value,year)}><option value="" disabled>Month</option>{months.map((m,i)=><option key={m} value={String(i+1)}>{m}</option>)}</select>
      <select aria-label={who?`${who} year of birth`:'Year of birth'} required value={year} onChange={e=>update(day,month,e.target.value)}><option value="" disabled>Year</option>{years.map(y=><option key={y}>{y}</option>)}</select>
    </div>
    <input type="hidden" name={name} value={value}/>
  </fieldset>;
}
import {submitBrochure as submitLeadRequest} from '@/lib/brochure-submission';

export default function QuoteRequestForm({standalone=false}:{standalone?:boolean}){
  const Heading=standalone?"h1":"h2";
  const [employment,setEmployment]=useState(''),[country,setCountry]=useState('Jamaica'),[group,setGroup]=useState(false),[more,setMore]=useState(false),[emailPermission,setEmailPermission]=useState(false);
  const [status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle'),[error,setError]=useState('');
  const requestId=useRef(''),busy=useRef(false);
  const [dateOfBirth,setDateOfBirth]=useState(''),[payerDateOfBirth,setPayerDateOfBirth]=useState(''),[payerCountry,setPayerCountry]=useState('Jamaica');
  const [monthlyBudget,setMonthlyBudget]=useState('');
  const needsPayer=quoteNeedsPayer(employment);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(busy.current||status==='success')return;
    busy.current=true;setStatus('sending');
    try{
      const data=Object.fromEntries(new FormData(event.currentTarget));
      if(quoteAge(dateOfBirth)===null){setError('Please choose a valid date of birth.');setStatus('error');return;}
      if(needsPayer&&(quoteAge(payerDateOfBirth)??0)<18){setError('The person paying must be 18 or older. Please check their date of birth.');setStatus('error');return;}
      if(!requestId.current)requestId.current=crypto.randomUUID();
      const result=await submitLeadRequest({...data,source:'website-quote-request',requestId:requestId.current,sourcePage:location.pathname,groupRates:group,moreThan10:group&&more,securityGuard:data.securityGuard==='on',emailConsent:emailPermission,whatsappConsent:data.whatsappConsent==='on',contactConsent:data.contactConsent==='on'});
      if(result.ok)setStatus('success');else{setError(result.message);setStatus('error');}
    }catch{setError('Your quote request could not be confirmed. Your answers are still here. Please try again.');setStatus('error');}finally{busy.current=false;}
  }
  const select=(name:string,label:string,options:string[],optional=false)=><label>{label}{optional?' (optional)':''}<select name={name} required={!optional} defaultValue=""><option value="" disabled={!optional}>Choose an option</option>{options.map(v=><option key={v}>{v}</option>)}</select></label>;
  return <section className="quote-request" id="request-quote" aria-labelledby="quote-request-title">
    <Heading id="quote-request-title">Request a free quote</Heading>
    <p>Tell me what you’re looking for so we can discuss the options that fit. This is a request for a quote, not an insurance application or a promise of acceptance.</p>
    <p>All fields are required unless marked optional.</p>
    {status==='success'?<p role="status" className="quote-success">Your quote request has been received. I’ll contact you using the details and permissions you provided.</p>:<form onSubmit={submit}>
      <fieldset disabled={status==='sending'}>
        <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className="quote-grid">
          {select('insuranceStatus','Where are you with insurance?',["I have insurance","I don't have insurance"])}
          {select('interest','What would you like help with?',quoteInterests)}
          <div className="quote-name-row">
            <label>Title<select name="title" defaultValue=""><option value="">None</option>{['Mr.','Ms.','Mrs.','Dr.'].map(v=><option key={v}>{v}</option>)}</select></label>
            <label>Full name<input name="name" required autoComplete="name" maxLength={100}/></label>
          </div>
          <DateOfBirthField name="dateOfBirth" legend="Date of birth" who="" onChange={setDateOfBirth}/>
          {select('gender','Sex or gender',quoteGenders)}
          <label>Country of residence<select name="country" required value={country} onChange={e=>setCountry(e.target.value)}>{quoteCountries.map(v=><option key={v}>{v}</option>)}</select></label>
          {country==='Other'&&<label>Country name<input name="countryOther" required maxLength={100}/></label>}
          {select('maritalStatus','Marital status',quoteMarital)}
          {select('smokingStatus','Smoking status',quoteSmoking)}
          <label>Employment type<select name="employment" required value={employment} onChange={e=>setEmployment(e.target.value)}><option value="" disabled>Choose an option</option>{quoteEmployment.map(v=><option key={v}>{v}</option>)}</select></label>
          <label>Occupation<input name="occupation" required maxLength={100} autoComplete="organization-title"/></label>
          {select('payout','Desired payout amount',quotePayout)}
          <label>Monthly budget (JMD)<select name="monthlyBudget" required value={monthlyBudget} onChange={e=>setMonthlyBudget(e.target.value)}><option value="" disabled>Choose your monthly budget</option><option value="10000">J$10,000</option><option value="7000">J$7,000</option><option value="5000">J$5,000</option><option value="Other">Other</option></select></label>
          {monthlyBudget==='Other'&&<label>Your monthly budget (JMD)<input name="monthlyBudgetOther" type="number" required min="1" max="100000000" step="0.01" inputMode="decimal" placeholder="Enter an amount"/></label>}
          <label>Phone number<input name="phone" type="tel" required autoComplete="tel" maxLength={40} placeholder="Include your country/area code"/></label>
          <label>Email address{emailPermission?'':' (optional)'}<input name="email" type="email" required={emailPermission} autoComplete="email" maxLength={254}/></label>
        </div>
        {needsPayer&&<fieldset className="quote-payer">
          <legend>Details of the person paying</legend>
          <p>Because the person to be insured is a student or not employed, tell us who will pay for the cover. The payer must be 18 or older.</p>
          <div className="quote-grid">
            <div className="quote-name-row">
              <label>Title<select name="payerTitle" defaultValue=""><option value="">None</option>{['Mr.','Ms.','Mrs.','Dr.'].map(v=><option key={v}>{v}</option>)}</select></label>
              <label>Name of payer<input name="payerName" required maxLength={100}/></label>
            </div>
            <DateOfBirthField name="payerDateOfBirth" legend="Payer’s date of birth" who="Payer’s" onChange={setPayerDateOfBirth}/>
            {select('payerGender','Sex or gender',quoteGenders)}
            <label>Country of residence<select name="payerCountry" required value={payerCountry} onChange={e=>setPayerCountry(e.target.value)}>{quoteCountries.map(v=><option key={v}>{v}</option>)}</select></label>
            {payerCountry==='Other'&&<label>Country name<input name="payerCountryOther" required maxLength={100}/></label>}
            {select('payerMaritalStatus','Marital status',quoteMarital)}
            {select('payerSmokingStatus','Smoking status',quoteSmoking)}
            {select('payerEmployment','Employment type',quotePayerEmployment)}
            <label>Occupation<input name="payerOccupation" required maxLength={100}/></label>
            <label>Phone number<input name="payerPhone" type="tel" required maxLength={40} placeholder="Include your country/area code"/></label>
            <label>Email address (optional)<input name="payerEmail" type="email" maxLength={254}/></label>
          </div>
        </fieldset>}
        <div className="quote-options">
        <label className="quote-check"><input name="securityGuard" type="checkbox"/><span>I work as a security guard. (optional)</span></label>
        <label className="quote-check"><input type="checkbox" checked={group} onChange={e=>{setGroup(e.target.checked);if(!e.target.checked)setMore(false);}}/><span>I would like group rates. (optional)</span></label>
        {group&&<label className="quote-check quote-dependent"><input type="checkbox" checked={more} onChange={e=>setMore(e.target.checked)}/><span>The group has more than 10 people. (optional)</span></label>}
        <label className="quote-check"><input name="whatsappConsent" type="checkbox" defaultChecked/><span>You may contact me on WhatsApp at this number. Untick this box if you do not want WhatsApp contact.</span></label>
        <label className="quote-check"><input type="checkbox" checked={emailPermission} onChange={e=>setEmailPermission(e.target.checked)}/><span>You may contact me by email about this request. (optional; provide an email address if selected)</span></label>
        </div>
        <fieldset className="quote-payer">
          <legend>Medical examination</legend>
          <p>I understand that some policies require a free medical examination.</p>
          <label>Would you be willing to take one?<select name="medicalExamWillingness" required defaultValue=""><option value="" disabled>Choose an option</option><option value="Willing">I am willing to take one</option><option value="Not willing">I am not willing to take one</option></select></label>
        </fieldset>
        <label>Comments (optional)<textarea name="comments" rows={3} maxLength={1000}/></label>
        <p>Please leave out medical reports, policy numbers and other people’s personal information. I’m not available from sunset Friday to sunset Saturday.</p>
        <label className="quote-check"><input name="contactConsent" type="checkbox" required/><span>{quoteConsent} <Link href="/privacy">Privacy policy</Link></span></label>
        {status==='error'&&<p role="alert">{error}</p>}
        <button type="submit" className="button-primary">{status==='sending'?'Sending…':'Request my quote'}</button>
      </fieldset>
    </form>}
  </section>;
}
