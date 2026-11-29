import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import InsuranceEnquiry from "@/components/InsuranceEnquiry";
import WhatsAppCTA from "@/components/tools/WhatsAppCTA";
import AdsConversion from "@/components/AdsConversion";
import { getSiteSettings } from "@/lib/siteData";
import { buildWhatsAppLink } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Request a free financial assessment",
  description: "Request a free financial assessment with Joanson Baptiste James about insurance in Jamaica. Share a few details and choose when to be contacted.",
  alternates: { canonical: "/book" },
});

export default async function BookPage() {
  const settings = await getSiteSettings();
  const whatsappLink = buildWhatsAppLink(settings.whatsappNumber, "Hi Joanson, I would like to arrange a free financial assessment.");
  return (
    <div className="mx-auto max-w-2xl">
      <AdsConversion sendTo="AW-18282133568/QM1DCMyU7sccEMDwzI1E" />
      <header>
        <h1 className="mt-2 text-3xl font-semibold">Request a free financial assessment</h1>
        <p className="mt-3">Let’s take the first step towards a more secure financial future. Your free financial assessment is a chance to review your insurance needs, retirement goals and what fits your budget. Share a little about yourself and what you would like help with below.</p>
        <p className="mt-3">When you&apos;re finished, tap <strong>Send request</strong>. I will contact you within 48 hours to arrange a suitable time. If you would like to contact me right away, you can <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a> me.</p>
        <p className="mt-3">Sending a request does not create an obligation to buy insurance.</p>
      </header>
      <InsuranceEnquiry entry="Financial assessment request" />
      <div className="mt-8">
        <p className="mb-3">Prefer to message now?</p>
        <WhatsAppCTA message="Hi Joanson, I would like to arrange a free financial assessment." label="Message on WhatsApp" lead={{ source: "book-page" }} />
      </div>
    </div>
  );
}
