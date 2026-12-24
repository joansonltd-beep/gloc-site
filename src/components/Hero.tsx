"use client";

import { finderDestination } from "@/lib/insurance-landings";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ageRanges, coverageGoals } from "@/lib/insurance-enquiry";

const goalLabels: Record<(typeof coverageGoals)[number], string> = {
  "Life insurance": "Provide for my family when I’m gone",
  "Term insurance": "Help my family repay a mortgage or other loan when I’m gone",
  "Health insurance": "Get help with medical bills (a health card)",
  "Critical illness cover": "Prepare financially for a serious illness",
  "Personal accident": "Protect against the financial impact of an accident or injury",
  "Guards Income Protector": "Protect my income as a security officer",
  "Retirement planning": "Plan for life after work",
  "Investments": "Save and invest for the future",
  "Group coverage": "Arrange benefits for my team",
  "Help choosing coverage": "Work out where to start",
};

const featured = [
  { label: "Insurance finder", photo: "family-walking-dressed" },
  { label: "Financial guidance", photo: "family-garden", kind: "guidance" },
  { label: "Critical illness insurance", heading: "Nobody ever plans to get sick, let alone sick sick.", photo: "clinic-conversation", copySide: "right", href: "/protect/critical-illness", action: "Let’s talk about being prepared", description: "A serious illness can change more than your health. Let’s work out how you would manage your bills and time away from work, and where critical illness insurance could help." },
  { label: "Life insurance", heading: "Life goes on. So do the bills.", photo: "family-dinner", href: "/protect/life-insurance", action: "Think through my responsibilities", description: "You’ve heard it before. But what happens to your responsibilities when you’re gone? Let’s work out what you’d want in place for the people who count on you." },
  { label: "Health Insurance", heading: "Doctor fees ✓ Prescriptions ✓ Health card?", photo: "health-checkup", href: "/protect/health", action: "Understand what I’d pay", description: "Let’s look at how health insurance could help with doctor fees and prescriptions, what you would pay yourself, and who in your family can be included." },
  { label: "Plan for retirement", heading: "Life after the payslip.", photo: "retirement-bench", href: "/grow", action: "Work out my retirement options", description: "Work won’t always be the plan. The bills still need one. Let’s look at the life you want after work and what it would take to fund it." },
  { label: "Group insurance", heading: "Give good people a reason to stay.", photo: "team-at-work", href: "/business", action: "Let’s talk about benefits for my team", description: "Health insurance can make your company a more attractive place to work and give staff another reason to stay. Let’s look at benefits that show you value your team and fit what your business can afford." },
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

              <h2>Let’s work out what your money needs to do.</h2>
              <p className="hero-description">Let’s work out what you want to protect, what your goals are and where you stand today. Then we can explore how to get you where you want to be. I’ll explain your options so you understand what you’re choosing and why.</p>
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
                <button className="hero-slide-link" type="submit">Let’s go </button>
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
                <label>I want to
                  <select name="goal" defaultValue="" required>
                    <option value="" disabled>Choose a Goal</option>
                    {coverageGoals.map(goal => <option key={goal} value={goal}>{goalLabels[goal]}</option>)}
                  </select>
                </label>
                <button type="submit" className="hero-slide-link">Let&apos;s go </button>
              </form>
            </>
          ) : (
            <>
              <h2>{slide.heading ?? slide.label}</h2>
              <p className="hero-description">{slide.description ?? description}</p>
              <Link href={slide.href ?? "/protect"} className="hero-slide-link">{slide.action} </Link>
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
