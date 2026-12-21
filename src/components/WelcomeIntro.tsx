"use client";

import Image from "next/image";
import { isInternalBookingVisit } from "@/lib/booking-intro";
import BrandTagline from "./BrandTagline";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { logoOutline } from "@/lib/logo-outline";
import { jamaicaOutline } from "@/lib/jamaica-outline";

const slides = [
  { word: "Life", photo: "life", alt: "A family spending time together at home" },
  { word: "Health", photo: "health-doctor", alt: "A Black healthcare professional in a white coat consulting with a Black patient" },
  { word: "Critical Illness", photo: "critical-illness-care", alt: "A healthcare professional caring for a patient in a hospital bed" },
  { word: "Pension and Retirement Plans", photo: "pensions-couple", alt: "An older Black couple smiling together outdoors" },
  { word: "Group Coverage", photo: "group", alt: "An AI-generated illustration of four Jamaican security officers facing the camera" },
];
const words = [...slides.map(slide => slide.word), "Joanson"];

export default function WelcomeIntro({ brandClassName, taglineClassName, previewEnabled = false }: { brandClassName: string; taglineClassName: string; lifeClassName: string; previewEnabled?: boolean }) {
  const pathname = usePathname();
  const previousPath = useRef<string|null>(null);
  const bookingPage = pathname === "/book";
  const reviewPage = pathname === "/review";
  const landingPage = pathname.startsWith("/insurance/");
  const brandOnly = bookingPage || reviewPage || landingPage;
  const brandStart = brandOnly ? 0 : slides.length * 800;
  const eligiblePage = pathname === "/" || bookingPage || reviewPage || landingPage;
  const [visible, setVisible] = useState(false);
  const [preview, setPreview] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const priorPath=previousPath.current;
    previousPath.current=pathname;
    // Settle the route intro before paint to avoid revealing the form beneath it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(false);
    setPreview(false);
    if (!eligiblePage) return;
    const url=new URL(window.location.href);
    if(landingPage && url.searchParams.get("intro")!=="1")return;
    if(landingPage){url.searchParams.delete("intro");window.history.replaceState(window.history.state,"",url.pathname+url.search+url.hash);}
    setPlaying(true);
    setActive(brandOnly ? slides.length : 0);
    setRun(value => value + 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(reduce);
    if (previewEnabled && new URLSearchParams(window.location.search).get("introPreview") === "1") {
      setPreview(true);
      setPlaying(true);
      setVisible(true);
      return;
    }
    if (bookingPage && isInternalBookingVisit(priorPath,document.referrer,window.location.origin)) return;
    if (reduce) return;
    if(landingPage){setVisible(true);return;}
    try {
      const seenKey = reviewPage ? "joanson-review-intro-v1-seen" : bookingPage ? "joanson-book-intro-v1-seen" : "joanson-intro-v2-seen";
      if (sessionStorage.getItem(seenKey)) return;
      sessionStorage.setItem(seenKey, "1");
    } catch {
      // Storage is optional; the page remains available underneath the intro.
    }
    setVisible(true);
  }, [previewEnabled, pathname, eligiblePage, bookingPage, reviewPage, landingPage, brandOnly]);

  useLayoutEffect(() => {
    // React flushes the setup state before paint, so the intro replaces the
    // initial black cover without revealing the page between them.
    delete document.documentElement.dataset.joansonIntroPending;
  }, [visible, pathname]);

  useEffect(() => {
    if (!visible || !playing) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, brandStart + 5850);
    const dismiss = () => { if (!preview) setVisible(false); };
    window.addEventListener("keydown", dismiss, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", dismiss); };
  }, [visible, playing, preview, run, brandStart]);

  if (!eligiblePage || !visible) return null;

  return (
    <aside className="welcome-intro" aria-label="Website introduction" data-page={brandOnly ? "book" : "home"} data-mode={playing ? "playing" : "inspect"} data-preview={preview ? "true" : undefined} data-frame={active} data-transition="dissolve">
      <div key={run} className="intro-frames" aria-hidden="true">
        {!brandOnly && slides.map((slide, index) => (
          <div key={slide.word} className={"intro-slide intro-slide-" + slide.photo} style={{animationDelay:`${index*800}ms`}}>
            <div className="intro-image" style={{animationDelay:`${index*800}ms`}}><Image src={"/images/intro/" + (slide.photo === "group" ? "jamaican-security-team-labelled" : slide.photo) + ".webp"} alt={slide.alt} fill sizes="100vw" loading="eager" /></div>
            <span className={`intro-slide-label ${taglineClassName}`}><span className={`intro-product intro-product-${slide.photo}`}>{slide.photo === "group" ? <>Group<br />Coverage</> : slide.photo === "critical-illness-care" ? <>Critical<br />Illness</> : slide.photo === "pensions-couple" ? <>Pension and<br />Retirement Plans</> : slide.word}</span></span>
          </div>
        ))}
        <div className="intro-slide intro-brand">
          <div className="intro-brand-lockup">
          <div className="intro-jamaica">
            <svg viewBox={jamaicaOutline.viewBox} fill="none" aria-hidden="true">
              <path className="intro-coastline intro-coastline-north" pathLength="1" d={jamaicaOutline.north} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
              <path className="intro-coastline intro-coastline-south" pathLength="1" d={jamaicaOutline.south} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            </svg>
            <div className="intro-name-lockup">
              <span className="intro-map-logo">
                <svg className="intro-logo" viewBox={logoOutline.viewBox} aria-hidden="true">
                  <image className="intro-logo-colour" href="/brand/joanson-pillars-green-yellow-black.png" width="160" height="160" />
                  {logoOutline.paths.map((d, i) => <path key={i} d={d} fill="none" stroke="white" strokeWidth="1.5" strokeLinejoin="round" pathLength="1" />)}
                </svg>
              </span>
              <span className={brandClassName}>Joanson</span>
            </div>
          </div>
          <div className="intro-brand-signoff"><p className={`intro-loop-caption ${taglineClassName}`}>{reviewPage ? <>Your Financial Future in Focus<sup>™</sup></> : <BrandTagline cycle intro />}</p></div>
          </div>
        </div>
      </div>
      {preview ? <nav className="intro-preview-controls" aria-label="Intro preview controls">
        {words.map((word, index) => <button key={word} type="button" aria-pressed={!playing && active === index} onClick={() => { setPlaying(false); setActive(index); }}>{word}</button>)}
        <span>Soft dissolve</span>
        <button type="button" className="intro-play" disabled={reduced} onClick={() => { setRun(value => value + 1); setPlaying(true); }}>Play intro</button>
        <button type="button" onClick={() => setVisible(false)}>Close preview</button>
      </nav> : null}
    </aside>
  );
}
