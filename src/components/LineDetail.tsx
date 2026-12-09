import Link from "next/link";
import GuardIncomeProtector from "./GuardIncomeProtector";
import { notFound } from "next/navigation";
import { LINE_DETAILS, CLUSTERS, type ClusterKey } from "@/lib/content";
import guides from "@/lib/insurance-guides.json";
import { SERVICE_FAQS } from "@/lib/serviceFaqs";
import InsurancePrograms from "@/components/InsurancePrograms";
import ConsultationLink from "@/components/ConsultationLink";
export default function LineDetail({clusterKey,slug}:{clusterKey:ClusterKey;slug:string}) {
 const detail=LINE_DETAILS.find(d=>d.clusterKey===clusterKey && d.slug===slug);
 if(!detail)notFound();
 const guide=guides[slug as keyof typeof guides];
 const cluster=CLUSTERS.find(c=>c.key===clusterKey)!;
 const tools:Record<string,[string,string]>={"life-insurance":["life-insurance","Life insurance needs calculator"],"critical-illness":["critical-illness","Critical illness cost explorer"],"pension-annuities":["retirement","Retirement savings calculator"],"investments-mutual-funds":["investment","Savings and investment projector"],"group-employee-benefits":["group-benefits","Group benefits enquiry"]};
 const tool=tools[slug];
 return <div className="space-y-10">
  <nav aria-label="Page location" className="text-sm text-slate-600"><Link href={`/${cluster.key}`} className="underline">{cluster.title}</Link><span aria-hidden> / </span>{detail.title}</nav>
  <header className="max-w-3xl"><h1 className="text-4xl font-semibold text-brand">{detail.title} in Jamaica</h1><p className="mt-4 text-lg leading-relaxed text-slate-600">{guide.intro}</p></header>
  <article className="insurance-guide">{guide.sections.map(section=><section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}{slug==='health'&&section.heading==='Using your health insurance'&&<>
    <p>Individual health insurance and salary-deduction arrangements are available to discuss. <a className="underline" href="/rates/health-rates-individual-2025-2026.pdf" target="_blank" rel="noopener noreferrer">View individual health insurance rates</a>.</p>
    <p>If you are employed and can pay through salary deduction, you and your coworkers can take advantage of discounted rates, subject to the plan’s entry requirements and acceptance. Options are available for you alone, you and your spouse or domestic partner <strong>OR</strong> one child, or you, your spouse or domestic partner, and your children or stepchildren.</p>
    <p><a className="underline" href="/rates/bulwark-health-rates-1-9-persons.png" target="_blank" rel="noopener noreferrer">View salary deduction rates for 1–9 people</a>.</p>
    <p>Arranging insurance for 10 or more people? <a className="underline" href="/rates/bulwark-health-rates-10-plus-persons.png" target="_blank" rel="noopener noreferrer">View the further discounted rates for groups of 10 or more</a>.</p>
  </>}</section>)}</article>
  {["health","critical-illness"].includes(slug)&&<GuardIncomeProtector/>}
  <section className="insurance-guide"><h2>Before choosing a plan</h2><ul className="list-disc space-y-3 pl-5">{guide.checks.map(point=><li key={point}>{point}</li>)}</ul></section>
  <div className="flex flex-wrap gap-x-8 gap-y-4">
  {tool&&<Link className="button-text" href={`/tools#${tool[0]}`}>{tool[1]} <span aria-hidden>→</span></Link>}
  {tool&&slug!=='group-employee-benefits'&&<ConsultationLink />}
  {slug==='life-insurance'&&<Link className="button-text" href="/tools#term-insurance">Term insurance enquiry <span aria-hidden>→</span></Link>}
  </div>
  <section className="max-w-3xl"><h2 className="text-2xl font-semibold text-brand">Your questions</h2>{(SERVICE_FAQS[slug]||[]).map(faq=><details key={faq.question} className="border-b border-slate-200 py-4"><summary className="cursor-pointer font-semibold text-brand">{faq.question}</summary><p className="mt-3 leading-relaxed text-slate-600">{faq.answer}</p>{faq.links&&<p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">{faq.links.map(l=><Link key={l.href} className="button-text" href={l.href}>{l.label} <span aria-hidden>→</span></Link>)}</p>}</details>)}</section>
  <section className="bg-brand-dark p-6 text-white sm:p-8"><h2 className="text-2xl font-semibold">Talk through your options</h2><p className="mt-3 max-w-2xl leading-relaxed">Bring your questions about {detail.title.toLowerCase()}. Let’s look at the differences and work through what to check before choosing insurance.</p><Link href="/book" className="button-gold mt-5">Start a conversation</Link></section>
 </div>;
}
