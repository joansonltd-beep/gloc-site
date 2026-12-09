"use client";

import { plainInsuranceText } from "@/lib/plain-insurance-text";

import { finderDestination } from "@/lib/insurance-landings";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ageRanges, coverageGoals } from "@/lib/insurance-enquiry";

const featured = [
  { label: "Financial guidance", photo: "family-garden", kind: "guidance" },
  { label: "Insurance finder", photo: "pexels-8236397" },
  { label: "Critical illness insurance", heading: "The health what-ifs.", photo: "clinic-conversation", copySide: "right", href: "/protect/critical-illness", action: "Let’s talk about the what-ifs", description: "It’s easy to put off the “what-ifs” of health. It’s about time you thought about yours. Let’s work out what a serious illness could mean for your bills and time away from work." },
  { label: "Life insurance", heading: "Life goes on. So do the bills.", photo: "family-dinner", href: "/protect/life-insurance", action: "Think through my responsibilities", description: "You’ve heard it before. But what happens to your responsibilities when you’re gone? Let’s work out what you’d want in place for the people who count on you." },
  { label: "Health Insurance", heading: "When the doctor hands you the bill.", photo: "health-checkup", href: "/protect/health", action: "Understand what I’d pay", description: "A health card isn’t the whole answer. What does it pay, what do you pay, and who in your family is included? Let’s make that clear." },
  { label: "Plan for retirement", heading: "Life after the payslip.", photo: "retirement-bench", href: "/grow", action: "Work out my retirement options", description: "Work won’t always be the plan. The bills still need one. Let’s look at the life you want after work and what it would take to fund it." },
  { label: "Group insurance", heading: "Your people show up for you.", photo: "team-at-work", href: "/business", action: "Let’s talk about my team", description: "What are you putting in place for them? Let’s talk about health and life benefits that make sense for your team and your business." },
];

export default function Hero({ headline, description }: { headline: string; description: string }) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const slide = featured[active];
  const guidance = slide.kind === "guidance";
  const finder = !guidance && !slide.href;

  function select(index: number) {
    setActive((index + featured.length) % featured.length);
  }

  return (
    <section className="home-hero" data-copy-side={slide.copySide} data-slide-kind={guidance ? "guidance" : finder ? "finder" : "product"}
      aria-label="Financial guidance and insurance services" aria-roledescription="carousel">
      <div className="hero-photo" aria-hidden="true">
        {featured.map((item, index) => (
          <Image key={item.photo} src={`/images/stock/${item.photo}.webp`} data-photo={item.photo}
            alt="" fill preload={index === 0} sizes="100vw"
            className={index === active ? "hero-image is-active" : "hero-image"} />
        ))}
      </div>
      <div className="hero-frame">
        <div className="hero-copy" aria-live="polite">
          <h1 className="sr-only">{headline}</h1>
          {guidance ? (
            <>
              <p className="hero-guidance-eyebrow">Financial guidance · Jamaica</p>
              <h2>Let’s work out what your money needs to do.</h2>
              <p className="hero-description">A practical conversation about the bills you pay and the plans you want to make. We can look at what comes in, what goes out and what deserves attention first.</p>
              <form className="hero-finder hero-guidance-finder" aria-label="Choose your starting point" onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);const destination=String(data.get("startingPoint")||"");if(destination)router.push(destination);}}>
                <label>What are you working through?
                  <select name="startingPoint" required defaultValue="">
                    <option value="" disabled>Choose a starting point</option>
                    <option value="/blog?topic=couples">Money with my partner</option>
                    <option value="/blog?topic=parents">Preparing for a baby</option>
                    <option value="/blog?topic=salary">Making my salary work</option>
                    <option value="/grow/pension-annuities">Planning for retirement</option>
                    <option value="/protect">Understanding insurance</option>
                    <option value="/business">Benefits for my team</option>
                  </select>
                </label>
                <button className="hero-slide-link" type="submit">Let’s go <span aria-hidden>→</span></button>
              </form>
              <p className="hero-guidance-note">The conversation costs you nothing. You decide what to do.</p>
            </>
          ) : finder ? (
            <>
              <h2>Let’s get you started.</h2>
              <form action="/insurance-enquiry" onSubmit={event => { event.preventDefault(); const data=new FormData(event.currentTarget); const destination=finderDestination(String(data.get("age")),String(data.get("goal"))); router.push(`${destination}${destination.includes('?')?'&':'?'}intro=1`); }} className="hero-finder" aria-label="Let’s get you started.">
                <label>I am
                  <select name="age" defaultValue="" required>
                    <option value="" disabled>Select an age range</option>
                    {ageRanges.map(age => <option key={age}>{age}</option>)}
                  </select>
                </label>
                <label>Looking for
                  <select name="goal" defaultValue="" required>
                    <option value="" disabled>Choose a type of insurance</option>
                    {coverageGoals.map(goal => <option key={goal} value={goal}>{plainInsuranceText(goal)}</option>)}
                  </select>
                </label>
                <button type="submit" className="hero-slide-link">Let&apos;s go <span aria-hidden>→</span></button>
              </form>
            </>
          ) : (
            <>
              <h2>{slide.heading ?? slide.label}</h2>
              <p className="hero-description">{slide.description ?? description}</p>
              <Link href={slide.href ?? "/protect"} className="hero-slide-link">{slide.action} <span aria-hidden>→</span></Link>
            </>
          )}
        </div>
      </div>
      <div className="hero-controls" aria-label="Slideshow controls">
        <div className="hero-steps">
          {featured.map((item, index) => (
            <button key={item.label} type="button" className="hero-step"
              aria-label={`Show ${item.label}`} aria-current={active === index ? "true" : undefined}
              onClick={() => select(index)}>
              <span className="hero-step-track" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
