import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import InsuranceEnquiry from "@/components/InsuranceEnquiry";
import WhatsAppCTA from "@/components/tools/WhatsAppCTA";
import { getSiteSettings } from "@/lib/siteData";
import { buildWhatsAppLink } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Let's talk.",
  description: "Let's talk about your goals and what it will take financially to achieve them. Share a little about yourself to arrange a conversation.",
  alternates: { canonical: "/book" },
});

export default async function BookPage() {
  const settings = await getSiteSettings();
  const whatsappLink = buildWhatsAppLink(settings.whatsappNumber, "Hi Joanson, I would like to arrange a conversation.");
  return (
    <div className="mx-auto max-w-2xl">
      <header>
        <h1 className="mt-2 text-3xl font-semibold">Let&apos;s talk.</h1>
        <p className="mt-3">Don’t worry, our conversation isn’t solely about insurance. It’s about identifying your goals, working out what you need financially to achieve them, and starting on the right path to financial success. I’ll be with you from start to finish. After all, I’m Your <span className="header-advisor-accent">Advisor</span> for Life™.</p>
        <p className="mt-3">Share a little about yourself and tap <strong>Start conversation</strong>. Just like that, you’ve taken the first step on that journey. If you would like to contact me right away, you can <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a> me.</p>
        <p className="mt-3"><strong>NB:</strong> I’m <strong className="sabbath-not">NOT</strong> available during Sabbath hours, from sunset on Friday to sunset on Saturday.</p>
      </header>
      <InsuranceEnquiry entry="Financial assessment request" metaLeadTracking={process.env.VERCEL_ENV === "production"} conversionSendTo={process.env.VERCEL_ENV === "production" ? "AW-18282133568/QM1DCMyU7sccEMDwzI1E" : undefined} />
      <div className="mt-8">
        <p className="mb-3">Prefer to message now?</p>
        <WhatsAppCTA message="Hi Joanson, I would like to arrange a conversation." label="Message on WhatsApp" lead={{ source: "book-page" }} />
      </div>
    </div>
  );
}
