"use client";
import Image from "next/image";
import GuardIncomeProtector from "./GuardIncomeProtector";
import TermLandingDetails from "./TermLandingDetails";
import HealthLandingDetails, { HealthMembershipOptions, HealthBenefitsTable, HealthAdditionalOptions } from "./HealthLandingDetails";
import CriticalLandingDetails, { CriticalFamilyRow, criticalAgeTag } from "./CriticalLandingDetails";
import RemainingLandingDetails, { FamilyAccidentBenefits, remainingAgeTag } from "./RemainingLandingDetails";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { landingOptions, landingCardOption, SHOW_GUARDIAN_INDIVIDUAL_HEALTH, type InsuranceLanding as Page } from "@/lib/insurance-landings";
import { brochureConsent } from "@/lib/brochure-request";

type Photo = {src:string;alt:string};
function track(event: string, pageId: string, requestId?: string) {
  const tag=(window as Window & {gtag?: (...args:unknown[])=>void}).gtag;
  try { tag?.("event",event,{page_id:pageId,...(requestId ? {transaction_id:requestId} : {})}); } catch { /* Analytics must never block an enquiry. */ }
}
export default function InsuranceLanding({page, photo, headshot}: {page:Page;photo:Photo;headshot?:string}) {
  const [product,setProduct]=useState("");
  const [state,setState]=useState<"idle"|"sending"|"success"|"error">("idle");
  const [firstName,setFirstName]=useState("");
  const requestId=useRef("");
  const formRef=useRef<HTMLFormElement>(null);
  const options=landingOptions(page);
  const cards=page.cards.filter(card=>SHOW_GUARDIAN_INDIVIDUAL_HEALTH || !card.hidden);
  const book=`/book?age=${page.age}&type=${page.type}`;
  const wa=(message=page.message)=>`https://wa.me/18762109898?text=${encodeURIComponent(message)}`;
  function choose(index:number) {
    const card=cards[index];
    const matching=landingCardOption(page,card,index);
    setProduct(matching);
    document.getElementById("brochure")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus({preventScroll:true});
  }
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); if(state==="sending" || state==="success")return;
    const values=Object.fromEntries(new FormData(event.currentTarget));
    if(!requestId.current)requestId.current=crypto.randomUUID();
    setState("sending");
    try {
      const response=await fetch("/api/lead",{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(25000),body:JSON.stringify({...values,source:"landing-brochure-request",requestId:requestId.current,contactConsent:values.contactConsent==="on",emailConsent:values.emailConsent==="on",whatsappConsent:values.whatsappConsent==="on",type:page.type,age:page.age,pageId:page.id,utmSource:new URLSearchParams(location.search).get("utm_source")||""})});
      const result=await response.json();
      if(!response.ok || result.saved!==true)throw Error("Not saved");
      setFirstName(String(values.name).trim().split(/\s+/)[0]);setState("success");track("brochure_request",page.id,requestId.current);
    } catch {setState("error");}
  }
  const whatsapp=(label="WhatsApp Joanson",primary=true)=><a className={`landing-button ${primary?"landing-primary":"landing-outline"}`} href={wa()} target="_blank" rel="noopener noreferrer" onClick={()=>track("whatsapp_click",page.id)}>{label === "WhatsApp Joanson" ? <span>Whatsapp him <u>now</u></span> : label}</a>;
  return <article className="insurance-landing" data-senior={page.age==="66-or-older"} data-page-id={page.id}>
    <section className="landing-hero">
      <div className="landing-hero-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 100vw, 58vw" priority className="landing-hero-photo" /></div>
      <div className="landing-wrap landing-hero-copy">
        <p className="landing-label">{page.title}</p><h1>{page.headline}</h1><p>{page.subheadline}</p>
        <div className="landing-actions">{page.type==="help-choosing-insurance" ? <><Link className="landing-button landing-primary" href={book}>Start a conversation</Link>{whatsapp("WhatsApp Joanson",false)}</> : <>{whatsapp(page.primaryCTA)}</>}</div>
      </div>
    </section>
    <section className="landing-problem"><div className="landing-reading"><h2>{page.type==="health-insurance"?"Health Insurance":"The problem and the coverage gap"}</h2>{page.problem.map(p=><p key={p}>{p}</p>)}{page.type==="health-insurance"&&<HealthMembershipOptions onWhatsApp={()=>track("whatsapp_click",page.id)}/>}</div></section>
    <section className="landing-solutions landing-wrap"><p>Applications are subject to the insurer’s approval and eligibility rules. Benefits are payable only when the policy’s claim conditions are met.</p><h2>{page.type==="health-insurance"?"Compare plan options":"Carrier and product options"}</h2>
      {page.type==="health-insurance"&&page.id!=="3.5"&&<HealthLandingDetails pageId={page.id}/>}
      <div className={`landing-grid ${cards.length===4||cards.length===2?"landing-grid-two":""}`}>
        {cards.map((card,index)=><article className="landing-card" key={card.heading}>
          {card.carrier&&<p className="landing-label">{card.carrier}</p>}{page.id==="6.7"&&<p className="landing-card-note">{index<3?"Pension":"Savings"}</p>}{page.id==="8.7"&&<p className="landing-card-note">{index<3?"Employee benefits":index===3?"Lenders":"Pensions"}</p>}{page.id==="7.7"&&["Guaranteed Investor","Sagi-Gold Accumulator","Guardian Investor"].includes(card.product)&&<p className="landing-card-note">{card.product==="Guaranteed Investor"?"Steady":"Growth"}</p>}
          {(criticalAgeTag(page.id,card.text)||remainingAgeTag(page.id,card.text))&&<p className="landing-age-tag">{criticalAgeTag(page.id,card.text)||remainingAgeTag(page.id,card.text)}</p>}
          {page.id==="8.4"&&card.product==="Term for Life"&&<p className="landing-card-note">Key-person cover</p>}
          {page.id==="1.2"&&card.product==="Total Woman"&&<p className="landing-card-note">For mothers</p>}
          {page.id==="1.2"&&card.product==="Guardian Achiever"&&<p className="landing-card-note">For your child</p>}
          {page.id==="1.4"&&card.product==="Term for Life"&&<p className="landing-card-note">Built for estates</p>}
          {card.risk&&<h3>{card.risk}</h3>}<h3>{card.product}</h3>
          <div className="landing-benefits">{card.text.split(/(?<=[.!?])\s+(?=[A-Z])/).map((line,i)=><p key={i} className={page.id==="4.4"&&card.product==="Cancer Plus"&&line.includes("Free screening")?"health-screening-benefit":undefined}>{line}</p>)}</div>
          {page.id==="4.2"&&card.product==="JN Life Family AIDE"&&<CriticalFamilyRow/>}
          {page.id==="5.2"&&card.product==="Family Protector"&&<FamilyAccidentBenefits/>}
          {card.why&&<p><strong>Why it fits:</strong> {card.why}</p>}
          {card.premiumCTA&&<a href={wa(`Hi Joanson, I would like to ask about premiums for ${card.heading}.`)} onClick={()=>track("whatsapp_click",page.id)} target="_blank" rel="noopener noreferrer">Message about premiums</a>}
          <button className="landing-text-link" type="button" onClick={()=>choose(index)}>Get this brochure</button>
          <Link className="landing-options-link" href="/book">Talk about my options</Link>
        </article>)}
      </div>
      {page.id==="1.5"&&<div className="landing-table"><h3>Maximum cover by age</h3><table><thead><tr><th>Plan and age</th><th>Maximum cover</th></tr></thead><tbody><tr><td>Purple Shield, 51 to 60</td><td>J$4M</td></tr><tr><td>Purple Shield, 61 to 65</td><td>J$2M</td></tr><tr><td>Instant Coverage Plan, from 65</td><td>J$2M</td></tr></tbody></table></div>}
      {page.type==="term-insurance"&&<TermLandingDetails pageId={page.id} onWhatsApp={()=>track("whatsapp_click",page.id)}/>}
      {page.id==="3.5"&&<HealthLandingDetails pageId={page.id}/>}
      {page.type==="health-insurance"&&<HealthBenefitsTable/>}
      {page.type==="health-insurance"&&<HealthAdditionalOptions onWhatsApp={()=>track("whatsapp_click",page.id)}/>}
      {page.type==="critical-illness-insurance"&&<CriticalLandingDetails pageId={page.id}/>}
      {["health-insurance","critical-illness-insurance"].includes(page.type)&&<GuardIncomeProtector/>}
      <RemainingLandingDetails pageId={page.id}/>
      {["retirement-planning","investments"].includes(page.type)&&<p className="landing-guarantee-note">Applications are subject to the insurer’s acceptance and eligibility rules. Investment returns are not guaranteed. A guaranteed interest rate applies only for the stated period and may change at renewal. Investment fund values can rise or fall. Withdrawals and surrender may involve charges or tax; ask about the terms before deciding.</p>}
    </section>
    <section className="landing-why landing-wrap">{headshot&&page.id!=="9.7"&&<Image src={headshot} alt="Joanson Baptiste James, Financial Advisor" width={88} height={88}/>}<div><h2>Why plan this with Joanson</h2><p>{page.why}</p></div></section>
    <section className="landing-brochure" id="brochure"><div className="landing-wrap landing-form-grid"><div><p className="landing-label">Request Brochure</p><h2>{page.brochureHeadline}</h2><p>{page.brochureValue}</p></div>
      {state==="success"?<p className="landing-success" role="status">Thanks, {firstName}. Joanson will send your brochure personally and follow up with you.</p>:<form onSubmit={submit} ref={formRef}>
        <label>Name<input name="name" autoComplete="name" maxLength={100} required/></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
        <label className="landing-consent"><input type="checkbox" name="emailConsent"/><span>You may email me the brochure and follow up about this request.</span></label>
        <label>Phone Number<input name="phone" type="tel" autoComplete="tel" defaultValue="+1 876 " maxLength={30} required pattern="[+0-9 ()-]{7,30}"/></label>
        <label className="landing-consent"><input type="checkbox" name="whatsappConsent"/><span>You may contact me on WhatsApp at this number.</span></label>
        <label>Preferred Carrier/Product<select name="product" value={product} onChange={e=>setProduct(e.target.value)} required><option value="" disabled>Choose an option</option>{options.map(option=><option key={option}>{option}</option>)}</select></label>
        <input type="hidden" name="age" value={page.age}/><input type="hidden" name="type" value={page.type}/><input type="hidden" name="pageId" value={page.id}/>
        <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <label className="landing-consent"><input type="checkbox" name="contactConsent" required/><span>{brochureConsent} <Link href="/privacy">Privacy policy</Link></span></label>
        {state==="error"&&<p role="alert">Your request could not be saved. Your details are still here. Please try again.</p>}
        <button className="landing-button landing-primary" type="submit" disabled={state==="sending"}>{state==="sending"?"Sending…":page.brochureButton}</button>
      </form>}
    </div></section>
    <section className="landing-discuss" id="discuss"><div className="landing-wrap"><h2>{page.discussHeadline}</h2><p>{page.discussBody}</p><div className="landing-actions landing-discuss-actions">{whatsapp("WhatsApp Joanson",page.type!=="help-choosing-insurance")}<a className="landing-button landing-outline landing-call" href="tel:+18763195639">Call 876-319-5639</a><Link href={book} className={`landing-button landing-book ${page.type==="help-choosing-insurance"?"landing-primary":"landing-outline"}`}>Start a conversation</Link></div><p>{page.reassurance}</p></div></section>
    <div className="landing-mobile-actions">{whatsapp()}<a className="landing-button" href="#brochure">Get the brochure</a></div>
  </article>;
}
