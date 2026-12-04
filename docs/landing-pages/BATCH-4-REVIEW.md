# Batch 4 review: Critical illness insurance

Seven preview pages under /insurance/critical-illness-insurance/, one for each existing age choice. Production receives only the separately approved intro edit; landing pages remain in preview.

## Layout and behavior

The supplied copy is preserved with the previously approved Learn More, Start a conversation, advisor-strip and phone/WhatsApp-permission changes. No premium amounts were added.

4.1 includes the requested Diagnosis / Claim / Cash explainer. 4.2 includes six person outlines on Family AIDE with You + up to 5. 4.3 includes the supplied monthly-costs formula. 4.4 highlights the screening sentence on Cancer Plus. 4.5 shows entry-age tags taken from each supplied card. 4.7 shows age-window tags and links the existing Critical Illness Costs calculator.

The requested link from4.6 to Life1.6 is omitted to honour the later selector-only navigation instruction. No new landing-page links are added to navigation or sitemap; noindex remains.

Fixed an importer problem: "all six plans above" and "all five plans above" now expand into real product choices, with duplicated carrier prefixes avoided. This repairs Life1.7 and Critical4.7; the same correction is retained in not-yet-enabled Retirement6.7 and Investments7.7 data. It does not enable those future routes.

The picker accepts both the old Critical illness cover value and the current Critical illness insurance label. Both map to the same type slug.

## Human Review: Cliché Check and accuracy

Original supplied copy remains unchanged pending owner decision:

- Flagged Phrase: "The gap is cash in hand the moment a diagnosis is confirmed."
  Tell / Habit: Absolute timing promise. A diagnosis is not itself confirmation that a claim has been accepted and paid.
  Suggested Fix: "The gap is money to help with expenses after a qualifying diagnosis and an accepted claim."
- Flagged Phrase: "the best plans"
  Tell / Habit: Subjective ranking without a stated comparison.
  Suggested Fix: "the plans that accept your age"
- Flagged Phrase: "Jamaica has the highest incidence of prostate cancer in the world for men over 50, according to Sagicor's Cancer Plus brochure."
  Tell / Habit: A precise comparative medical statistic attributed to the supplied brochure; not independently established as current here.
  Suggested Fix: "A serious diagnosis can bring treatment costs and time away from work."
- Flagged Phrase: "the broadest list while it remains open."
  Tell / Habit: Potentially valid within the three listed cards, but could read as a market-wide comparison.
  Suggested Fix: "30 listed conditions in one plan."
- The56–65 headline says plans are available, although individual card entry ages vary from60 to65. The prominent tags preserve the actual supplied limits. Eligibility must be checked at the visitor's exact age.

## Verification

In progress. Photo sources, scene alternatives, final checks and preview URL will be saved below.

## Completed photo and browser checks

Seven real licensed photos are saved, each1800px wide and landscape. Source URLs, licences, dimensions, hashes and scene notes are in src/lib/landing-photos.json. Final hashes and licence records were verified. Visual duplicate checks against existing site, earlier21 landing photos and intro passed.

Scene alternatives:4.3 shows one teenager;4.4 exact ages are unverified;4.5 an older adult and interracial partner rather than verified early60s couple;4.6 one older man reading digitally rather than a retired couple reading together.

All28 rendered pages returned200 with noindex and complete current copy. NoPDF links appeared. TypeScript,28-route form validation, brochure spreadsheet receiver and booking conversion checks passed.

Browser checks:4.7 exposes six real plan options plus Not sure and selecting Maximum Protector chooses the matching product;4.5 entry-age tags are60,60,64,65 and cards stack at390px with no page overflow;4.2 displays six person outlines and You + up to5. No new link between landing pages was added.

Additional copy flag for4.6: "Standalone critical illness plans close before66." The supplied library supports a statement about the plans in this comparison, rather than all plans in the market. Suggested fix: "The standalone critical illness plans in this comparison close before66." Original copy remains unchanged for review.

Final preview deployment succeeded for b0c0b57c5eddc4cf207ebf01eef1c1dbbcd7d2e4:
https://gloc-site-je2pu7ra8-gloc-s-projects1.vercel.app/insurance/critical-illness-insurance/26-to-35
