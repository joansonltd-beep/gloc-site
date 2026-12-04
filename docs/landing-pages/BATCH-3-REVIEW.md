# Batch 3 review: Health insurance

Seven preview pages at /insurance/health-insurance/{18-to-25,26-to-35,36-to-45,46-to-55,56-to-65,66-or-older,all-ages}.

## Owner's revised direction

On December 4 the owner requested a focus on the Bulwark health plan, using the existing main Health section's wording. This supersedes the original Health carrier mix. The original supplied source remains in SOURCE-CONTENT.md; approved Health updates are reproducible from HEALTH-COPY-OVERRIDES.json through the importer.

The website describes Health Insurance without naming the agency. It uses the existing salary-deduction eligibility paragraph, membership options and Family/10-or-more WhatsApp messages. Each age page has an appropriate introduction; older visitors are asked to check entry/continuation requirements rather than promised admission.

All seven now show four medical-plan options. Benefit figures are transcribed from the supplied plan sheets and existing GroupHealthRates component. Premium amounts are omitted, with Message about premiums links instead. Family includes spouse/domestic partner and all children/stepchildren. Rate-sheet images and brochure files are not linked publicly.

The original Cancer Plus, AIDE, Total Woman and funeral-product cards have been replaced on Health pages only. Guardian Individual Health remains disabled globally, as previously requested.

Full benefit comparison includes doctor visit, dental, optical, labs/X-rays, prescription, major medical and group life. Payment/plan details preserve the existing waiting period, processing time, payment frequency, non-refundable policy and continuation wording. Benefit figures are a summary, subject to full terms.

## Photos

Seven real licensed photos,1800px landscape, with source URLs/licenses in src/lib/landing-photos.json. Duplicate checks against original site, prior14 landing images and intro passed.

Scene alternatives:3.2 pregnancy close-up without faces;3.5 office meeting rather than retirement celebration;3.6 mature Black couple outdoors, retirement status unverified;3.7 Black patient with doctor rather than family reception.

## Human Review: Cliché Check

Cliché Check: No flags in the newly written Health copy. Existing owner-approved salary-deduction wording is retained. The earlier original-source absolute promises and unsupported prostate-cancer ranking no longer appear on these revised pages.

## Validation

21-route data/form validation and TypeScript pass. Current rendered-copy crawl checks status200, noindex, complete current copy and no PDF links. Browser selection/mobile checks will be repeated for revised Health plan options before delivery. The existing signed spreadsheet receiver is unchanged.

Revised-plan checks complete:21renderedpages200/noindex/currentcopy/noPDFlinks; TypeScript and21routeformvalidationpass. BrowserOption4selectsHealthInsuranceOption4. Mobile390pxpagewidth375/table619inside335scrollregion; no pageoverflow. Existing21pageshavefourHealthoptionseach. Sourcebenefitfiguresretained; premiumamountsomitted. Earlier3.1/66+mobileandselectorchecksalsopassed.
