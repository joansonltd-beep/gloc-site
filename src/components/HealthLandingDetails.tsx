export default function HealthLandingDetails({ pageId }: { pageId: string }) {
  if (pageId === "3.1") return <dl className="health-explainers">
    <div><dt>Deductible</dt><dd>The amount you pay towards eligible expenses before the plan starts paying the benefit that has a deductible.</dd></div>
    <div><dt>Co-pay</dt><dd>The part of an eligible bill you pay yourself when you use a benefit.</dd></div>
    <div><dt>Annual limit</dt><dd>The most the plan pays for a benefit or member in one policy year, as set out in its benefit schedule.</dd></div>
  </dl>;
  if (pageId === "3.2") return <section className="health-members" aria-labelledby="health-members-title"><h3 id="health-members-title">Who is covered</h3><ul>{["You", "Partner", "Child"].map(label => <li key={label}><svg viewBox="0 0 32 40" width="32" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="16" cy="9" r="6"/><path d="M4 37V28a12 12 0 0 1 24 0v9M10 26v11M22 26v11"/></svg><span>{label}</span></li>)}</ul></section>;
  if (pageId === "3.5") return <section className="landing-extra"><h3>Planning the switch</h3><ol className="health-retirement-timeline"><li><h4>Before you retire</h4></li><li><h4>Retirement date</h4></li><li><h4>After</h4></li></ol></section>;
  return null;
}
