import { ageRanges, enquiryChoice } from "@/lib/insurance-enquiry";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import InsuranceEnquiry from "@/components/InsuranceEnquiry";
import WhatsAppCTA from "@/components/tools/WhatsAppCTA";

export const metadata: Metadata = pageMetadata({
  title: "Get Advice",
  description: "Let's talk about your goals and what it will take financially to achieve them. Share a little about yourself to arrange a conversation.",
  alternates: { canonical: "/book" },
});

export default async function BookPage({searchParams}:{searchParams:Promise<{interest?:string;age?:string}>}) {
  const {interest,age}=await searchParams;
  const goal=interest === "guard-income-protector" ? "Guards Income Protector" : "";
  return (
    <div className="advice-book-page">
      <header className="advice-book-intro"><h1>Let’s work out what your money needs to do.</h1><p className="advice-lede">You may be earning, paying the bills and still wondering whether you are making the right decisions.</p><p>We can look at your responsibilities, what you want to achieve and what your budget can support. The conversation costs you nothing, and you are free to buy nothing.</p></header>
      <section className="advice-book-details" aria-label="About the conversation"><details open><summary>What we look at together</summary><div className="advice-book-subjects"><section id="cash-flow"><h2>Income and bills</h2><p>What comes in, what goes out and the commitments you need to meet, including support for relatives and less frequent bills.</p></section><section><h2>Savings and debt</h2><p>Money you can access, the cost of what you owe and what deserves attention before another payment.</p></section><section><h2>Insurance and income loss</h2><p>Any benefits you already have, what they provide and where insurance could serve a purpose.</p></section><section><h2>Goals and retirement</h2><p>What you are saving for and the arrangements already in place for life after work.</p></section></div></details><details><summary>Who this is for</summary><p>Engaged couples, newlyweds, new parents, professionals working in New Kingston, security officers and shift workers. You do not need to fit one of these descriptions to get in touch.</p></details><details><summary>How it works</summary><ol><li>Tell me what you want to work through.</li><li>We work through your figures and identify anything that needs checking.</li><li>I explain the choices, costs and conditions, then we agree on priorities to put in writing.</li></ol></details><details><summary>What to have ready</summary><p>Bring the income, bills, loan and savings information you can access, along with any insurance or employee benefit documents. You can begin without a complete set of records.</p></details><details><summary>How I am paid</summary><p>You do not pay for the conversation or the planning help described here. If you choose an insurance product, I earn a commission from the insurer. If paying down debt or building savings comes first, I will say so.</p></details><details><summary>Questions you may have</summary><h2>Do I need to know which product I want?</h2><p>No. Tell me what you are trying to work out. We begin with that.</p><h2>Can I speak with you if I already have insurance?</h2><p>Yes. Bring the policy details you have so we can discuss what they provide.</p><h2>What if I cannot afford another monthly payment?</h2><p>Say so. We can discuss priorities without assuming you should take on another payment.</p><h2>What happens if I decide to buy nothing?</h2><p>That is your choice. The conversation does not create an obligation to buy.</p><h2>Does an application mean I have insurance?</h2><p>No. The insurer must assess the application and confirm acceptance under the applicable terms.</p></details></section>
      <section className="advice-form-heading"><h2>Tell me what you are working towards.</h2><p>Share a little about yourself and the question you would like help with. Please do not enter medical records, account passwords or identity document numbers here.</p><p><strong>NB:</strong> I’m <strong className="sabbath-not">NOT</strong> available during Sabbath hours, from sunset on Friday to sunset on Saturday.</p></section>
      <InsuranceEnquiry goal={goal} age={enquiryChoice(age,ageRanges)} entry="Financial assessment request" metaLeadTracking={process.env.VERCEL_ENV === "production"} conversionSendTo={process.env.VERCEL_ENV === "production" ? "AW-18282133568/QM1DCMyU7sccEMDwzI1E" : undefined} />
      <div className="mt-8">
        <p className="mb-3">Prefer to message now?</p>
        <WhatsAppCTA message="Hi Joanson, I would like to arrange a conversation." label="Message on WhatsApp" lead={{ source: "book-page" }} />
      </div>
    </div>
  );
}
