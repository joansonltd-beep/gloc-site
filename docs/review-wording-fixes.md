# Review wording fixes: preview change list

Scope: only the requested review wording and display changes. New branch `codex/review-wording-fixes`, based on main `cd3bfd3`. No production publication. Apps Script, sheet schema, saved fields, prices and WhatsApp destination/message are unchanged.

The braces below describe templates in this report. They do not appear on the website.

## Goal A: first paragraph

The opening sentence is unchanged: “You want to make sure the people who count on you are looked after if something happens to you.”

Old: “With an income of {income} a month, we'll start by working out how much your family would need to replace it for {raw duration}. You told me your family would need support for {raw duration}, and your biggest loan is {raw loan}.”

New: one support sentence, followed by one mapped loan sentence. Income is omitted when the visitor chooses “I'd rather not say”.

| Choice | Old insertion | New support sentence with income |
|---|---|---|
| About 3 years, to give them time to adjust | for about 3 years, to give them time to adjust | With an income of {income} a month, we'll start by working out how much your family would need to replace it for about 3 years. |
| About 5 years | for about 5 years, followed by the same duration again | With an income of {income} a month, we'll start by working out how much your family would need to replace it for about 5 years. |
| About 10 years | for about 10 years, followed by the same duration again | With an income of {income} a month, we'll start by working out how much your family would need to replace it for about 10 years. |
| Until my youngest child finishes school | for until my youngest child finishes school | With an income of {income} a month, we'll start by working out how much your family would need to replace it until your youngest child finishes school. |
| I'm not sure, help me work it out | Uncertainty sentence followed by “support for i'm not sure, help me work it out” | With an income of {income} a month, we'll work out together how long your family would need it replaced. |

Without income, the mapped support sentences are:

- “You told me your family would need support for about 3 years.”
- “You told me your family would need support for about 5 years.”
- “You told me your family would need support for about 10 years.”
- “You told me your family would need support until your youngest child finishes school.”
- “We'll work out together how long your family would need support.”

For the “until” choice, the extra “for” is omitted to avoid “for until”. No extra wording is added.

| Loan choice | Old | New |
|---|---|---|
| No major loans | your biggest loan is no major loans | You don't have any major loans. |
| Under J$5 million | your biggest loan is under J$5 million | Your biggest loan is under J$5 million. |
| J$5 million to J$15 million | your biggest loan is J$5 million to J$15 million | Your biggest loan is between J$5 million and J$15 million. |
| J$15 million to J$30 million | your biggest loan is J$15 million to J$30 million | Your biggest loan is between J$15 million and J$30 million. |
| Over J$30 million | your biggest loan is over J$30 million | Your biggest loan is over J$30 million. |

## Goal B: summary sentence

Template is unchanged: “You're looking at insurance for {who}, and your top priority is {priority}.” The preceding opening sentence is unchanged.

| Old insertion | New insertion |
|---|---|
| just me | you |
| me and my partner | you and your partner |
| me and my children | you and your children |
| my whole household | your whole household |
| my parents or an older relative | your parents or an older relative |
| all of the above | doctor visits, hospital stays and treatment overseas |

The other priority phrases already read correctly and remain identical: “doctor visits, tests and prescriptions”, “hospital stays and surgery”, “treatment overseas for serious illness”. They now use explicit mappings rather than raw-answer insertion.

## Goal C: summary paragraph

Old: “You want to build income for when you stop working. You're {age}, aiming to retire {raw retirement choice}, and you're planning for {raw lifestyle choice}.”

New when a retirement age is chosen: “You want to build income for when you stop working. You're {age}, {retirement part}, and you're planning for {lifestyle}.”

New when no retirement age is chosen: “You're {age} and you haven't picked a retirement age yet. You're planning for {lifestyle}.”

| Old retirement insertion | New retirement part |
|---|---|
| aiming to retire before 55 | aiming to retire before 55 (unchanged output, explicit mapping) |
| aiming to retire 55 to 59 | aiming to retire between 55 and 59 |
| aiming to retire 60 to 64 | aiming to retire between 60 and 64 |
| aiming to retire 65 or later | aiming to retire at 65 or later |
| aiming to retire i haven't thought about it yet | Separate no-retirement-age sentence above |

| Old lifestyle insertion | New lifestyle insertion |
|---|---|
| covering the basics: bills, food and medication | the basics: bills, food and medication |
| living about the way i live now | a retirement that lets you live about the way you live now |
| travel, helping family and doing more | travel, helping family and doing more (unchanged output, explicit mapping) |
| i want to retire early and keep working on my own terms | retiring early and working on your own terms |

Age ranges, income ranges and Goal D's bill-duration ranges now use explicit phrase mappings too. Their visible wording is unchanged. Raw saved answers remain unchanged.

## Other changed lines

| Location | Old | New |
|---|---|---|
| Step 11 heading | Calculating your custom protection & pension gap... | Putting your options together... |
| Step 11 checklist | Reviewing who depends on you / Matching your answers to plan types / Fitting options to your budget, with ticking states | Removed. The existing short pause and insight paragraph remain. |
| Results CTA | Lock In My Free 15-Min Coverage Review | Book My Free Review |
| A Recommended, opening sentence | Your family keeps a home and an income. | Your family would have money for the home and day-to-day bills. |
| D Comprehensive | Every part of your financial life has a plan behind it. | Your family, your health and your retirement each have their own plan. |
| Important information footer | An insurer may offer cover on different terms | An insurer may offer insurance on different terms |
| Price disclaimer placement | Once in the summary and once inside each of three plans | Once, directly under the three plans. Exact disclaimer wording unchanged. |

All remaining words in the two plan descriptions and footer are unchanged. The pre-filled WhatsApp message is unchanged.

## Suggestions only: not changed

- “At the moment, your family would have no life insurance payout to fall back on.” No insurance through work does not establish that someone has no personal policy.
- “Right now, a hospital stay or surgery would come out of your own pocket.” Having an NHF card alone does not establish that all treatment would be privately paid.
- “I'll show you how that changes if you stop for 12 months.” Insurers' smoking definitions and pricing rules may differ.
- “A health condition doesn't rule you out.” An insurer can decline an application.
- “If something happens to you, your home is paid for.” The Essential plan wording may read as an unconditional outcome.

[Human Review: Cliché Check]

- Flagged Phrase: “If something happens to you, your home is paid for.”
  Tell / Habit: Guaranteed-outcome wording beyond the information collected.
  Suggested Fix: “If an eligible claim is accepted, the benefit could help repay your loan.”
- Flagged Phrase: “your family is looked after if the worst happens.”
  Tell / Habit: Vague reassurance.
  Suggested Fix: “life insurance may help your family with expenses after your death, subject to the policy terms.”

These suggestions were not applied.

## Verification and synthetic test references

Preview: https://gloc-site-git-codex-review-wording-fixes-gloc-s-projects1.vercel.app/review

Vercel deployment GSPtUcTsvm1UjtnVbZG5VPbPU1cy succeeded for commit fea465b. Main remains cd3bfd3; no production publication or merge occurred.

The optimized Next.js build (128 routes), TypeScript, scoped lint and feature/API/receiver tests passed. Repository-wide ESLint was run and still reports 29 existing errors and 14 warnings outside this change. npm is unavailable in the shell, so the same script targets were run directly through Node.

All four browser paths were completed using fictional Victor Lengham, test@example.com and the existing fictional test number. No real leads were submitted. No WhatsApp message was sent and no conversion was emitted. Each result was read for grammar. The pause heading is updated, the ticking checklist is absent, the CTA uses the new label, the disclaimer occurs exactly once and its DOM position is directly after the plans, outside the plan cards. The WhatsApp destination and pre-filled message remain unchanged.

References for removing only these synthetic test rows if desired:

| Goal | Reference | Full Request ID |
|---|---|---|
| A | 10869E15 | 10869e15-376c-4791-a40d-c6e7a67fb7ef |
| B | F79103E8 | f79103e8-3860-4b68-96e3-f4e53effc2aa |
| C | 9ECB7067 | 9ecb7067-a03f-4d1e-8b4b-690ec198d5a1 |
| D | CAE5D8AB | cae5d8ab-2a23-41b0-9a35-dd03483556ac |

Apps Script, sheet layout/schema, storage fields and WhatsApp settings were not edited. Only the requested wording/display changes are in this branch.

Owner follow-up: removed “coverage review” from the CTA. Final label is “Book My Free Review”. The Coverage & Wealth Review page name and pre-filled WhatsApp message remain unchanged.

Owner follow-up: removed the repeated question-screen line “Your answers stay private. I never sell your information.” All consent fields and privacy disclosures remain unchanged.
