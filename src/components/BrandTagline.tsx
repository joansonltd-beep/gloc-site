"use client";
import { useEffect, useState } from "react";

const services = ["Critical Illness", "Health", "Pensions", "Financial Planning", "Group Cover", "Life", "Savings", "Vacations", "Education", "Family Goals", "Home Ownership", "Retirement"];

export default function BrandTagline({ cycle = false, intro = false }: { cycle?: boolean; intro?: boolean }) {
  const [active, setActive] = useState(5);
  useEffect(() => {
    if (!cycle) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    let index = 0;
    let order = services.map((_, index) => index);
    function advance() {
      const serviceIndex = order[index];
      setActive(serviceIndex);
      timer = setTimeout(() => { index = (index + 1) % order.length; advance(); }, services[serviceIndex] === "Life" ? (intro ? 1800 : 4000) : (intro ? 800 : 1600));
    }
    function restart() {
      clearTimeout(timer);
      if (media.matches) setActive(5);
      else {
        order = services.map((_, index) => index);
        if (intro) {
          for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
          }
        }
        index = 0;
        advance();
      }
    }
    restart();
    media.addEventListener("change", restart);
    return () => { clearTimeout(timer); media.removeEventListener("change", restart); };
  }, [cycle, intro]);
  if (!cycle) return <>Your <span className="header-advisor-accent">Financial Advisor</span>, for <em className="brand-tagline-life">Life<sup>™</sup></em></>;
  return <span className="header-advisor-tagline">
    <span className="sr-only">Your Financial Advisor, for Life™</span>
    <span aria-hidden="true">Your <span className="header-advisor-accent">Financial Advisor</span>, for{" "}</span>
    <span className="header-service-slot" aria-hidden="true">
      {services.map((service, index) => <span key={service} className={`header-service-word header-service-${index}`} data-active={index === active}>{service}{index === 5 && <sup>™</sup>}</span>)}
    </span>
  </span>;
}
