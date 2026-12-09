import WhatsAppAttribution from "@/components/WhatsAppAttribution";
import BrandTagline from "@/components/BrandTagline";
import WelcomeIntro from "@/components/WelcomeIntro";
import PublicPageImage from "@/components/PublicPageImage";
import "./advice-preview.css";
import Image from "next/image";
import { Archivo, Barlow_Semi_Condensed, DM_Sans, Syne, Dancing_Script } from "next/font/google";
import localFont from "next/font/local";
import Link from "next/link";
import Script from "next/script";
const GOOGLE_ADS_ID="AW-18282133568";
import { buildWhatsAppLink } from "@/config/site";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SocialLinks from "@/components/SocialLinks";
import MobileCtaBar from "@/components/MobileCtaBar";
import SiteNav from "@/components/SiteNav";
import { SiteSettingsProvider } from "@/components/SiteSettingsProvider";
import { getSiteSettings } from "@/lib/siteData";
import { SITE_URL } from "@/lib/siteUrl";

const introTaglineFont = localFont({ variable: "--font-blog-title", src: [{ path: "./fonts/outfit-latin.woff2", weight: "100 900" }, { path: "./fonts/outfit-latin-ext.woff2", weight: "100 900" }], display: "swap" });
const introLifeFont = Dancing_Script({ weight: "600", subsets: ["latin"], display: "swap" });

const wordmarkFont = Syne({ weight: "700", subsets: ["latin"], display: "swap" });
const siteFont = Archivo({ subsets: ["latin"], display: "swap", variable: "--font-public-body" });
const headingFont = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-public-heading" });
const taglineFont = Barlow_Semi_Condensed({
  weight: "600",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#advisor`,
    name: "Joanson “Joey” Baptiste James",
    description: "Financial guidance and education for households in Jamaica.",
    telephone: "+18763195639",
    jobTitle: "Financial advisor",
    url: SITE_URL,
    image: settings.headshotUrl || undefined,
    sameAs: [
      settings.facebookUrl,
      settings.instagramUrl,
      settings.linkedinUrl,
    ].filter(Boolean),
  };
  return (
    <SiteSettingsProvider whatsappNumber={settings.whatsappNumber}>
        <WelcomeIntro taglineClassName={introTaglineFont.className} lifeClassName={introLifeFont.className} brandClassName={wordmarkFont.className} previewEnabled={process.env.INTRO_PREVIEW === "1"} />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
        </Script>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            jsonLd,
            {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: SITE_URL,
              name: 'Joanson “Joey” Baptiste James',
              publisher: { '@id': `${SITE_URL}/#advisor` },
              inLanguage: 'en-JM',
            },
          ]).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className={`site-shell ${siteFont.variable} ${headingFont.variable} ${introTaglineFont.variable}`}>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="header-brand" aria-label={`${settings.agentName}, home`}>
              <Image src="/brand/joanson-pillars-green-yellow-black.png" alt="" width={64} height={64}
                className="brand-logo" />
              <div className="header-brand-copy">
                <span className={`brand-name ${wordmarkFont.className}`}>Joanson</span>
                <span className={`header-brand-tagline ${taglineFont.className}`}>
                  <BrandTagline cycle />
                </span>
              </div>
            </Link>
            <SiteNav />
          </div>
        </header>
        <main id="main" className="site-main">
          <PublicPageImage />{children}
        </main>
        <footer className="site-footer">
          <div className="footer-top">
            <div>
              <Link href="/" className="footer-brand">
                Joanson “Joey” Baptiste James
              </Link>
              <p>
                <BrandTagline cycle />
              </p>
            </div>
            <div className="footer-links">
              <Link href="/blog">Read the blog</Link>
              <Link href="/protect">Understand insurance</Link>
              <Link href="/grow">Retirement &amp; savings</Link>
              <Link href="/business">Group insurance</Link>
            </div>
            <div className="footer-links">
              <Link href="/about">About Joanson</Link>
              <Link href="/book">Start a conversation</Link>
              <Link href="/tools">Tools &amp; resources</Link>
              <Link href="/contact">Get in touch</Link>
              <a href={buildWhatsAppLink(settings.whatsappNumber, "Hi Joanson, I've come across your website, and I'd like to discuss my financial goals with you.")} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/credits">Image &amp; map credits</Link>
              <SocialLinks settings={settings} />
            </div>
          </div>
          <div className="footer-bottom">
            <div><p>Joanson Baptiste James is an agent of Bulwark Insurance Agency and is registered with the Financial Services Commission.</p><p>{settings.footerDisclaimer} Applications are subject to the insurer’s assessment and acceptance.</p></div>
            <span>
              © {new Date().getFullYear()} Joanson “Joey” Baptiste James.
            </span>
          </div>
        </footer>
        <WhatsAppAttribution number={settings.whatsappNumber} />
        <WhatsAppFloat />
        <MobileCtaBar />
      </div>
    </SiteSettingsProvider>
  );
}
