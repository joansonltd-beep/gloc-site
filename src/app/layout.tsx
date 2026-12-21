import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/siteUrl";
import { getSiteSettings } from "@/lib/siteData";
import { SHARE_IMAGE } from '@/lib/seo';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Google Search Console token (public, safe to commit). Hardcoded so the
// Vercel env var can't mangle it.
const googleVerification = "VRywR5Rn38kExZbiFZyYiKT7a1pt-DENH8-uitRodb0";

// Built from Sanity so titles use the real agent name (better for branded and
// local search) and stay editable in Studio.
export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const name = "Joanson “Joey” Baptiste James";
  const title = `${name} | Financial Guidance in Jamaica`;
  const description =
    s.heroSubcopy ||
    "Insurance and financial planning questions for your life in Jamaica. Family, retirement, home and business guides from Joanson “Joey” Baptiste James.";
  return {
    metadataBase: new URL(SITE_URL),
    // No global canonical: each page sets its own so search engines index
    // every page, not just the homepage.
    title: { default: title, template: `%s | ${name}` },
    description,
    keywords: [
      "financial advisor Jamaica",
      "insurance guidance Jamaica",
      "business insurance Jamaica",
      "group health insurance Jamaica",
      "financial advisor Jamaica",
      name,
      "life insurance Jamaica",
      "health insurance Jamaica",
      "critical illness Jamaica",
      "retirement planning Jamaica",
    ],
    openGraph: {
      type: "website",
      locale: "en_JM",
      siteName: name,
      url: SITE_URL,
      title,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
    verification: { google: googleVerification },
  };
}

// Minimal root layout: just html/body. The site chrome lives in (site)/layout
// so the embedded Studio at /studio renders without the site header/footer.
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Cover the first paint only when this visit will show the intro. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var p=location.pathname;var landing=p.indexOf("/insurance/")===0&&new URLSearchParams(location.search).get("intro")==="1";if(p!=="/"&&p!=="/book"&&p!=="/review"&&!landing)return;var preview=${process.env.INTRO_PREVIEW === "1"}&&new URLSearchParams(location.search).get("introPreview")==="1";if(!preview&&p==="/book"&&document.referrer){var from=new URL(document.referrer);if(from.origin===location.origin||(["joansonbjames.com","www.joansonbjames.com"].includes(from.hostname)&&["joansonbjames.com","www.joansonbjames.com"].includes(location.hostname)))return;}if(!preview&&(matchMedia("(prefers-reduced-motion: reduce)").matches||(!landing&&sessionStorage.getItem(p==="/review"?"joanson-review-intro-v1-seen":p==="/book"?"joanson-book-intro-v1-seen":"joanson-intro-v2-seen"))))return;document.documentElement.dataset.joansonIntroPending="true";setTimeout(function(){delete document.documentElement.dataset.joansonIntroPending},4000)}catch(e){}})();` }} />
      </head>
      <body className="min-h-full text-slate-900">
        {/* Google tag (gtag.js) ,  Google Ads conversion tracking.
            afterInteractive keeps the tag out of the critical rendering path
            so it doesn't slow first paint. */}
        {children}
      </body>
    </html>
  );
}
