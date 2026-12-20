"use client";

import Script from "next/script";
import { useEffect } from "react";

const publisher = "ca-pub-8441491097334592";

export default function BlogDisplayAd() {
  useEffect(() => {
    const adWindow = window as Window & { adsbygoogle?: unknown[] };
    try {
      (adWindow.adsbygoogle ??= []).push({});
    } catch (error) {
      console.warn("The blog ad could not initialize.", error);
    }
  }, []);

  return (
    <>
      <Script
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={publisher}
        data-ad-slot="9804304298"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </>
  );
}
