"use client";
import {useRef,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {quoteInterests,quoteEmployment,quoteMarital,quoteSmoking,quoteGenders,quoteCountries,quoteIncome,quoteConsent} from '@/lib/quote-request';
import {submitBrochure as submitLeadRequest} from '@/lib/brochure-submission';

export default function QuoteRequestForm({standalone=false}:{standalone?:boolean}){
  const Heading=standalone?"h1":"h2";
  const [employment,setEmployment]=useState(''),[country,setCountry]=useState('Jamaica'),[group,setGroup]=useState(false),[more,setMore]=useState(false),[emailPermission,setEmailPermission]=useState(false);
  const [status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle'),[error,setError]=useState('');
  const requestId=useRef(''),busy=useRef(false);
  const employed=employment.startsWith('Employed '),working=employed||employment==='Self-employed';
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(busy.current||status==='success')return;
    busy.current=true;setStatus('sending');
    try{
      const data=Object.fromEntries(new FormData(event.currentTarget));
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
          {select('title','Title',['Mr.','Ms.','Mrs.','Dr.','Other'],true)}
          <label>Full name<input name="name" required autoComplete="name" maxLength={100}/></label>
          <label>Date of birth<input name="dateOfBirth" type="date" required min="1900-01-01" max={new Date().toISOString().slice(0,10)} autoComplete="bday"/></label>
          {select('gender','Sex for quotation purposes',quoteGenders)}
          <label>Country of residence<select name="country" required value={country} onChange={e=>setCountry(e.target.value)}>{quoteCountries.map(v=><option key={v}>{v}</option>)}</select></label>
          {country==='Other'&&<label>Country name<input name="countryOther" required maxLength={100}/></label>}
          {select('maritalStatus','Marital status',quoteMarital)}
          {select('smokingStatus','Smoking status',quoteSmoking)}
          <label>Employment type<select name="employment" required value={employment} onChange={e=>setEmployment(e.target.value)}><option value="" disabled>Choose an option</option>{quoteEmployment.map(v=><option key={v}>{v}</option>)}</select></label>
          {employed&&select('employmentBasis','Employment basis',['Permanent','Temporary/Contract'])}
          <label>{working?'Occupation':'Occupation (optional)'}<input name="occupation" required={working} maxLength={100} autoComplete="organization-title"/></label>
          {working&&<label>Name of company (optional)<input name="company" maxLength={100} autoComplete="organization"/></label>}
          {select('income','Monthly income range',quoteIncome,true)}
          <label>Phone number<input name="phone" type="tel" required autoComplete="tel" maxLength={40} placeholder="Include your country/area code"/></label>
          <label>Email address{emailPermission?'':' (optional)'}<input name="email" type="email" required={emailPermission} autoComplete="email" maxLength={254}/></label>
          <label>Best time to contact you<input name="bestTime" required maxLength={250} placeholder="Days, times and your time zone"/></label>
        </div>
        <label className="quote-check"><input name="securityGuard" type="checkbox"/><span>I work as a security guard. (optional)</span></label>
        <label className="quote-check"><input type="checkbox" checked={group} onChange={e=>{setGroup(e.target.checked);if(!e.target.checked)setMore(false);}}/><span>I would like group rates. (optional)</span></label>
        {group&&<label className="quote-check quote-dependent"><input type="checkbox" checked={more} onChange={e=>setMore(e.target.checked)}/><span>The group has more than 10 people. (optional)</span></label>}
        <label className="quote-check"><input name="whatsappConsent" type="checkbox"/><span>You may contact me on WhatsApp at this number. (optional)</span></label>
        <label className="quote-check"><input type="checkbox" checked={emailPermission} onChange={e=>setEmailPermission(e.target.checked)}/><span>You may contact me by email about this request. (optional; provide an email address if selected)</span></label>
        <label>Comments (optional)<textarea name="comments" rows={3} maxLength={1000}/></label>
        <p>Please leave out medical reports, policy numbers and other people’s personal information. I’m not available from sunset Friday to sunset Saturday.</p>
        <label className="quote-check"><input name="contactConsent" type="checkbox" required/><span>{quoteConsent} <Link href="/privacy">Privacy policy</Link></span></label>
        {status==='error'&&<p role="alert">{error}</p>}
        <button type="submit" className="button-primary">{status==='sending'?'Sending…':'Request my quote'}</button>
      </fieldset>
    </form>}
  </section>;
}
