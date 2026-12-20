# Coverage & Wealth Review preview

Production is unchanged. Do not merge this branch into main or publish the quiz until Joanson has tested it and explicitly approved it.

## Decisions and scope

- Source: `C:/Users/joeyb/Claude/Coverage-Checkup-Website-Handoff.md`.
- Branch: `codex/coverage-checkup-preview`, based on main `b6437a8`.
- Twelve screens, branches A to D, income ranges after age, supplied results copy, budget brackets and whole-dollar custom amounts. Internal file/component names and Checkup Leads identifiers remain unchanged.
- Results are gated on the signed receiver confirming the same Request ID. No simulated saves or public read endpoint.
- Dedicated site setting `checkupWhatsappNumber` defaults to 18762109898, confirmed by Joanson. Normal website WhatsApp remains 18763120015.
- The page is unlinked, noindex/nofollow and absent from the sitemap. No conversion event is emitted by this feature, including tests.
- No WhatsApp questionnaire files, receiver secrets, permissions or Vercel settings were changed. The existing receiver was extended with the checkup handler after the owner confirmed browser access.

## Previous receiver activation — December 20, 2026

The existing Apps Script web app now runs version 15. Its endpoint, execute-as owner, access settings and secret are unchanged. Version 14 remains available for rollback. The original live source was preserved exactly apart from newline normalization, one new Checkup lead route after the WhatsApp lead route, and the appended functions in `docs/checkup-receiver-additions.gs`.

Do not replace the live script wholesale with `docs/booking-sheet.gs`: that repository baseline contains unrelated differences from the live receiver. In particular, the live version did not contain the WhatsApp alert route referenced by the original setup instructions. All existing live WhatsApp functions were preserved.

Vercel's Preview environment already contained both BOOKING_SHEET_WEBHOOK_URL and BOOKING_SHEET_WEBHOOK_SECRET. No environment values were revealed or changed.

The editor test succeeded, then all four deployed-preview branches saved successfully to the new **Checkup Leads** tab in the existing private Joanson™ Leads spreadsheet. Rows 2–6 are synthetic Victor Lengham tests and are marked Test with “TEST ONLY. GPT: ignore. Do not contact.” No real applicant information was used.

Branch A's tier change updated row 3 from Family Income Plan (J$18,000/J$600) to Mortgage Shield (J$9,000/J$300) with the same Request ID and no extra row. Branch C's typed budget is stored as the number 12345; the selected tier is separately stored as J$12,500 monthly and J$420 daily, as specified by the supplied rounding algorithm. Branches B and D saved their stacked answers in separate columns. Both consent answers, full consent wording, source parameters and unique Request IDs were verified by spreadsheet readback.

Each branch's results link targets 876-210-9898 and includes its selected tier, amount and reference. No WhatsApp message was sent. No Google Ads conversion is invoked by this feature.

This activates storage for the protected preview only; the production website does not include the quiz. Production publication still requires Joanson's explicit approval after testing.

## Review update: owner receiver step still required

The new route is `/review` on the same preview branch. Production `/checkup` and `/review` are not published. Find the quiz files on GitHub by selecting `codex/coverage-checkup-preview`, rather than `main`.

The owner's new handoff explicitly assigns the live Apps Script update to the owner. This update has therefore changed only the repository receiver copies, not the live script. Replace CHECKUP_HEADERS, saveCheckupLead and testCheckupLeadRow using `docs/checkup-receiver-additions.gs`, then save and deploy a new version of the existing web app. Retain the same URL, secret and every unrelated function. Existing version 15 currently stores only 29 columns and will not store the new income answer.

The supplied replacement is copied exactly into both receiver files. It appends Monthly income (before deductions) as column AD, after Request ID in AC, and leaves old records and column positions intact. The tests verify both new-tab creation and the 29-to-30-column migration.

The latest Coverage-Review-Everything.md replacement supersedes the earlier snippet. It retains tier updates on repeat Request IDs after matching phone and email, saves both consent texts, and preserves Test / GPT-ignore notes. CHECKUP_ID_COLUMN is fixed at 29 while income is appended at column 30. The tests confirm that changing a tier changes only its three cells, keeps income and Request ID, and creates no duplicate row.

After the owner deploys the receiver, complete the four preview paths and confirm income in AD. Use ranges for two runs and “I'd rather not say” for the others. Mark synthetic Victor Lengham rows Test / GPT: ignore / Do not contact. Do not delete real records. Production still requires the owner's explicit approval.

## Copy and operational review before production

The supplied copy is retained in the preview. These claims need confirmation or revision before production:

- No life insurance through work does not establish that someone has no personal insurance payout. The branch A follow-up currently makes that assumption.
- Having only an NHF card does not establish that every hospital cost will be paid privately. Public healthcare and other arrangements may apply.
- The smoking paragraph treats twelve months without smoking as a universal pricing change. Confirm the relevant insurer's actual rules.
- The health-condition paragraph says a condition does not rule someone out; insurers can decline an application. The footer explains this, but the paragraph is still categorical.
- The retirement tiers and named protection bundles are illustrative budget concepts, not actual quotes or a contribution calculated from income, target spending, fees and existing pension balances. The quiz does not collect enough information to calculate a financial gap.
- Confirm that the promised 24-month retention limit, deletion requests and optional marketing unsubscribe process are operational. This feature records consent; it does not add a marketing sender or an automatic retention/deletion job.
- The specified quiz has health and smoking questions but no employment, occupation, sex or exact DOB questions. It cannot determine eligibility or a premium. All supplied disclaimers remain visible.

[Human Review: Cliché Check]

- Flagged Phrase: "Every part of your financial life has a plan behind it."
  Tell / Habit: Broad absolute claim that goes beyond the information collected.
  Suggested Fix: "We can discuss how protection and retirement saving fit into your wider goals."
- Flagged Phrase: "Your family keeps a home and an income."
  Tell / Habit: Guaranteed-outcome wording, subject to eligibility and claim conditions.
  Suggested Fix: "We can discuss insurance intended to help your family with housing costs and income needs."

## Test status

Parser and API tests use synthetic data and mocked storage. The standalone receiver is tested against a spreadsheet double for all 30 columns, literal text, numeric money cells, duplicate protection and migration from the existing 29-column tab. Deployed preview integration is also verified against the real private spreadsheet with five clearly marked synthetic rows, as described above.

## Verified locally

- Optimized Next.js build completed successfully (128 routes).
- TypeScript and ESLint for all new feature files passed.
- Existing budget quote validation passed.
- Repository-wide ESLint has existing errors outside this feature. Those were not modified as part of this job.
- Browser testing completed the life, health, pension and full-checkup branches through contact.
- Mobile and desktop layouts checked. No desktop horizontal overflow; noindex/nofollow verified.
- Back preserved the custom amount and earlier choices. Nobody right now cleared other dependents.
- Stacked questions waited for both answers. Step 10 completed and focused step 11.
- Missing contact fields showed their specified validation errors.
- A synthetic local attempt with Victor Lengham correctly failed without receiver configuration, kept the answers and did not expose results. No lead was created and no conversion was sent.
- The deployed preview results screen, real spreadsheet writes for all four branches, tier updates without duplicates, typed numeric budget and WhatsApp CTA destination/message were subsequently verified on December 20, 2026.

The final contact Back button returns directly to the budget screen, skipping the timed interstitial. This prevents a reduced-motion user from being immediately sent forward to contact again.

## Review update verification

- Income is required and restricted server-side to the six exact supplied answers.
- Step 5 is income; branch questions are steps 6–8, health is 9, budget is 10, interstitial is 11 and contact is 12. Back from contact skips the interstitial and returns to budget.
- Income summary sentences appear only for A/D when income is disclosed. Currency stays J$ while words such as under/over use lower case. No substituted curly brackets are rendered.
- Exact wording changes and renamed health tiers feed both saved payloads and WhatsApp messages. The results CTA label is unchanged.
- The standalone receiver matches the new prompt exactly. All unrelated booking-sheet code is unchanged.
- Previous live integration evidence above applies to the old 11-step preview and version 15. New income-column live verification remains pending the owner's assigned receiver deployment.

[Human Review: Cliché Check]

- Flagged Phrase: "for until my youngest child finishes school"
  Tell / Habit: The supplied sentence inserts “for” before every answer, including answers starting with “until”.
  Suggested Fix: Use “until my youngest child finishes school” without the preceding “for” for that answer.
- Flagged Phrase: "You told me your family would need support for i'm not sure, help me work it out"
  Tell / Habit: The retained earlier summary inserts the uncertainty option into a duration sentence.
  Suggested Fix: Omit that duration sentence when the visitor chooses “I'm not sure, help me work it out”.

Validation commands: npm is unavailable in this host shell, so the same script targets were run directly with Node: ESLint, Next build --webpack and TypeScript. Feature/parser/API/receiver tests pass. Budget quote, quote request and WhatsApp receiver regression tests pass. Full lint retains 29 unrelated errors and 14 warnings. The existing booking-sheet regression test fails at its first saved assertion on both the previous commit and this update; all receiver code before CHECKUP_HEADERS is byte-for-byte unchanged.

Deployed preview bdf01d9 passed all four updated browser paths. A used J$150,000 to J$300,000; D used Under J$80,000; B/C used “I'd rather not say”. A/D showed the supplied income line; B/C omitted it. New title, 12-step progress, swapped wording, health plan names and WhatsApp Review message/destination were verified. No curly-bracket placeholders appeared in results. No WhatsApp message or Google Ads conversion was sent. Four new test rows 7–10 are marked Test with GPT-ignore / Do not contact notes. The current live receiver still has 29 columns, confirmed by metadata; no income-column save is claimed. The replacement receiver's 30-column writes and existing-tab migration passed isolated tests.

Local optimized build completed 128 routes; /review is present and /checkup is absent. TypeScript and scoped lint passed. Vercel preview deployment 13dDgrzhFtuF21qPsieaP23utEvq is Ready. Desktop layout checked. The attempted mobile viewport override remained 1280px, so this update's mobile layout was not verified at 390px. No layout CSS changed.

## Consolidated handoff correction

Source: `C:/Users/joeyb/Downloads/Coverage-Review-Everything.md`. The visitor-facing changes in sections 1–3 are already live at https://www.joansonbjames.com/review following the owner's explicit publication approval. They were not rebuilt or rewritten as new content. The corrected section-4 block now matches exactly in both `docs/checkup-receiver-additions.gs` and the appended portion of `docs/booking-sheet.gs`. All code before that block is unchanged.

Read-only inspection of the actual saved Apps Script editor on December 20 confirmed that it still lacks Monthly income (before deductions), CHECKUP_ID_COLUMN=29 and the /review editor-test source. It contains one earlier saveCheckupLead function with tier-update logic. Spreadsheet metadata still reports 29 columns. Therefore the supplied statement “I've already pasted the version below into the live script” could not be verified and conflicts with the observed saved source. The live script, deployment, properties and Bree/Zoe code were left untouched.

Part 1 remains the owner's step: replace only the old Checkup block with the corrected standalone file, save, run testCheckupLeadRow, then update the existing deployment to a new version with the same URL and secret. Confirm the new Test row has income in AD, then rerun the preview submissions and one tier selection. Current local receiver tests verify 30 columns, income, 29-column migration, old-client compatibility, same-row tier changes, contact matching, numeric money, both consent texts and Test notes. Live income storage remains unverified until that deployment is completed.

## Live receiver installed after explicit owner authorization

The owner subsequently asked “can you change it if you have the new code?” and supplied `Apps-Script-Install-for-Chat21.md`, which authorizes direct installation and redeployment. The prior pending-owner-step notes above are superseded by this verified result.

- Installed the exact supplied 4,580-character block in the actual live editor, preserving the complete unrelated source prefix. Editor readback matched the prepared source; installed block checksum matched the repository block. One Checkup dispatch and one handler remain. The existing live script has no WhatsApp alert route, so the existing dispatch after WhatsApp lead was retained rather than inventing or modifying Bree/Zoe functions.
- Saved, ran testCheckupLeadRow successfully, and updated the same web-app deployment to **version 16**, December 20, 2026, 1:42 AM Jamaica. URL, secret, permissions and owner unchanged. Version 15 remains available for rollback.
- Editor test row 11 is Test / GPT-ignore / Do not contact, with J$150,000 to J$300,000 in AD. Four actual live website paths A–D saved synthetic Victor Lengham rows 12–15. A and D store ranges; B/C store “I'd rather not say”. All five rows are marked Test / Do not contact and retained.
- A changed from Family Income Plan to Mortgage Shield on the same row and Request ID, with 9000 monthly and 300 daily; income retained and no duplicate appended.
- No website code, Vercel settings, secrets or WhatsApp questionnaire files changed. The existing live /review already sends income. Results WhatsApp messages still target 876-210-9898. No WhatsApp message or Ads conversion sent.
- Receiver unit/API tests, WhatsApp and budget-quote regressions passed; scoped lint passed; optimized 128-route build and TypeScript passed. Full lint retains 29 unrelated errors and 14 warnings. No functional integration blocker remains.
