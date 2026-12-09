import { pageMetadata } from '@/lib/seo';
import type { Metadata } from "next";
import Link from "next/link";
import { buildWhatsAppLink } from "@/config/site";
import { getSiteSettings } from "@/lib/siteData";
import { Chat, Mobile } from "@/components/icons";
export const metadata: Metadata = pageMetadata({
  title: "Contact Me in Jamaica",
  description:
    "Contact Joanson “Joey” Baptiste James for financial guidance in Jamaica. Call me, message me on WhatsApp or start a conversation.",
  alternates: { canonical: "/contact" },
});
export default async function ContactPage() {
  const settings = await getSiteSettings();
  const number = "18763195639";
  const display =
    number.length === 11 && number.startsWith("1")
      ? `+1 ${number.slice(1, 4)} ${number.slice(4, 7)} ${number.slice(7)}`
      : `+${number}`;
  const methods = [
    {
      label: "WhatsApp",
      value: "Send a message",
      href: buildWhatsAppLink(
        settings.whatsappNumber,
        "Hi Joanson, I've come across your website, and I'd like to discuss my financial goals with you.",
      ),
      icon: Chat,
      external: true,
    },
    {
      label: "Phone",
      value: display,
      href: `tel:+${number}`,
      icon: Mobile,
      external: false,
    },
  ];
  return (
    <div className="space-y-10">
      <header>
        <h1 className="mt-4 text-4xl font-semibold text-brand">
          What would you like help working out?
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-600">
          Call me, send a WhatsApp message or use the form to tell me what is on your mind. I am not available from sunset on Friday to sunset on Saturday.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {methods.map((m) => (
          <a
            key={m.label}
            href={m.href}
            target={m.external ? "_blank" : undefined}
            rel={m.external ? "noopener noreferrer" : undefined}
            className="flex items-center gap-4 border border-slate-200 bg-white p-6 hover:bg-slate-100"
          >
            <m.icon className="h-7 w-7 text-brand" />
            <span>
              <span className="block text-sm text-slate-500">{m.label}</span>
              <span className="mt-1 block font-semibold text-brand">
                {m.value}
              </span>
            </span>
          </a>
        ))}
      </div>
      <Link href="/book" className="button-primary">
        Start a conversation <span aria-hidden>↗</span>
      </Link>
    </div>
  );
}
