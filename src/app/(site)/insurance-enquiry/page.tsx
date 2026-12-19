import { redirect } from "next/navigation";
import type { Metadata } from "next";
import InsuranceEnquiry from "@/components/InsuranceEnquiry";
import { ageRanges, coverageGoals, enquiryChoice } from "@/lib/insurance-enquiry";

export const metadata: Metadata = {
  title: "Insurance enquiry",
  description: "Let’s talk about insurance options in Jamaica.",
  robots: { index: false, follow: true },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ age?: string; goal?: string }> }) {
  const { age, goal } = await searchParams;
  if(goal === "Guards Income Protector") redirect(`/protect/guards-income-protector?age=${encodeURIComponent(enquiryChoice(age,ageRanges))}&goal=${encodeURIComponent(goal)}`);
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold text-brand sm:text-4xl">Let’s talk</h1>
      <p className="mt-3 text-slate-600">Share a few details so we can review your insurance needs and what you would like help with.</p>
      <InsuranceEnquiry age={enquiryChoice(age, ageRanges)} goal={enquiryChoice(goal, coverageGoals)} />
    </div>
  );
}
