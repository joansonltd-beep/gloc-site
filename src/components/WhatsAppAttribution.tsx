"use client";

import { useEffect } from "react";

const storageKey = "joanson-whatsapp-ad-reference";
const keys = ["utm_source", "utm_campaign", "utm_content", "ad_id"] as const;

export default function WhatsAppAttribution({ number }: { number: string }) {
  useEffect(() => {
    function readReference() {
      const params = new URLSearchParams(window.location.search);
      const reference = keys.flatMap(key => {
        const value = params.get(key)?.replace(/[\r\n\u0000-\u001f]/g, " ").trim().slice(0, 120);
        return value && !value.includes("{{") ? [`${key}: ${value}`] : [];
      }).join("; ");
      if (reference) {
        try { sessionStorage.setItem(storageKey, reference); } catch { /* Storage may be disabled. */ }
        return reference;
      }
      try { return sessionStorage.getItem(storageKey) || ""; } catch { return ""; }
    }
    readReference();
    function prepareMessage(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const url = new URL(anchor.href);
      const digits = url.pathname.replace(/\D/g, "");
      if (url.hostname !== "wa.me" || ![number.replace(/\D/g, ""), "18763120015", "18762109898"].includes(digits)) return;
      const reference = readReference();
      const original = (url.searchParams.get("text") || "").split("\n\nWebsite ad reference:")[0];
      if (reference) {
        url.searchParams.set("text", `${original}\n\nWebsite ad reference: ${reference}`);
        anchor.href = url.toString();
      }
    }
    document.addEventListener("click", prepareMessage, true);
    document.addEventListener("auxclick", prepareMessage, true);
    return () => {
      document.removeEventListener("click", prepareMessage, true);
      document.removeEventListener("auxclick", prepareMessage, true);
    };
  }, [number]);
  return null;
}
