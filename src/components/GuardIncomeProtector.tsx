import Link from "next/link";

export default function GuardIncomeProtector() {
  return <section className="insurance-guide landing-extra" aria-labelledby="guard-income-title">
    <h2 id="guard-income-title">Insurance for security guards</h2>
    <p>Working as a security officer? The Guards Income Protector (GIP) pays a fortnightly income while an injury covered by the policy keeps you off the job. It also pays toward medical bills from injuries, a lump sum for a covered critical illness, death benefits and a funeral grant. Health insurance is a separate plan you can add.</p>
    <p>Applications require the insurer&apos;s approval. Benefit limits and claim conditions must be checked before you choose a plan.</p>
    <Link className="button-text" href="/protect/guards-income-protector">See what GIP pays</Link>
  </section>;
}
