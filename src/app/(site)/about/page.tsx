import BrandTagline from "@/components/BrandTagline";
import { pageMetadata } from '@/lib/seo';
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import LearnMore from "@/components/LearnMore";
import { getAbout, getSiteSettings } from "@/lib/siteData";

export const metadata: Metadata = pageMetadata({
  title: "About Joanson | Financial Advisor Jamaica",
  description:
    "Meet Joanson “Joey” Baptiste James, a financial advisor serving Jamaica. Compare your insurance options with clear, practical guidance.",
  alternates: { canonical: "/about" },
});

export default async function AboutPage() {
  const [about, settings] = await Promise.all([getAbout(), getSiteSettings()]);
  const story = (about.story as PortableTextBlock[] | undefined) ?? null;
  const aboutPhoto = about.photoUrl ?? settings.headshotUrl;

  return (
    <div className="space-y-12">
      {/* Photo level/inline with the heading text. */}
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <header>
          <p className="text-sm font-medium text-accent-dark">
            <BrandTagline />
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-brand sm:text-4xl">
            Meet {settings.agentName}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-slate-600">{about.teaser}</p>
        </header>

        {aboutPhoto ? (
          <div className="relative mx-auto aspect-[4/5] w-60 overflow-hidden rounded-sm ring-1 ring-slate-200 md:mx-0">
            <Image
              src={aboutPhoto}
              alt={`${settings.agentName}, financial advisor in Jamaica`}
              fill
              sizes="(max-width: 768px) 240px, 240px"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>

      <div className="text-slate-700">
        <p className="mb-4 leading-relaxed">I am employed with Bulwark Insurance Agency, where I help clients understand their insurance options and choose what suits their needs.</p>
        <LearnMore>
          {story ? (
            <div className="space-y-4 leading-relaxed">
              <PortableText value={story} />
            </div>
          ) : (
            <div className="space-y-4">
              {about.storyParagraphs.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          )}
        </LearnMore>
      </div>
      <Link href="/book" className="button-primary">Start a conversation</Link>
    </div>
  );
}
