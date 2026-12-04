# Batch 3 review: Health insurance

Seven pages: /insurance/health-insurance/{18-to-25,26-to-35,36-to-45,46-to-55,56-to-65,66-or-older,all-ages}.

Preview only. Guardian Individual Health cards and brochure choices remain hidden until entry ages are confirmed. This leaves two visible cards on3.1–3.5, three on3.6, four on3.7. The source medical card is preserved in the data, behind the switch.

Shared template preserves the supplied content, with the owner's earlier approved Learn More, Start a conversation, advisor strip and Phone Number/WhatsApp-permission changes. Brochure requests use the existing Brochure Requests spreadsheet tab. No new provider or public brochure links.

Additional layout elements: plain-language deductible/co-pay/annual-limit strip on3.1; You/Partner/Child row on3.2; highlighted screening sentence on3.4; Before you retire/Retirement date/After timeline on3.5; Pays you labels on3.7. Its hidden medical card will be labelled Pays your medical bills if enabled.

The three explainer definitions are new copy requested by the layout brief. Definitions distinguish your share of an eligible bill from the plan's benefit maximum. Reference: Sagicor Jamaica Group Health FAQs, https://www.sagicor.com/-/media/jamaica-pdfs/group-health-insurance-frequently-asked-questions-faqs.pdf . These sources are review references, not visible links on the pages.

## Human Review: Cliché Check and copy accuracy

Supplied wording is preserved. These are flags for owner decision, not silent rewrites.

- Flagged Phrase: "An individual plan puts a limit on what an illness or injury can cost you."
  Tell / Habit: Overbroad financial promise; a benefit maximum does not cap all personal medical costs.
  Suggested Fix: "An individual plan can help pay eligible medical bills, subject to its limits and exclusions."
- Flagged Phrase: "If your health cover comes with your job, it ends with your job."
  Tell / Habit: Absolute claim. The same supplied copy discusses continuation and conversion options elsewhere.
  Suggested Fix: "Health insurance through work may end when you leave, so check its continuation options."
- Flagged Phrase: "Jamaica has the highest incidence of prostate cancer in the world for men over 50, according to Sagicor's Cancer Plus brochure."
  Tell / Habit: Specific comparative medical statistic, attributed to a brochure but not independently verified for current use.
  Suggested Fix: "A serious diagnosis can bring treatment costs and time away from work."
- Flagged Phrase: "Most people need some of both."
  Tell / Habit: Broad recommendation without individual assessment.
  Suggested Fix: "We can discuss which type fits your situation."
- With Guardian Individual Health hidden, the remaining cards describe cash/life benefits rather than comprehensive medical-expense insurance. The text distinguishes these, but the source still promises health-plan comparisons. Confirm medical offerings before approving publication.

## Verification

In progress. Photos and preview link will be recorded after checks.

## Photos and checks completed
- Seven new real licensed photographs, 1800px landscape. Sources/license URLs and scene notes are in src/lib/landing-photos.json. Duplicate checks against original site, earlier14 landing photographs and intro images passed.
- Scene alternatives:3.2 pregnancy close-up without faces;3.5 office meeting rather than retirement celebration;3.6 mature Black couple outdoors, exact ages/retirement status unverified;3.7 doctor with Black patient rather than family reception.
- All21 rendered routes returned200, noindex, complete current supplied copy, and noPDF links. Guardian Individual Health is absent from visible page copy and options.
- TypeScript and21-route data/form validation passed. Spreadsheet receiver tests passed, including explicit WhatsApp permission and duplicate suppression.
- Browser:3.1 Cancer Plus card correctly selects Sagicor Cancer Plus after hidden Guardian card filtering; permission checkbox is unticked. Mobile390px has no overflow, definition strip stacks,66+ copy18px and Call first.
