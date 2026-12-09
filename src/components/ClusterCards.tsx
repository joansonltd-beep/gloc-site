import Link from "next/link";
import { LineIcon } from "@/components/icons";
import type { ClusterData } from "@/lib/siteData";
const icons: Record<string, string> = {
  protect: "family-tropical",
  grow: "retirement-portrait",
  business: "homepage-team",
};
export default function ClusterCards({
  clusters,
}: {
  clusters: ClusterData[];
}) {
  const framing:Record<string,{title:string;body:string}>={protect:{title:"The people who count on you",body:"Think through the responsibilities you carry and what you would want in place for your family."},grow:{title:"Life after the payslip",body:"Work through the life you want after work and the arrangements that could help fund it."},business:{title:"The people behind your business",body:"Discuss health and life benefits that make sense for your team and what the business can maintain."}};
  return (
    <section
      id="explore"
      className="home-section scroll-mt-28"
      aria-labelledby="explore-title"
    >
      <div className="section-heading">
        <div>
          <h2 id="explore-title">What would you like to put in place?</h2>
        </div>
      </div>
      <div className="planning-grid">
        {clusters.map(c => (
          <Link key={c.key} href={`/${c.key}`} className="planning-card">
            <div className="planning-card-top">
              <LineIcon
                slug={icons[c.key]}
                className="aspect-[4/3] h-auto w-full"
              />
            </div>
            <h3>{framing[c.key]?.title ?? c.title}</h3>
            <p>{framing[c.key]?.body ?? c.intent}</p>
            <span className="planning-card-link">Let’s work through the options <span aria-hidden>→</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
