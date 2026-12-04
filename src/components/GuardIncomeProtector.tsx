import Link from "next/link";

export default function GuardIncomeProtector() {
  return <section className="insurance-guide landing-extra" aria-labelledby="guard-income-title">
    <h2 id="guard-income-title">Insurance for security guards</h2>
    <p>Working as a security guard? Ask about Bulwark’s Guard Income Protector. The plan offers income-replacement benefits when a disability meets the policy’s conditions, alongside accidental medical expense reimbursement and critical illness benefits.</p>
    <p>Plan options also include benefits for accidental death, permanent total disablement, natural death and a funeral grant. Health insurance is an additional option to discuss; it is separate from reimbursement for accident-related medical expenses.</p>
    <p>Applications require the insurer’s approval. Eligibility, benefit limits, waiting periods and claim conditions must be checked before you choose a plan.</p>
    <Link className="button-text" href="/book?interest=guard-income-protector">Talk about my options</Link>
  </section>;
}
