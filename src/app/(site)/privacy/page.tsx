import { pageMetadata } from '@/lib/seo';
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How this website collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
});

// Plain-language privacy policy covering the callback form, WhatsApp hand-off
// and Google Ads tag. Kept short on purpose; not legal advice.
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <header>
        <h1 className="mt-4 text-3xl font-semibold text-brand sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-lg text-slate-600">
          The short version: the details you share here are used to respond to
          your enquiry or understand the planning needs shared in a survey.
        </p>
      </header>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">Information collected</h2>
        <p>
          Joanson “Joey” Baptiste James uses the details you provide when you start a conversation or book a meeting. Joanson collects the details
          you choose to give: your name, phone number, and any optional
          information you add, such as your preferred contact time, insurance needs or message. Other enquiry forms may request information relevant to the insurance you are considering. The life insurance quotation form asks for your date of birth, gender, occupation, tobacco or nicotine use, willingness to complete a medical examination, monthly premium budget and employment details. These answers are stored privately to prepare and follow up on your quotation request. They are not sent to Meta as advertising event data. The interactive
          calculators run in your browser; the numbers you enter there are only
          sent to Joanson if you choose to continue on WhatsApp or submit a form.
          The market survey collects your name and the answers you choose to provide about
          insurance, priorities and service expectations. If you ask for a conversation,
          it also asks how to reach you. Please do not include
          medical information, policy numbers or account details in survey responses.
        </p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">How your information is used</h2>
        <p>
          Joanson Baptiste James uses survey information to understand planning needs
          and tailor financial advisor services. Enquiry details
          are used to contact you and to prepare for your conversation with Joanson. They are
          sent to the configured lead-capture service. Joanson does not sell or share
          your information with third parties for their own marketing.
          A survey conversation request authorizes contact about that request,
          rather than signing you up for ongoing marketing. You can complete the
          survey without requesting contact.
        </p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">Insurance enquiries</h2>
        <p>
          The homepage insurance finder saves completed enquiries in Joanson’s private
          Lead Desk. The form collects your name, phone number, optional email address, email contact permission, employment type,
          age range, insurance interests, current insurance, timeframe and contact
          preferences. Joanson uses your answers to respond to your enquiry.
          Your permission covers this enquiry only. Email permission is optional and is recorded as permission not given unless you tick the email permission checkbox.
        </p>
        <p>
          The insurance enquiry asks about work status, an optional earnings band,
          your priorities and readiness to consider insurance. These answers help
          Joanson prepare a response; they do not determine insurance eligibility.
          The earnings question includes a “Prefer not to say” option. Your
          answers remain in your browser until you choose to continue to
          WhatsApp. That step shares the prepared message with WhatsApp so you
          can review and send it to Joanson. The answers are not submitted to
          the website lead service or sent as advertising audience data.
        </p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">Quote requests</h2>
        <p>The quote-request form collects your contact details, date of birth, sex, country, marital and smoking status, employment and occupation, insurance interests and contact preferences. You may also provide a monthly income range, comments, and whether you are a security guard or want group rates. These details are sent through the website’s secure connection to a private Google spreadsheet managed by Joanson, to prepare for a conversation about your options. Email and WhatsApp permissions are separate. Submitting a request does not guarantee insurance acceptance or create a policy.</p>
      </section>
      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">Bulwark insurance enrollment</h2>
        <p>The Bulwark GIP and health enrollment forms collect personal and employer details, beneficiary and trustee information, details of any selected dependants, your plan choice, TRN and typed authorization. Salary deduction authorization applies when you select that payment arrangement. When you submit a form, these details are saved as a PDF in a private Google Drive folder owned by Joanson. A health application with multiple applicants is saved as one PDF, with a company cover page listing the applicants. The PDF is used to review and process the enrollment request. It is not published on this website or used for advertising. Provide other people’s details only if you are authorized to do so. Submission does not confirm insurance acceptance.</p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">Anonymous feedback</h2>
        <p>
          The anonymous feedback form stores your message, optional username and
          submission time in Joanson’s private dashboard. Joanson may share your
          response publicly with your chosen username, or as Anonymous if you
          leave that field blank. Please use a nickname and leave out personal
          details. Hosting services may retain routine connection logs.
        </p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">WhatsApp</h2>
        <p>
          If you message the website’s WhatsApp assistant, WhatsApp handles
          delivery under its own terms and privacy policy. The website stores
          the message text, message type and time, your WhatsApp number and
          profile name in a private dashboard so Joanson can review the
          conversation and respond to your enquiry. For media messages, the
          website stores the message type, caption and WhatsApp media reference;
          it does not copy the media file into the dashboard. The conversation
          history is retained in the private dashboard until it is removed.
        </p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">
          Cookies and analytics
        </h2>
        <p>
          This site uses the Google tag to measure how visitors find the site
          and whether our advertising works. This may set cookies in your
          browser. You can block or clear cookies in your browser settings at
          any time; the site works fine without them.
        </p>
      </section>

      <section className="space-y-3 text-slate-700">
        <h2 className="text-xl font-semibold text-brand">Your choices</h2>
        <p>
          You can ask at any time to see the details Joanson holds about you, have
          them corrected, or have them deleted.{" "}
          <Link
            href="/contact"
            className="font-semibold text-brand hover:underline"
          >
            Contact Joanson
          </Link>{" "}
          and Joanson will help you resolve it.
        </p>
      </section>
    </div>
  );
}
