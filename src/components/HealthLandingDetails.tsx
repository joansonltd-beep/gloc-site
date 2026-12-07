const benefits = [
  ['Doctor visit','J$1,000','J$1,600','J$2,000','J$3,500'],
  ['Dental','J$15,000 shared with optical','J$10,000','J$15,000','J$20,000'],
  ['Optical','Included in the shared J$15,000','J$10,000','J$15,000','J$20,000'],
  ['Labs and X-rays','J$5,000 + major medical','J$7,000 + major medical','J$15,000 + major medical','J$20,000 + major medical'],
  ['Prescriptions','J$20,000','J$25,000','J$30,000','J$40,000'],
  ['Major medical','J$1,500,000','J$3,000,000','J$6,000,000','J$8,000,000'],
  ['Group life insurance','J$1,000,000','J$1,000,000','J$1,000,000','J$1,000,000'],
];
export function HealthMembershipOptions({onWhatsApp}:{onWhatsApp:()=>void}) {
  const link=(message:string)=>`https://wa.me/18763120015?text=${encodeURIComponent(message)}`;
  return <div className="health-membership-copy">
    <p>You can ask about this plan if you are arranging health insurance for the first time or want to add to insurance you already have.</p>
    <p>We have options for individuals, married couples including domestic partners, a parent and one child, and <a href={link('I am interested in getting Health insurance for my family.')} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp}>families</a>.</p>
    <p>Family options include your spouse or domestic partner and all your children or stepchildren.</p>
    <p>If you are seeking Health Insurance (Or what we call Health Cards) for 10 or more people, <a href={link('Hi, I am seeking information on getting health insurance for 10 or more people')} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp}>click here</a>.</p>
  </div>;
}
export function HealthAdditionalOptions({onWhatsApp}:{onWhatsApp:()=>void}) {
  const options=[
    ["Dependent life insurance","Ask about life insurance for your spouse and children."],
    ["Parental life insurance","Ask whether a parent or parent-in-law can be added."],
    ["Supplemental life insurance","Ask about adding more life insurance to your existing plan."],
    ["Critical illness insurance","Ask about a cash benefit for a qualifying serious diagnosis."],
  ];
  return <section className="landing-extra"><h3>Other insurance options to ask about</h3><p>These are separate options. Ask which are available to you and whether an extra premium applies.</p><dl className="health-additional-options">{options.map(([title,description])=><div key={title}><dt>{title}</dt><dd>{description} <a href={`https://wa.me/18763120015?text=${encodeURIComponent(`Hi Joanson, I would like to ask about ${title.toLowerCase()} alongside my health insurance.`)}`} target="_blank" rel="noopener noreferrer" onClick={onWhatsApp}>Find out more</a></dd></div>)}</dl></section>;
}
export function HealthBenefitsTable() {
  return <section className="landing-extra"><h3>Compare benefits</h3><p>The amounts below are a summary, not the full benefits schedule. Ask about limits, exclusions and claim requirements before choosing a plan.</p><div className="landing-table-scroll" role="region" aria-label="Health insurance benefits comparison" tabIndex={0}><table><caption>Benefits by plan option</caption><thead><tr><th scope="col">Benefit</th>{[1,2,3,4].map(option=><th scope="col" key={option}>Option {option}</th>)}</tr></thead><tbody>{benefits.map(([label,...amounts])=><tr key={label}><th scope="row">{label}</th>{amounts.map((amount,index)=><td key={index}>{amount}</td>)}</tr>)}</tbody></table></div><h3 className="health-how-title">How to use the plan</h3><p>Ask how to use eligible benefits for visits, tests, treatment and prescriptions, what you need to pay yourself, and which documents are needed for a claim.</p><details className="health-plan-terms"><summary>Payment and plan details</summary><ul><li>Major medical has a six-month waiting period.</li><li>Cards are processed within 7 to 10 business days after payment.</li><li>Premiums can be paid monthly, quarterly or annually.</li><li>The policy is non-refundable.</li><li>Members can maintain their policies if they leave their employer, subject to the plan’s terms.</li><li>Rates and benefits can change at each new policy year. The insurance provider may also change.</li></ul></details></section>;
}
export default function HealthLandingDetails({ pageId }: { pageId: string }) {
  if (pageId === "3.1") return <dl className="health-explainers">
    <div><dt>Deductible</dt><dd>The amount you pay towards eligible expenses before the plan starts paying the benefit that has a deductible.</dd></div>
    <div><dt>Co-pay</dt><dd>The part of an eligible bill you pay yourself when you use a benefit.</dd></div>
    <div><dt>Annual limit</dt><dd>The most the plan pays for a benefit or member in one policy year, as set out in its benefit schedule.</dd></div>
  </dl>;
  if (pageId === "3.2") return <section className="health-members" aria-labelledby="health-members-title"><h3 id="health-members-title">Membership options</h3><ul>{["Individual", "Couples*", "Parent and Child"].map(label => <li key={label}><svg viewBox="0 0 32 40" width="32" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="16" cy="9" r="6"/><path d="M4 37V28a12 12 0 0 1 24 0v9M10 26v11M22 26v11"/></svg><span>{label}</span></li>)}</ul><p>* Couples includes spouses and domestic partners.</p></section>;
  if (pageId === "3.5") return <section className="landing-extra"><h3>Planning the switch</h3><ol className="health-retirement-timeline"><li><h4>Before you retire</h4></li><li><h4>Retirement date</h4></li><li><h4>After</h4></li></ol></section>;
  return null;
}
