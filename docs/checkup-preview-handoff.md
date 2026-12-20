# Coverage & Wealth Checkup preview

Production is unchanged. Do not merge this branch into main or publish the quiz until Joanson has tested it and explicitly approved it.

## Decisions and scope

- Source: `C:/Users/joeyb/Claude/Coverage-Checkup-Website-Handoff.md`.
- Branch: `codex/coverage-checkup-preview`, based on main `b6437a8`.
- Eleven screens, branches A to D, supplied results copy, budget brackets and whole-dollar custom amounts.
- Results are gated on the signed receiver confirming the same Request ID. No simulated saves or public read endpoint.
- Dedicated site setting `checkupWhatsappNumber` defaults to 18762109898, confirmed by Joanson. Normal website WhatsApp remains 18763120015.
- The page is unlinked, noindex/nofollow and absent from the sitemap. No conversion event is emitted by this feature, including tests.
- No WhatsApp questionnaire files or live Apps Script settings were changed.

## Receiver update for Joanson

The handoff reserves this step for Joanson. The live receiver has not been changed by this preview work.

1. Open the Prepared receiver link in `docs/booking-sheet.md`, signed in as joansonltd@gmail.com.
2. Keep all current live code, especially Bree V2's WhatsApp functions. Do not replace the entire live script with the repository copy, which also contains older unrelated receiver code.
3. Immediately below `if(data.entry==='WhatsApp alert') return sendWhatsAppAlert(data);` add:

   `if(data.entry==='Checkup lead'){lock.waitLock(10000);return saveCheckupLead(data);}`

4. Append the complete contents of `docs/checkup-receiver-additions.gs` to the bottom. Save.
5. Run `testCheckupLeadRow`. It creates Checkup Leads in Joanson Leads, with a Victor Lengham row marked Test and a GPT-ignore note. Delete nothing.
6. Manage deployments, edit the existing web app, select New version, Deploy. Keep the same /exec URL and secret. Do not choose New deployment.
7. Ensure the preview Vercel environment has the existing BOOKING_SHEET_WEBHOOK_URL and BOOKING_SHEET_WEBHOOK_SECRET. Never paste them into chat or commit them.
8. Complete branches A to D in the preview using Victor Lengham and test@example.com. Mark all those rows Test. Submit/retry the same request and check that only one row exists.
9. Select another tier on the results screen. The same row's Selected tier, Tier monthly and Tier daily cells should change. No other answers should change.
10. Check the WhatsApp message targets 876-210-9898 and includes the chosen tier, amount and reference. Do not send a test message.

Rollback the script by selecting its previous deployment version if needed. The production website does not use the new Checkup lead entry.

## Necessary receiver additions beyond the literal sample

The sample receiver ignored repeat IDs entirely, but results are shown after saving and visitors can then select another tier. The implementation updates only the three tier columns on the existing row when the same ID and contact details are received. This records later selections without duplicate rows. It also preserves both exact consent texts in the Consent text cell, while their separate answers and consent version remain in their own columns.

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

Parser and API tests use synthetic data and mocked storage only. They do not create real leads. The standalone receiver is tested against a spreadsheet double for all 29 columns, literal text, numeric money cells, duplicate protection and tier updates. Live spreadsheet integration cannot be confirmed until the owner installs and deploys the receiver addition.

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
- The results screen, real spreadsheet writes and WhatsApp CTA still require a confirmed save after the owner deploys the receiver additions.

The final contact Back button returns directly to the budget screen, skipping the timed interstitial. This prevents a reduced-motion user from being immediately sent forward to contact again.
