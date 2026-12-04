import Link from "next/link";

export function remainingAgeTag(pageId:string,text:string) {
  if(!["5.4","5.7","9.4"].includes(pageId))return null;
  const range=text.match(/(?:Ages|Entry) (\d+ to \d+)/i)?.[1];
  if(range)return `Ages ${range}`;
  const age=text.match(/(?:Entry|Open) to (\d+)/i)?.[1];
  return age?`Open to age ${age}`:"Ask about eligibility";
}
export function FamilyAccidentBenefits(){return <dl className="landing-mini-facts"><div><dt>Spouse</dt><dd>50% of most benefits</dd></div><div><dt>Child</dt><dd>10% of most benefits</dd></div><div><dt>Ambulance</dt><dd>100%</dd></div></dl>;}
export default function RemainingLandingDetails({pageId}:{pageId:string}) {
  const tool:Record<string,[string,string]>={"6.1":["retirement","Retirement Savings calculator"],"6.3":["retirement","Retirement Savings calculator"],"7.1":["investment","Savings and Investment Growth calculator"],"7.2":["education","Education Savings calculator"]};
  if(tool[pageId])return <Link className="landing-related" href={`/tools#${tool[pageId][0]}`}>{tool[pageId][1]}</Link>;
  if(pageId==="5.1")return <ul className="landing-feature-strip">{["Weekly income","Hospital stay","Permanent injury"].map(label=><li key={label}><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/></svg><span>{label}</span></li>)}</ul>;
  if(pageId==="6.5")return <ol className="landing-feature-strip"><li>Lump sum</li><li>Monthly income</li></ol>;
  if(pageId==="7.3")return <div className="landing-split-bar" role="img" aria-label="Illustrative comparison of investment funds and fixed-period interest rates"><span>Investment funds</span><span>Fixed-period interest rate</span></div>;
  if(pageId==="8.1")return <section className="landing-extra"><h3>What you’ll need for a quote</h3><ul className="landing-quote-list"><li>Number of staff</li><li>Ages</li><li>Salaries</li></ul></section>;
  if(pageId==="9.5")return <section className="landing-extra"><h3>Retirement checklist</h3><ol className="health-retirement-timeline"><li>Before retirement</li><li>At retirement</li><li>After retirement</li></ol></section>;
  return null;
}
