"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { logoOutline } from "@/lib/logo-outline";
import { jamaicaOutline } from "@/lib/jamaica-outline";

const slides = [
  { word: "Life", photo: "life", alt: "A family spending time together at home" },
  { word: "Health", photo: "health-doctor", alt: "A Black female doctor wearing a white coat and stethoscope" },
  { word: "Critical Illness", photo: "critical-illness-care", alt: "A healthcare professional caring for a patient in a hospital bed" },
  { word: "Pension and Retirement Plans", photo: "pensions-couple", alt: "An older Black couple smiling together outdoors" },
  { word: "Group Coverage", photo: "group", alt: "Three colleagues wearing matching red and grey work uniforms" },
];
const words = [...slides.map(slide => slide.word), "Joanson"];

export default function WelcomeIntro({ brandClassName, taglineClassName, lifeClassName, previewEnabled = false }: { brandClassName: string; taglineClassName: string; lifeClassName: string; previewEnabled?: boolean }) {
  const pathname = usePathname();
  const bookingPage = pathname === "/book";
  const eligiblePage = pathname === "/" || pathname === "/book";
  const [visible, setVisible] = useState(false);
  const [preview, setPreview] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [reduced, setReduced] = useState(false);
  const cycleRef = useRef<HTMLSpanElement>(null);
  const [serviceWidth, setServiceWidth] = useState<number>();

  useLayoutEffect(() => {
    setVisible(false);
    setPreview(false);
    if (!eligiblePage) return;
    setPlaying(true);
    setActive(bookingPage ? slides.length : 0);
    setRun(value => value + 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(reduce);
    if (previewEnabled && new URLSearchParams(window.location.search).get("introPreview") === "1") {
      setPreview(true);
      setPlaying(bookingPage);
      setVisible(true);
      return;
    }
    if (reduce) return;
    try {
      const seenKey = bookingPage ? "joanson-book-intro-v1-seen" : "joanson-intro-v2-seen";
      if (sessionStorage.getItem(seenKey)) return;
      sessionStorage.setItem(seenKey, "1");
    } catch {
      // Storage is optional; the page remains available underneath the intro.
    }
    setVisible(true);
  }, [previewEnabled, pathname, eligiblePage, bookingPage]);

  useLayoutEffect(() => {
    // React flushes the setup state before paint, so the intro replaces the
    // initial black cover without revealing the page between them.
    delete document.documentElement.dataset.joansonIntroPending;
  }, [visible, pathname]);

  useEffect(() => {
    if (!visible || !playing) return;
    const timer = window.setTimeout(() => {
      if (preview && !bookingPage) { setPlaying(false); setActive(slides.length); }
      else setVisible(false);
    }, bookingPage ? 6350 : 13900);
    const dismiss = () => { if (!preview) setVisible(false); };
    window.addEventListener("keydown", dismiss, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", dismiss); };
  }, [visible, playing, preview, run, bookingPage]);

  useLayoutEffect(() => {
    if (!visible || !bookingPage) return;
    const cycle = cycleRef.current;
    if (!cycle) return;
    const words = Array.from(cycle.querySelectorAll<HTMLElement>(".intro-service-word"));
    let current = 0;
    const measure = () => setServiceWidth(words[current]?.offsetWidth);
    measure();
    const timers = words.slice(1).map((_, index) => window.setTimeout(() => {
      current = index + 1;
      measure();
    }, (index + 1) * 800));
    window.addEventListener("resize", measure);
    document.fonts.ready.then(measure);
    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("resize", measure);
    };
  }, [visible, bookingPage, run]);

  if (!eligiblePage || !visible) return null;

  return (
    <aside className="welcome-intro" aria-label="Website introduction" data-page={bookingPage ? "book" : "home"} data-mode={playing ? "playing" : "inspect"} data-preview={preview ? "true" : undefined} data-frame={active} data-transition="dissolve">
      <div key={run} className="intro-frames" aria-hidden="true">
        {!bookingPage && slides.map(slide => (
          <div key={slide.word} className={"intro-slide intro-slide-" + slide.photo}>
            <div className="intro-image"><Image src={"/images/intro/" + slide.photo + ".webp"} alt={slide.alt} fill sizes="100vw" loading="eager" /></div>
            <span className={`intro-slide-label ${taglineClassName}`}>{slide.photo === "group" ? <>Group<br />Coverage</> : slide.photo === "critical-illness-care" ? <>Critical<br />Illness</> : slide.photo === "pensions-couple" ? <>Pension and<br />Retirement Plans</> : slide.word}</span>
          </div>
        ))}
        <div className="intro-slide intro-brand">
          <div className="intro-brand-lockup">
          <div className="intro-jamaica">
            <svg viewBox={jamaicaOutline.viewBox} fill="none" aria-hidden="true">
              <defs><clipPath id="intro-jamaica-clip"><path d={jamaicaOutline.d} /></clipPath></defs>
              <g className="intro-flag" clipPath="url(#intro-jamaica-clip)">
                <rect width="1850" height="760" fill="#009b3a" />
                <path d="M0 0 L925 380 L0 760 Z M1850 0 L925 380 L1850 760 Z" fill="#000" />
                <path d="M0 0 L1850 760 M0 760 L1850 0" stroke="#fed100" strokeWidth="85" />
              </g>
              <path className="intro-coastline intro-coastline-north" pathLength="1" d={jamaicaOutline.north} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
              <path className="intro-coastline intro-coastline-south" pathLength="1" d={jamaicaOutline.south} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
              {jamaicaOutline.parishes.map((d, i) => <path key={i} className="intro-parish" d={d} pathLength="1" style={{ animationDelay: `${(bookingPage ? 400 : 8400) + i * 15}ms` }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />)}
            </svg>
            <div className="intro-name-lockup">

              <span className={brandClassName}>Joa<span className="intro-first-n">n
                <span className="intro-map-logo">
              <svg className="intro-logo" viewBox={logoOutline.viewBox} aria-hidden="true">
                <image className="intro-logo-colour" href="/brand/joanson-pillars-green-yellow-black.png" width="160" height="160" />
                {logoOutline.paths.map((d, i) => <path key={i} d={d} fill="none" stroke="white" strokeWidth="1.5" strokeLinejoin="round" pathLength="1" />)}
              </svg>
                </span>
              </span>son</span>
            </div>
          </div>
          <div className="intro-brand-signoff">
            {bookingPage ? <p className={`intro-brand-tagline intro-advisor-cycle ${taglineClassName}`}>
              <span className="intro-advisor-prefix">Your <span className="intro-agent">Advisor</span> for</span>{" "}
              <span className="intro-service-cycle" ref={cycleRef} style={{ width: serviceWidth }}>
                {["Critical Illness", "Health", "Pensions", "Financial Planning", "Group Cover", "Life"].map((service, index) => (
                  <em key={service} className={`intro-service-word intro-service-planning ${service === "Life" ? "intro-service-last" : ""} ${taglineClassName}`} style={{ animationDelay: `${index * 800}ms`, color: ["#ff9f8f", "#7cd8f3", "#d1b3ff", "#2ac880", "#8edbc7", "#edc66c"][index] }}>{service}{service === "Life" && <sup className="intro-service-trademark">™</sup>}</em>
                ))}
              </span>
            </p> : <p className={`intro-brand-tagline ${taglineClassName}`}>Your <span className="intro-agent">agent</span> for <em className={lifeClassName}>life</em></p>}
          </div>
          </div>
        </div>
      </div>
      {preview ? <nav className="intro-preview-controls" aria-label="Intro preview controls">
        {words.map((word, index) => <button key={word} type="button" aria-pressed={!playing && active === index} onClick={() => { setPlaying(false); setActive(index); }}>{word}</button>)}
        <span>Soft dissolve</span>
        <button type="button" className="intro-play" disabled={reduced} onClick={() => { setRun(value => value + 1); setPlaying(true); }}>Play intro</button>
        <button type="button" onClick={() => setVisible(false)}>Close preview</button>
      </nav> : <button type="button" className="intro-skip" onClick={() => setVisible(false)}>Skip intro</button>}
    </aside>
  );
}
