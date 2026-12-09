# Insurance landing pages checkpoint

Owner request: build63 pages in batches of7. Preview only. Never push this branch to main without explicit approval.

Branch: codex/insurance-landing-pages. Batches1–2: Life pages1.1–1.7 and Term pages2.1–2.7.

## Owner-approved copy exceptions
- Remove Get the brochure beside hero Learn More; retain brochure section and mobile access.
- Why plan this with Joanson strip focuses on a patient, educational conversation with a Financial Advisor, goals, suitability and the reason for a recommendation. Carrier names removed from this strip.
- Brochure form uses Phone Number, with optional unticked WhatsApp permission. Permission is saved explicitly in the visible Consent cell and full record.
- Main hero CTA reads Learn More on all pages; its page-specific WhatsApp destination is retained.
- Keep the supplied wording otherwise exact.
- Replace free financial assessment wording with Start a conversation.
- Replace premium quotations with WhatsApp CTAs. Benefit sums are retained.

## Prepared
- One JSON content file preserves all63 source entries; 14 Life and Term routes enabled.
- Reusable template, noindex metadata, cards, product preselection, brochure intake, tracking after confirmed save.
- Brochure requests go to Brochure Requests tab in existing Joanson™ Leads spreadsheet via existing signed Apps Script connection. Bookings retain Leads tab. No fake DOB or employment answers.
- Homepage maps enabled Life and Term pages; other choices retain original enquiry route until their batch exists.
- New licensed photographs with sources: src/lib/landing-photos.json.
- Owner now requests homepage brand sequence match /book; five preceding photos advance every800ms. Updated on preview branch only.

## Batch2 status
- All14 routes return200, noindex and exact current data copy.
- TypeScript, brochure and booking receiver tests pass.
- Browser checked mobile comparison table.
- Batch2 photos are new, real and unique; sources and alternatives recorded.
- JN table missing ages use owner-approved Ask about eligibility.
- Initial batch2 preview built: https://gloc-site-bgb6m1woj-gloc-s-projects1.vercel.app/insurance/term-insurance/26-to-35
- End-to-end2.3brochure save confirmed: JN Life Term Series, type term-insurance, page2.3 and WhatsApp permission not given. Synthetic test row cleared.
- Desktop full-bleed width fix verified locally: clientWidth and scrollWidth both1605. Pending final CSS preview deployment.

## Batch1 verification history
- TypeScript, seven-route crawl, noindex, brochure validation and existing booking/conversion checks passed.
- Mobile product preselection was checked successfully.
- First preview build succeeded: https://gloc-site-ejqk3ue7p-gloc-s-projects1.vercel.app/insurance/life-insurance/26-to-35
- Learn More revision built successfully: https://gloc-site-ixzx9pjb0-gloc-s-projects1.vercel.app/insurance/life-insurance/26-to-35
- Code commit: f736b95cd1b03c64119db3d57b9bda2676a93c46. Production remains1428733.
- Cliché check applies to website content only, not assistant conversation. Preserve owner-supplied website copy.
- End-to-end brochure save verified from deployed preview e4c6617. Product, page ID, UTM source, consent and full JSON confirmed in spreadsheet, then synthetic test row cleared. Preview requires Vercel sign-in.
- Updated preview: https://gloc-site-ay775i6jg-gloc-s-projects1.vercel.app/insurance/life-insurance/18-to-25
- Spreadsheet ID1PuUJ1wFUy8cfidoshdLP6NSEczBX2GdO9-nKUABnd_s; Brochure Requests sheetId207364891; headersB5:O5, dataB6:O, request IDN, fullJSONO(hidden).
- Existing Apps Script receiver updated toVersion2, same deployment URL and secret. Booking behavior regression tests pass.

## Deferred shared work
- Header/footer rotating Financial Advisor tagline, global WhatsApp destination18762109898, /book Financial Advisor wording, private document relocation are not yet changed in batch1.
- Subsequent batches3–9 enable the remaining49 routes and each page-specific table/graphic.
- Related link on1.3 now points to2.3.

## Source limitations
- Some supplied cards have fewer than3 benefits, or no individual age line / Why it fits. Preserve original copy rather than inventing facts.
- Photo scene substitutions1.3,1.5,1.6,1.7 are documented in landing-photos.json.
- No product facts have been independently reverified; provided copy is preserved, not endorsed as carrier-confirmed.

Source documents are preserved in REQUEST.md and SOURCE-CONTENT.md, outside public assets.

## Latest owner steering
- Remove early Get the brochure button beside Learn More in every landing hero; brochure section and mobile bar remain.
- Homepage Joanson/Jamaica sequence matches /book, including cycling services and lasting LifeTM. Five photo starts are800ms apart, followed by drawing at4000ms. Book remains6350ms; home ends10350ms.
- Local preview http://localhost:3264/?introPreview=1; server now launched with INTRO_PREVIEW=1 for manual replay only. Production flag unchanged.
- TypeScript passed. Browser verified home photo delays0/.8/1.6/2.4/3.2seconds, brand starts4seconds, page reveals after intro; landing hero contains only Learn More.

- Final code preview deployment succeeded for022c176: https://gloc-site-neh4i1r9k-gloc-s-projects1.vercel.app . Includes width fix, removed early brochure button and faster matching homepage intro. Production unchanged.

## Selector-only navigation
- Owner requests new landing pages only through homepage selector. Removed cross-links from Life1.3 toTerm2.3 andTerm2.6 toLife1.6. No header/footer/catalogue links or sitemap entries exist for these landing routes. Existing noindex retained. URLs remain directly accessible if known/shared; this is navigation visibility, not authentication.
- TypeScript and14-route landing validation passed.

## Header tagline loop
- Owner requests header Your Advisor for with same six services as intro. Header-only cycle prop; footer/About unchanged. Critical Illness, Health, Pensions, Financial Planning, Group Cover1600ms each; LifeTM4000ms, repeat. Muted readable service colors; Advisor matches goldLife. Soft300ms upward fade. Longest phrase reserves width; reduced motion staticLifeTM; screen reader gets static tagline.
- TypeScript passed. Local browser saw Pensions thenLifeTM, width unchanged179.53px and no page overflow. Preview branch only.

- Owner requested slightly larger headerTM; increased from.65em to.85em. Opening local homepage intro replay.

- Loading photo slides now include Your Advisor for in same font and size as each service. Removed brand-slide bottom signoff and its width-measuring effect. Jamaica/logo/name drawing timing retained for home and/book. TypeScript passed; browser confirmed prefix and absent signoff. Local preview reopened. Production unchanged.

- Photo slide line breaks updated per owner: Your Advisor / for / product, each on its own line. Existing font and sizing preserved.

- Loading photo product names use established intro/header colour families: Life gold, Health blue, Critical Illness coral, Pension/Retirement purple, Group mint. Prefix remains white. Line breaks preserved. Preview only.

- Advisor on each photo slide now matches that slide's product colour; Your and for remain white. Preview only.

- Owner requested Joanson sequence a touch faster: drawing shortened500ms (coast/logo3200ms, parishes2900ms), flag/colour reveal and page exit500ms earlier. Photo timing unchanged800ms. Home9850ms total, book5850ms. Preview only.

- Owner clarified Advisor alwaysLife gold; set every photo prefixAdvisor tointro-product-life. Health photo replaced with Francisco Venancio2018Angola consultation: Black clinician andBlack patient, UnsplashM4Xloxsg0Gw/photo1536064479547-7ee40b74b807, freeUnsplashLicense. Sourcecreditsupdated. Mobilecontainkeepsbothpeoplevisible. CandidateAsianpatientneverused. Previewonly.

## Live header and intro release, December 4
- Owner explicitly authorised publication of header/loading edits while landing-page work resumes in preview.
- Isolated release worktree ../gloc-header-intro-release, branchcodex/header-intro-release, based onproduction1428733. Only6header/intro/credit/asset files copied; landing routes, homepage picker changes and new form code excluded.
- Production commitf255dd5. Vercel status success. Live browser confirmed photo prefixYourAdvisor/for, goldAdvisor, absentdrawingbottomtagline and cyclingheader. Header midpointdifference0.004px/nooverflow checkedlocally. Bookingconversionregression passed.
- Landingpreviewbranch retains21routesinprogress; latestcompletedbatch2, thirdbatchHealth pendingphotosandverification. GuardianIndividualHealth remainsflaggedoff.

## Batch3 completed
- Health3.1–3.7 implemented;21of63routes now enabled in preview. Added requested explainers/member row/retirement timeline/screening highlight/cash labels. Guardian Individual Health remainshidden.
- Sevennewlicensedrealphotos with documentedscenesubstitutions; duplicatechecks passed. NoPDFlinksvisible. No new crosslinks tolandingroutes, soselector-only discoveryretained.
- All21localrenderedroutes200/noindex/currentdataCopychecked. TS,21route/formvalidation,brochureSheettestspass. Mobile390pxnooverflow,66+18px/Callfirst; cardselectionafterhiddenfilterworks.
- Sourcecopyaccuracy/clichéflags inBATCH-3-REVIEW.md. Waitingfinalpreviewdeployment. Productionstillisolatedf255dd5, no landingpagespublished.

- FinalHealthassets/code saved remotely ince4e823c58f27f47d8b8271c5c7cdf098c03c8c6; awaitingVercelpreview. BrowserhomepageHealthselector26to35 navigatedcorrectly. Livef255dd5confirmed separately,landingpagesnotlive.

## Healthfocusrevision
- Owner nowrequestsBulwarkhealthplanfocususingexistingHealthsectionwording. Overridesoriginal3.1–3.7carriermix. Salarydeductionparagraph/membership/familyand10plusWA/benefits/termscopiedfromgloc-health-ratesGroupHealthRates.tsx. Noagencynamepublic, no premiumamounts; fourmedicaloptionswithMessageaboutpremiums. OriginalcopyretainedSOURCE-CONTENT, newreproducibleHEALTH-COPY-OVERRIDES.jsonappliedbyimporter. Oldcritical/lifeproductcardsremovedfromHealthonly. Age-specificeligibilitycarefulforretirees. Testinginprogress.

- RevisedHealthcheckscomplete:21routedata/formsandTSandrenderedcopypass. BrowserOption4preselectworks;mobilecomparison619pxscrollsinside335pxregion,page375pxvs390viewport. NoPDFlinks/publicratesheetlinks. ExistingSheetconnectioncompatiblewithnewoptionnames. Finalpreviewbuildpending.

- Final revised Health preview deployment succeeded377093b5764beef131f0ed4c5d70c8daa5f7302e: https://gloc-site-354omc712-gloc-s-projects1.vercel.app/insurance/health-insurance/26-to-35 . Regeneration tested with no Git diff.21of63 readyforreview, remaining42 pages/6batches. Mainproductionf255dd5onlyheader/intro; Healthandotherlandingroutesremainpreview.

## December 4 intro adjustment and batch4
- Owner requested photo-prefix removal and restoration of looping Your Advisor for under the Joanson drawing, on home/book. Reuses BrandTagline with intro timing800ms each/1800msLifeTM, repeats instead of stopping. Page exit timing remains unchanged5850ms drawing sequence. Intro ends at whichever word is active. Header timing unchanged.
- Live isolated commit6acbe48, only3intro/headercomponent/CSSfiles fromproductionf255dd5. Verceldeployment succeeded. Localbrowser verifieddrawingtagline; live/bookpageopens. No landingpagespublished.
- CriticalIllnessbatch4.1–4.7codebuilt. Sourcecopyflags inBATCH-4-REVIEW.md.28routesenabledinpreview; photoassetreviewpending.
- FixedCriticalpickerlabelalias and all-six/all-five productoptionexpansion. Life1.7fixed; future6.7/7.7dataalsofixedbutroutesnotenabled.28route/formvalidationandTSpass.

## Batch4 completed
- Critical4.1–4.7 completed;28of63 routes inpreview. Sevenfinallicensedrealphotos1800pxlandscape/hash/licencerecordsverified. Duplicatevisualcheckspassed;scenesubstitutionsrecordedBATCH-4-REVIEW.
- All28renderedpages200/noindex/currentcopy/noPDFlinks. TS,28route/formvalidation,brochureSheetandbookingconversiontests pass. Browser4.7sixproducts/selection,4.5age60/60/64/65tags/mobile390singlecolumn/nooverflow,4.2sixpersoniconrowpassed.
- Sourcewordingflagsretainedforownerreview. NoLife1.6crosslinkfrom4.6dueselector-onlyinstruction. Remaining35pages/5batches.
- Finalpreviewdeploymentpending. Production6acbe48hasintrochangeonly;alllandingpagesremainpreview.

## Final Batch4 checkpoint
- Completed code/assets commit b0c0b57c5eddc4cf207ebf01eef1c1dbbcd7d2e4 deployed successfully to https://gloc-site-je2pu7ra8-gloc-s-projects1.vercel.app . Example /insurance/critical-illness-insurance/26-to-35 .
-28of63 landing pages ready for review. Next batch5 is seven Personal Accident pages. Remaining35 routes disabled until their batches. Batch4 source flags/photo substitutes in BATCH-4-REVIEW; all changed files in BATCH-4-FILES.
- Production main6acbe48 has restored looping Your Advisor for beneath drawing and no photo prefixes. Production retains no landing routes. Landing preview branch codex/insurance-landing-pages remains separate.
- Local dev still http://localhost:3264, INTRO_PREVIEW=1. Browser/photo checks completed before final build. No pending user permission or browser takeover.

- Owner requested selector copy only: heading Let's get you started. and age label I am. Updated Hero heading/form accessible name/label on landing preview branch; routing unchanged. No production request for this edit.

## Full rollout authorised, December 4
- Owner explicitly approved publishing all63 landing pages live, with one consolidated review document. Seven-at-a-time preview restriction is superseded. Preserve supplied copy except existing approved transformations and Health plan override.
- Latest headings: Let's get you started. / I am; Carrier and product options.
- All63routes nowenabled,63heroassets available.35remaininglayouts/links/icons/age tags/call ordering complete. Actualownerportraitbundled9.7; no duplicateportraitinitswhystrip.
- Let'sgo addsone-useintro=1 flag. Landingplaysbook/Jamaicaonlysequence,consumesflagpreservingUTM,refresh/directvisitdoesnotreplay. Localbrowserverifieddrawingdata-pagebook/nophotos/refreshnointro.
- WAdefaultchanged2109898, contactdirectcalls/JSONLDtelephone retained3195639. Footer/AboutstaticAdvisor wordingmatcheslaterownerbranding.13brochurePDFsmovedfrompublic/documents toprivate/documents (kepttracked; noSanityuploads).
- Cardselectionnowmatchesproduct/carrier safely; ambiguousmulti-productcardsselectNotSure ratherthanwrongproduct.9.7areasexplicitmapped. Premiumquotationleftin6.3removedandmessageCTAkept. Falsebrochure-on-sitephrasesreplacedwithplandetailsonrequest.
- Addeduncheckedemailpermissionasrequiredbyearlierall-formsinstruction;explicitnotgiveninSheetconsent/fullJSONwhenunticked. NoSpreadsheetreceiverchange.
- Localall63renderedroutes200/noindex/sourcecopy/noPDFlinks. TSand63route/formtestspass. Browsermobile9.6Call/Book/WAordering18px/nooverflow;9.7actualportrait/greenBook/areapreselect;5.2familybenefits;6.5incomegraphicverified.
- Remaining: consolidatedreviewPDF; finalproductionbuildandlivecrawl/formsavechecks. Originalbranchmain6acbe48 untilfullrollout.

- LatestownersteeringHealthblendwithhttps://www.bulwarkja.com/health-insurance/. Readsource:options1–3matchownerfigures,option4retainedfromownerconfirmedrates. Addedoriginalshortoverview/useinstructionsandseparateoptionaldependentlife,parentallife,supplementallife,criticalillnesstopics. NolinksawayfromsiteexceptownWA. SourceAdditionalHealth19–64and11illness/25dependantageclaimsNOTappliedtobaseplanbecauseunclearwhichseparateoption;recordinconsolidatedreview.

## Latest link update and publication
- All63 landing pages complete; consolidated11-page reviewPDF rendered/inspected and saved REVIEW-ALL-PAGES.pdf.
- Owner requested Talk about my options below every Get this brochure; sharedcard nowlinks /book. WhatsAppJoanson actions nowdisplay Whatsapp him now with nowunderlined. OthercustomCTA wording preserved.
- Commit87e2d1e pushedmainandpreview. TypeScriptand63route/formvalidationpassed.
- Vercelidentityverificationcompleted. Olderduplicatepromotioncancelled; newestmainproductionreleasequeued automatically. Actualpublicdomainverificationpending; donotassumepreviewstatusmeanslive.
- Liveverificationcomplete: production87e2d1e servesall63pages. Everyproductcard hasTalkaboutmyoptions linking/book directlyunderGetthisbrochure; allgenericWhatsAppactionsrenderWhatsapphimnow withnowunderlined. All63liveHTTPchecks passed. BrochurePDFURL404; bothQRratesheetPNGURLs200. TypeScript/bookingconversion/Sheetreceivertests passed. ConsolidatedreviewPDFcommitted77e27f0andpushedpreviewbranch. RemainingownerreviewitemsareinthePDF; no morelandingbatchesremain.

## Bulwark branding update
- Owner requested Advisor orange across branding and discreet About employment note. Sampled suppliedlogo dominantorangeRGB233,118,52/#e97634.
- Sharedstatic/cyclingtaglines, loadingcaption andbookingbrandwordupdated; Lifecoloursretained. Fixedmain/footerblacktextoverrides; browserconfirmedallthreeAboutpageAdvisorinstancesorange.
- About nowincludes P.S. I am employed with Bulwark Insurance Agency. outsidecollapsedbiography. TypeScriptpassed. Publishingrequestedsiteupdateunderexistingliveworkflow.

## Guarantee wording approved and corrected
- Owner approved guarantee-related review fixes, then clarified no insurance acceptance is guaranteed. Implemented unconditional-outcome replacements, insurer-approval conditions, removed guaranteed-issue/acceptance marketing promises, separated return/rate claims, qualified diagram labels.
- Reproducible GUARANTEE-COPY-OVERRIDES.json applied after Health overrides by importer. Original source preserved. Details/sources/resolved-review notes in GUARANTEE-CHANGES-APPLIED.md. TypeScript and63route/formvalidation passed. Pending production verification.
- Production e65ecde verified live: corrected mortgage wording present; all63 rendered page checks passed after guarantee/acceptance corrections. No benefit figures or product names changed.

## Concise review and photo text placement
- Owner clarified BulwarkemploymentbelongsinAboutbiography, notliteralP.S. Integratedparagraphbeforeexpandedstory; removedP.S.
- Owner requested textavoidpeopleinphotos. Sharedlandinghero nowplacescopybesidephotoondesktopandbelowonphones; photoandtextseparategridregions, nooverlay. Homepageexistingper-slideleft/rightcopy retained.
- Createdselectable-text3pagephoneformatreviewPDFandresponsiveHTMLinoutput/pdf/Joanson-Concise-Website-Review.*. Coverscompletedguaranteefixesandremainingproduct/age/tax/wording/photo/workflowdecisions. All3PDFrendersinspected,nooverlap/clipping. NoWordfilecreated.
- TypeScript,63localrenderedroutes and63route/formtests passed. Browserautomationnotavailablethisturn; noactualbrowserrenderofnewherolayoutclaimed. Publishingcurrentchangesunderexistingauthorisation.

## Security guard option
- Owner suppliedBulwarkGuardIncomeProtectorURLandrequestedHealth/CriticalIllnessplacement. Readprimarysourcehttps://www.bulwarkja.com/guard-income-protector/.
- AddedsharedGuardIncomeProtectorsectiontopublic/protect/healthand/protect/critical-illnessplusall14Health/CriticalIllnesslandingpages. Clearlysecurity-guard-specific, incomereplacement/accidentmedical/criticalillness/deathbenefits; additionalhealthseparated. Approval/eligibility/limits/claimconditionsqualified; nopremiumsorneweligibilityagesquoted. CTAinternal/book?interest=guard-income-protector, noexternalinsurerlink.
- TypeScript and63route/formtests passed. Newwebsitecopyclichécheck: noflags. Productionverificationpending.

## Supplied patch applied, 5 December 2026
- UserrequestedRunDownloads/joansonbjames-updates.patch. Inspectedall17101bytes/diffsandgitapplycheckpassed. Appliedsecurityheaders,perIPpublicformlimits,FinancialAdvisortaglineandmetadata/independentcopyedits,testupdates.
- AskedaboutconflictingoldQRrequirement;ownerexplicitlyconfirmedRemove them as the patch specifies. Movedbothpublic/ratesPNGstophysicallyprivate/rates; oldQRURLswill404.
- ExistingBulwarkorangecolour/biography,GuardIncomeProtectorand63landingroutesretained. Addedfocusedtests/public-rate-limit.mjs(cap/reset/bucketandIPseparation/hashedkeys/conflictretry/failopen). TypeScript,targetedESLint,anonymousfeedback,leaddesk,publicinsurance,bookingconversion,bookingSheet,brochureSheetandrate-limitcheckspassed.
- Localmobileheader390pxcheckednohorizontaloverflow; introreplaynotobservedinthattestso nointrovisualclaim. Publishingthenverifyheaders/metadata/rateURLs.
- Productiona1352dbverified: AbouttitleandFinancialAdvisortaglinepresent, all5securityheadersmatchpatch, botholdratesheetURLs404. Filesremainprivate. Relevantregressionchecks passed; norawleadrecordscreatedfortests.

## Bills-focused wording, 5 December 2026
- Ownerrequestedmortgagebecomebillsincontextsofbroaderaudience;retainmortgagespecificinsuranceuse. Updated8generalLife/CriticalIllness/Retirement/Investment/Helpchoosingpages,2FAQanswersand2surveyoptionswithbills/carloan/utilitiesexamples.
- Termmortgageexamples,9.2specificallymortgage-sizedtermproduct,propertyFAQandactualMortgageCreditorLifeproductnameretained. Noinsurancefacts/amountschanged. ReproducibleAUDIENCE-COPY-OVERRIDES.jsonappliesafterguaranteecorrections.
- TypeScript,63route/forms,market-surveybranchesandlocal63renderedchecks passed. Replacementcopyclichéchecknoadditionalflags. Publishingthenverifylive.

## Footer animation and wording clarification
- OwnerclarifiedBills/Expensesissufficient,mortgagemayremainwithothercommitmentsbutnotinheaders. All63headline/brochureheadline/discussheadline/productheadingchecksnowavoidmortgage. Termbodyretainsmortgagesalongsideotherloans/costs;comparisonheadingLenderinsuranceandyourtermplan.
- Ownerrequestedanimationofscreenshotfooter. EnabledexistingBrandTaglinecycleinfooter:1600msotherwords,4000msLifeTM,gentlefade/slide,reducedmotionstaticLife. RetainedorangeFinancialAdvisor,footerLifeitalicunderlined;wrapenablednarrowwidths.
- TypeScriptand63route/formvalidationpassed. Localpreviewservernotrunningthisturn;verifyingactualproductionafterbuild.
- Production5f01338verified: footeractivewordchangedFinancialPlanningtoLifeTMinthebrowser,300mstransitionandorangeFinancialAdvisorpreserved. Term26–35Bills/Expensesheadingverifiedonpublicdomain.

## Brochure error screenshot investigation
- Ownerreportedlivebrochureformgenericfailureandmobiletaglineoverlap. LivePOSTsynthetic1.1NotSure returned201savedtrue; verifiedrequestIDc02f92d9-2c6e-4822-8bae-b05229b3e6c7inBrochureRequestsB6:O6andclearedonlyguardedfixture. ScreenshotfailurecauseNOTreproduced;donotclaimdefinitivediagnosis.
- Addedbrochure-submissionhelper:2attemptsfornetwork/5xxonly,identicalbody/UUIDdedup,25secboundedattempts,successonlywhensavedtrue,actionable400/403/429messages. Valuesretained. NormalizescommonphoneUnicodehyphensanddots;removedinvalidHTMLv-pattern;serverdigitvalidationretained.
- Inactivestickyheaderwordshiddenimmediatelyandclippedtoslottoavoidvisibleoverlap. Footer/introcycleunchanged.
- TypeScript,63routeforms,bookingconversion,brochureSheetandfocusedretrytestspassed. Releasingthenbrowserformtest.
- Production9dc18f7browserverified: enteredsyntheticbrochurewithUnicodephonehyphen,NotSure,requiredconsent;showedsuccess. ConfirmedBrochureRequestsrowandremovedonlyverifiedTESTBrowserBrochurefixture. Mobile390pxonlyonevisibleserviceword/hiddenoverflow/nohorizontaloverflow. Originaluserscreenshotfailurecausewasnotreproduced;retry/validationfeedbackandphoneformatcompatibilityimproved.

## Booking intro entry source and Sabbath hours
- OwnerrequestedSabbathdefinedsunsetFridaytosunsetSaturdayand/bookintroonlyforoutside/directvisits;allinternalsitebookinglinksskip.
- AddedisInternalBookingVisithelperandpreviouspathtrackinginWelcomeIntro:SPAinternalnavigationbypassesintro;fullpageloadchecksreferreragainstsameorigin/ownedwww-apexaliases. Direct/externalvisitsretainoncepersessionintro,reduced-motionandpreviewoverrides. Prehydrationblackcoverusesmatchingreferrerchecktoavoidinternalfullpageloadflash. Homepage/selectorlandingintrosunchanged.
- /bookNBnowexplicitfromsunsetonFridaytosunsetonSaturday;NOTstylingretained. TypeScript,focusedentrysourcetestsandbookingconversionpassed. Publishingthenverifyinternalnavigationlive.
- Livebrowserverificationpassed:AboutheaderStartaconversationnavigated/bookwithnointro/noblackcover;separatenewdirect/booktabshowedWebsiteintroduction. Sabbathdefinitionpresent. TargetedESLintpassedafterdocumentingintentionalbefore-paintstateupdate;comment-onlyfollowupfec938epushed.

## Optional field labels
- Ownerrequestedalloptionalformpartsmarkedoptional. Auditedsharedbooking/insurance/group/termforms,63brochureforms,marketsurveyandanonymousfeedback. Existingoptionalemail/comments/company/purpose/survey/usernamealreadylabelled.
- Addedexplicit(optional)tovoluntaryemail/WhatsApppermissionboxesinsharedbookingandenquiryandbrochureforms. Clarifiedemailrequiredonlyifemailpermissionisticked. Actualrequiredfieldsandconsentvalidationunchanged;hiddenhoneypotsexcludedfrompubliclabels. TypeScriptpassed.

## Brochure contact consent note
- Ownerrequestednoteexplainingrequiredcontactnumberandconsentwhenrequestingbrochures. SharedbrochureConsentnowstatesByrequestingthesebrochuresyouagreetobecontactedaboutthisrequestusingcontactinformationprovided;email/WhatsApppreferencesrespected. Showsbesiderequiredconsentcheckboxonall63pagesandstoredinSheetconsent/notes. Optionalchannelboxesremainoptional,notimplicitlyoverridden.
- BrochureSheetconsenttests,63route/formvalidationandTypeScriptpassed. Publishingthenverifylive.

## Quote form build, 6 December 2026
- OwnerrequestedSagicor-stylequoteformusingexistingSheetconnection,thirdtab,Life/Health/CriticalIllness/Pensions/Investments/Groupinterests(noGeneralInsurance),securityguardcheckbox,conditionalgrouprates/morethan10checkbox,marital/smoking/employment/occupationandreferencefields.
- Placementquestionunanswered;continuedwithstatedassumptionhomepageand/quote,bookingformseparate. Addedallrequestedfields,DOB/derivedage,optionaltitle/email/income/company/comments,contacttimeandexplicitcontact/channelpermissions. EmployedFull/PartrevealsPermanentorTemporary/Contract;retired/notemployedoccupationoptional. Morethan10resetswhengroupratesunchecked.
- NewprivateQuoteRequeststabid901264307intheexistingJoansonT MLeadsspreadsheet;31columnsB:AF,headersrow5,requestIDAE/fullJSONAFhidden. Nootherexistingtabsmodified.
- ExtendedexistingAppsScriptreceiverthroughauthenticatedChrome,usinglivecodepreservingbooking/brochurehandlers;Version3deployedatsameURL/scopes/secret. Localdocs/booking-sheet.gsupdatedtomatchnewhandler. Signedserversubmit/APIvalidation/UUIDdedup/formulaprefixingmaintained.
- Mobile390pxformfits;conditionalgroup/employmenthide/clearverified. LongFinancialPlanningheadertaglineoverflowfixedwithmobilefontsizing;375pxpagewidthwithin390viewport. TypeScript,ESLint,quotevalidation/receiver,booking/brochure/leadDeskregressionspassed. Privacysectionaddedforquotefields/privateSheetstorage. Noautoinsuranceeligibilityorpricecomputed.
- Pendinglivepublishandendtoendquotetest/fixturecleanup. NoPDFsorfilesuploadedtoSanity.
- Beforepushdiscoverednewermain473833f(bookMetaoptionalmeasurement);mergedwithoutconflictsandpreservedit. Production014058dverified/quote200andhomepageformpresent.
- Actualbrowserquotecompletedwithsyntheticname/phone/DOB,Married/Non-smoker/Permanentemployment/occupationSecurityguard,securityguardYes/groupratesYes/morethan10Yes,emailblankandbothchannelsunticked. UIsuccessconfirmed;thirdtabrow6all31fieldscorrect,UUIDc4be9d96-cc4b-4124-b8fa-877d6f2c6561. Verifiedfixtureguardthenremovedonlythatrow. Nootherleadrecordsmodified.
- LivequoteformandQuoteRequestssheettabkeptopen. Existing/bookretained,footernowlinks/quote. Newwebsitecopyclichéchecknoadditionalflags. Nooutstandingimplementationwork;newquotetabdashboardintegrationnotrequestedthisturn.

- December 7 correction: Owner said hold number change. Reverted only2e8a137 via a492b31,pushed main/preview. Live rollback still deploying at last check. Owner reports autoresponder not working. Read code/runtime logs: only GET/POST403 at11:42 within last hour, no authenticated incoming successes visible. MetaWhatsAppManager number3120015 Connected/High. DeveloperappsredirecttoAccountconfirmationneeded(unusualactivity), blockingwebhookinspection. No secretsorMetaaccountsettingschanged. RequestedfreshHi testfromdifferentphone;pending. Need usercompleteMetaaccountconfirmationtheninspectwebhook/credentials/runtime;donotclaimrootcauseconfirmed.

- December7 browser-onlyautoresponderrepair: currentuserexplicitlyforbidGitHubcode/othernumbers/secrets/settingschangesexceptWHATSAPP_ACCESS_TOKEN. Last-hourfilteredVercellogsonePOST403andoneGET403,no[whatsapp]errors. LastdayisPro-only;couldnotverify24h. MetaDeveloperstillAccountconfirmationneededunusualactivity;stoppedbeforeconfirmation. No tokencreated/replaced,noredeployinitiated,noMetawebhookchanges. Needownerconfirmaccountthenresumechecks;expiryhypothesisunconfirmed.

- December7 ownerexplicitlyrequestedrestorebothpublicratesheetimageURLs. OriginalPNGfilesexistinprivate/rates;copiedunchangedtopublic/rates. No visiblepage/downloadlinksadded. Preservednewermain97c7f13WhatsApplinks/healthchecks. Publishingonlyrestoredstaticassetsandcheckpoint;liveHTTP/hashverificationpending.

- Restore3db26e2productiondeploymentcompleted;both exactwww/ratesPNGURLsverifiedHTTP200image/pngandSHA256matchesoriginalfiles. No page links added.

- December7 ownerrequestedhealthUsingyourhealthinsurancesectiontieinBulwarkwithindividualPDFandsalarydeduction1-9/10+links. AddedparagraphsinLineDetailhealthsectiononly;boldOR,spouse/domesticpartner/childrenstepchildren,acceptancesubjectrequirements. OriginalPDFcopiedunchangedpublic/rates/health-rates-individual-2025-2026.pdf. Attachmentfilename2025-2026butprintedperiod2024-2025;notifiedownerandusedneutralViewratesratherthancurrentclaim. PDFvisuallychecked,TypeScriptpassed. Websitecopyclichechecknoflags.

- December8 task: duplicatebulwarkja.com/gip-enrollment-format/bulwarkGIP,saveprivatePDFstojoansonltd@gmail.comDrive,filenameFullNameDDMMYYYY.pdf. GoogleDriveprofileconfirmedowner. BuiltBulwarkGipForm/schema/API,signedexistingwebhookbranch,privatefolderPDFhandlerin docs/booking-sheet.gs,privacysection. Local3264previewmobile390fits;beneficiary/spouse/childrenconditionalfields,total1602forplan1+2children+spouseverified. TypeScript/ESLint/GIPschemaandreceiver(mock)tests passed. No actualPDFgeneratedyet;requiresDriveauthorizationandvisualPDFverification. ExistingliveAppsScriptreadviaeditorclipboard;preservedalloldhandlersandappendedonlyGIPbranch/helper,notsameaslocalwhichalsohasnewerWhatsAppalertsupport. Saveddraftonly,notdeployed;setupGipDriverunpromptedAuthorizationrequired. NeeduserauthorizeDrivebeforeactivation,thenprivatefolder/testPDF/renderinspection/redeploysamewebapp/livewebsitepublish. Noauthsecretsread/written. Previewpageopen,GoogleScriptpromptopen. Pendingaboutwording:ownerboth'employedwith'and'affiliatedwith'fine;existingAboutremainsemployedwith.

- GoogleReviewpermissionsopenedunverified-appwarningforownJoansonBookingIntake(projectownerjoansonltd@gmail.com). NoAdvanced/bypassorconsentclicked. NeedownercompleteGoogleauthorizationmanually. Localpreviewhttp://localhost:3264/bulwarkGIPkeptopen. Previewbranchcommit36d4745pushed,notproduction. ExistingDrivebrowsertabBulwarkGIPApplicationsfolder1Mdlz-WXZo1oiVixOwHKHJr6N66T-ObKiobserved(needmetadata/privateownerverificationandreuseifappropriateinsteadofnewfolder). Browser3handlesgp178821379,gs178821382,auth178821385. SavedGooglecodedraft=oldlive8332charsplusbranchandhelpers,nolivetokenchanges. Pendingrunsetupafterauth/privatefoldercheck/deploy/testPDF/visualrender/livepublish.

- December8healthformtask: /BulwarkHealthbuiltfrom3ownerPDFs(OTC3options,Salaried1-9four,Group10+four). MonthlyandOTCquarterlyratestranscribed;householdsIndividual/Couple(spouse/domesticpartner)/Parentonechild/Family. UserCORRECTION: multipleapplicantsmustbeONEPDFwithGroupApplicationcover,companyname,nameslisted;filenameCompanyName—Xemployees.pdf,countmainapplicants(excludesdependants). Implementedoneouterform/submitbatch,up30applicants,eachownsignature/consent/data/plan;moreapplicantsYesaddsbelow,removelast,uniqueIDs,answersretained. Supports10childrenperfamily,beneficiary/trusteerulesfromGIP;OTCdoesnotrequiresalarydeductionorrequiredemployerinfo. BackendHMACexistingreceiverhealthbranch/privateHEALTH_DRIVE_FOLDER_ID/PDFcover/filededup. Localdocsreceiverchanged,butGOOGLELIVEdraftstillpriorGIPONLY: doNOTreplaceentirelivefilewithoutpreservingexistinghandlers. Needmergeupdatedhelpers+healthbranchinGoogleeditorafterapproval. No websiteproductionpublish;authorizationwarningstillopenGoogleAccounts178821385,AppsScript178821382executionwaitingapproval. UsermustapprovebeforeDriveactivation;noauthbypass. Localpreview3264/BulwarkHealthChrome178821403twoblankapplicants,applicant1Salariedoption4preservedonaddverified. TypeScript/ESLint/schema/rates/mockedcombinedreceiver/GIPregressionspassed. 7pagesyntheticPDFHTMLrenderedlocallyandallpagesvisuallychecked(approximationnotGoogleconverter). output/pdf/Bulwark Health Group Application Sample.pdf. PendingGoogleauth/privatefolders(actualexistingGIPApplicationsfoldercanreuseaftermetadatacheck)/deploy/testGooglePDFhash/visualverify/publishbothforms. Websitecopyclichechecknoflags.

- December8: RemovedSubmissiontypefromsharedpersonalfieldsandbothforminitialstates;absentfromGIP/HealthUIandgeneratedPDFrows. ExistingGIPandhealthvalidationtests pass. Local/previewonly;Driveapprovalstillpending.

- December8activationresumedafteruserGoogleapproval. setupGipDrivecompletedprivatefolder1p6PQicj6yAGHz-Zo6QPjpVF_5u6PM-Ig; setupHealthDrivecompletedprivatefolder1VbJPbTI8cNmoGWNuMQjpc89DA1tFta1M;Driveconnectorverifiedhealthowneronlyjoansonltd@gmail.com. AppsScriptGoogleeditorupdatedpreservingoldlivehandlersplusGIP/healthhelpers,activeendpointunchanged. Websitea675816publishedbothformsliveHTTP200,noSubmissiontype. LiveAPItestsboth503;GoogleverifyrejectsBEFOREPDFcreation. DirecteditorhelpertestsyntheticGIPPDFsucceeded,privatefile1hQpsX9ZVCEYwlMt1HuzmyxHkVz-LRw9_(TEST GIP Enrollment02011990.pdf),3pagesdownloadedrendered/visuallyverified. DoNOTclaimliveformsworkinguntilfixed. AddeddatafreeGooglecodediagnostics;AppsScriptVersion11confirmed11:02AM,stagesverify_secret/verify_time/verify_signature/gippdf/healthpdf. Neednextproduction2108148deploymentfinishthentestfixturesPOSTtmp/gip-live-test.json,tmp/health-live-test.jsonwithOriginhttpswww. Earlier5f50eda returnedcodeverify;signature/timestamp/presencestillunconfirmed. LocaltestsfixturesregeneratedIDsafterfirstfailedattempt;GIPdirecttestfilehascurrentID011525b1-95a0-42a2-bad0-70dfb91eedef;health2appgroupcompanyTEST PDF Connection. Browser3gs178821382;freshstatevarschecksGooglecodedraftcontainsdiagnosticsstagebutlocaldocsnotyetupdated. No secretread/changed. Needsecuritymismatchresolvewithoutweakeningchecks,actualhealthgroupPDFtest/privatemetadata/render,liveAPIdedupboth,cleanupsynthPDFs,reconcilelocaldocswithGooglelive,finalcheckpoint. Book/brochure/quotehandlerspreserved;WhatsAppalertwasnotinoldlivecodeandnotadded. Vercelprojectgloc-siteonly.

- Securitydiagnosisconfirmedproduction2108148APIreturnsverify_signature(notmissingkeyortimestamp). GoogleVersion11activesameendpoint,validatesHMACandrejectsbeforePDF. VercelstoredProductionBOOKING_SHEET_WEBHOOK_SECRETisSensitive/write-only,cannotreadcopyvalue;openedEditonlyNOchangesmade. Googleexistingkeyreadprivatelyfromverifiedsamepropertyrow(nooutput/nofile/nochat). PreparingclipboardtransferforUSERtopasteVercelProductionValueandSave;credentialentrymustmanualperCUApolicy. Browser3ve178821433(URLprojectsettingsenvironmentvariables),gs178821382ProjectSettings;JSgoogleKeyholdsverifiedvaluebutmayreset—neverlog. NeeduserSaveconfirmthenredeployproductionlatestcommit2108148(notGitHubcodechange),testGIP/healthsamefixturespending,inspectactualhealthPDFprivatecover,cleanupsyntheticfile(s)recoverableTrash,syncGooglelivescriptdiagnosticstolocaldocs(ifneededkeepnonsensitiveresponsecodes),finalverification. ActualGooglePDFcreatedonlydirecteditorGIPtest1hQpsX9ZVCEYwlMt1HuzmyxHkVz-LRw9_;nonehealthyet. BothformslivebutNOTworkinguntilkeymatch. Don'tclaimcomplete. Endpointsfailhonestlyretainanswers. NootherVercelproject/envchanged,noGooglekeychanged.

- December8 completion: Owner confirmed key saved/redeployed. Verified Vercel Production redeploy AN1ZjSpoidioemAv8Kow6Q9tLboS Ready, key updated Production, endpoint exact. Both remained verify_signature. Normalized enrollment payload JSON to ASCII unicode escapes (preserves parsed answers) before HMAC; d89980e published Production and preview. Live GIP and Health APIs now HTTP200 savedtrue; fresh GIP generated private TEST Live GIP02011990.pdf, health2app generated TEST PDF Connection — 2 employees.pdf. Repeated sameUUID requests succeeded with no duplicate files. Actual Google health PDF7pages downloaded/rendered/visuallychecked cover/company/bothnames/allsections, noSubmissiontype; owneronly joansonltd@gmail.com verified. RawUnicode signed directfixture still rejected while normalized website succeeds; encoding boundary resolved without weakening HMAC/timestamp or changing Googlekey. Googlelive Version11 remains; localdocs synced safe stage diagnostics, preserved newer localWhatsAppalert support. OnlysyntheticPDFs scheduled recoverableTrash. Forms live /bulwarkGIP and /BulwarkHealth; privatefolders asabove. No credentials logged or saved in files.

- December8 newrequest: Owner clarified pasted brand-pivot prompt must be executed, not merely edited. Scope is seven-section content/strategy output, not deployment. Revised bannedwords remove comprehensive; honestly/quietly/silently included once. Reviewed liveHTTP headings28routes, local63landingrecords (9types x7agechoices), shared site sections, booksin C:/Users/joeyb/Downloads/Finance Books. Author/titleverifiedfromPDFs, IfYouCan renderedtitleWilliamJBernstein; SunLife2filesSHA256identicaldeduplicated. FinanceIntelligenceKarenBermanJoeKnightwithJohnCase (businesscontext); AKIguideKenyan, FloridaDFSguide2017, AnitaMueckeLifeInsuranceMadeSimple2025; foreignrulesdiscard. OfficialFSCsecuritiesandpensionsscopechecked; individualregistrations/servicesnotverified, flagforpublication. Draftblog1054words, fictionalJMDnumbersarithmeticchecked, revisedbannedwordscanpassed. No livewebsite/sourcecontentchanges. Pendingfinalseven-sectiondeliverablewithsite/copy maps, fullGetAdvice,12titles,6callouts,blog,factcheck.

- December8 localimplementation: Owner confirms all existing products legally within authority, passed OLTandEquity, agentofBulwarkregisteredFSC; noneissecuritiesadvice. Found resumesinDownloads; generalResumePDFsupportsOLT2026,banking/clientservice/treasury/teachingBusinessAccounts,AssociateDegree. EquityandFSCregistrationfromdirectownerconfirmation; didnotclaimindependentindividualregistryverification. FSCofficialregisterdoeslistBulwarkInsuranceAgency. Builtlocalbranch codex/financial-advice-local (NO PUSH): neweditorialhomepagewithrealexistingphotos,textbesidepeople,topicselector;staticbrandedheader/simplehoverToolsnav,agencyfooter;Aboutwithresume-supportedbackground/exams/registration;GetAdviceintro/accordion/process/FAQkeepingInsuranceEnquiryandtrackingpropsunchanged;bloghubwithworkingtopicfilter,1054wordresearchedbill-sharingarticleand3shortguides;tools/hubseducationcopy;all63selectorpagescommonintroductions/why/conversationcopyupdated,productcardsandAPIsretained. White/blacksharptypographyorangeaccent,phone390checkednohorizontaloverflowandmobilemenuworks. TSandESLintpassed;14localroutesHTTP200inclbothenrollmentformsandlandingexample. HomepagebrowserChrome3deliverable http://localhost:3264 ;server28186existingrunning. No live deployment, credentials/backend untouched. Bannedwordscanneweditorialcopyclean. Remainingownerreviewdesign/copy;fullproductionbuildnotrun;localpreviewusesexistingworkingformintegrationconfiguration,do not claimlocalrealdataendtoendtest.

- December8 lateststeering: Owner initiallywantedoriginalhomepagekept,thenclarifiedFUSEbothratherthanrollback. RestoredexistingHero6slidesashomepageheaderandaddedfirstFinancialguidanceslideinmatchingoverlaystyle,withChooseastartingpointselectoronslide. Originalinsurancefinderretainedassecondslide/all7ageand9typeoptions;manual7barcontrols/dissolve/noarrowsunchanged. Combinedbodynew4topics/blog/approach/resourceswithoriginalClusterCards/HowItWorksandQuoteRequestForminanexpandablebottomsection. No landingfileschangedthisturn;all63records/productcards/optionsretained. TS/ESLintpassed;browserdesktopand390phoneinspectednoflowoverflow,7slides;originalfinder26-35Life→/insurance/life-insurance/26-to-35verified;newstartingpointSalary→/blog?topic=salaryverified. Localpreviewhttp://localhost:3264Chrome3deliverableopen,desktoprestored. No push/deployment.

- December8 serviceframingrequest: OwnerexplicitlyauthorisedSellingBooksusedforservice/sliderebrandandblogappeal,overridingearlierpromptignore-salesbooksrule. ReadlocalGapSellingKeenan,ProblemProspectingAckers/Smith/Taylor,Carnegie,Tracy,Cialdini;SalesAmmoPDFonly3pagedownloadadvert,excluded. Reframed5Heroheadings/descriptions/CTAsandhomepageClusterCardsaroundresponsibilities/bills/healthwhatifs/retirement/team;realproductroutesandfinderlabelsunchanged. Fourblogdisplaytitles/descriptionsupdated,originalslugsandSEOtitleskept;addedStartHereanswerandArticleShareclientcomponent(WhatsAppcomposeronly,nosend;copylinksuccessbrowserverified). Educationcontent/sourceskept. Newcopyexcludedwordscanpassed. TSandtargetedESLintpassed;desktopcriticalslideand390phonehealthslidereviewednoflowoverflow. BrowserChrome3previewleftlifeslideopen http://localhost:3264. Alllocalonly,nopush/deploy. Private docs/service-and-blog-framing-review.txt includesbooklogic/8furtherarticleideas/flaggedfamiliarphraseLifeGoesOnforownerreview.

- December8 correction: Sick sick framing belongs to CRITICAL ILLNESS, not Health. Updated critical heading to Nobody ever plans to get sick, let alone sick sick, with serious-illness bills/work description. Health doctor-bill heading retained per correction. Group heading now Give good people a reason to stay, description focuses employer appeal, retention and affordable benefits without guaranteed outcomes. Local only.

- December8 owner health revision: Replaced doctor-bill heading with Doctor fees ✓ Prescriptions ✓ Health card? Description explains possible help with fees/prescriptions, own costs and family eligibility. Local only. Copy check: no flags.

- Owner requested restorable current version: saved backups/Joanson-website-checkpoint-2026-12-08_23-07-38.zip at chat workspace root. 414 tracked working-copy files including uncommitted Hero changes; archive CRC and SHA256 contents verified. Includes RESTORE.txt and manifest. Excludes secrets/dependencies/caches/temp/external data. No publish.

- Removed all advice-kicker/hero-guidance-eyebrow labels (including blog category overlines). Default WhatsApp website greeting updated contact/footer/mobile/float. Added WhatsAppAttribution: captures supplied utm_source/campaign/content/ad_id in session, appends reference on own WhatsApp links, keeps contextual messages and article shares. FB ad links must supply parameters; no Ads account changes. Component mocked behavior test passed. Blog titles now local Outfit500 sentence case/normal spacing, inspired by inspected Cup of Jo Futura500 and NerdWallet Gotham700. Browser local blog verified font and removed labels; TS/ESLint passed. Local only, backup retained.

- Owner requested insurance selector first: swapped first two featured entries in Hero; active defaults0 so landing-page insurance finder opens first, financial guidance second. Routes untouched. Local only.

- Owner asked moving headers preserved for live: found preview header/footer BrandTagline had cycle=false; restored cycle prop both placements. WelcomeIntro drawing/cycling and hero dissolves retained. Local only, no publication. Reduced-motion behavior retained.

- Owner Choose a Goal request: checked first landing wiring commit985e29a and oldera77c909, both homepage used insurance-name coverageGoals; Sagicor-style goal list exists quoteInterests. Changed homepage placeholderChoose a Goal and nine goal-based display labels, keeping existing underlying values/finderDestination/63routes unchanged. Copy review no flags. Local only.

- Owner loading screen revision: removed parish path rendering; moved animated logo left of intact Joanson wordmark. Reduced pair font to6.5vw cap112 and mobile6.4vw, centered at50/50 within map. Coastline/flag/logo drawing timings unchanged. Browser held book intro frame verified zero parish paths and pair center matches map center, screenshot reviewed. TS/ESLint passed. Local only. Preview /book?introPreview=1.

- Owner selector grammar: labels I am / I want to; nine displayed goals now base verbs Provide, Help, Get, Prepare, Protect, Plan, Save and invest, Arrange, Work out. Ages and stored goal values/routes preserved. Local only. ESLint passed; copy check no flags.

- Owner loading refinement: raised logo/Joanson pair from50% to46% of island box; removed flag SVG fill/clip markup entirely, white animated coast on black retained. Local only.

- Owner moving header correction: reserved widest cycling phrase via overlapping CSS grid so Joanson/fixed caption stay still; only active final phrase animates. Added Savings, Vacations, Education, Family Goals, Home Ownership, Retirement with colours. Life index5 and longer dwell retained; shared intro/footer inherit expanded list. Local only.

- Owner header alignment: left-aligned header-brand-copy items and tagline, so Joanson J and Your Y share left edge. Existing fixed-width cycling phrase grid retained. Local only.

- Owner Group Coverage intro photo: replaced cleaners with real Pexels33797919 OlaseniOmoare two Black security guards by gate; new unique group-security-guards.webp, source/credits updated. Browser held Group Coverage frame confirmed real image loads. Label top-left avoids guards. Existing dissolve/timing retained. Local only. ESLint passed.

- Owner wants camera-facing guard: selected real Pexels25752074 JeanMarcBonnel smiling Black guard facing camera, visually inspected downloaded source; new group-guard-facing-camera.webp used intro, crop50%12% retains face, source/credits updated. Local only.

- Owner explicitly wants GROUP of Black security guards facing camera. Selected real FLOE Security team group, visually verified source. Local-review-only group-security-team-facing.webp, bottom-left text and mobile contain preserve faces. Rights unresolved, clearly recorded source/docs/credits; obtain permission/cleared equivalent before publish. No live deploy.

- Owner selector image revision: replaced pexels8236397 in Hero only with unique family-walking-dressed.webp, real CharlesWilson Pexels4299288 Black parents/two daughters fully dressed, source visually inspected. Source/license documented; crop70%25%. Selector/options/routes untouched; local only.

- Owner approved two young-professional articles using finance/selling books; correction insurance is ONE untouched long-term savings option, no withdrawal promotion. Added first-jamaican-payslip-explained and budget-150000-salary-jamaica to advice-blog.json, original4 retained. About1000/1090words. Pape separateaccounts/autotransfers,Houselroomforerror,SunLifecashvalue;GapSellingreaderproblem framing. Jamaican rates checked8Dec2026 JIS/PwC/MLSS/NHT; Aprilmonthly158530/full2026threshold1876614 distinguished. Gross200000 net176767.50;gross150000 net139226.25; inventedbudget/shortfalls reconcile via Decimal checks. Insurance savings vs term/health differentiated; no premium quotes or guaranteed returns/acceptance. Two unique real RDNEPexels photos with sources. TS passed; mobile browser routes/tables/salaryhub checked nooverflow. Cliche review complete,no flags. docs/young-professionals-blog-review.txt. Local only,nopush. Browser now IAB2 (Chrome3 unavailable); salaryhub left open.

- Owner authorized publish, prepared release commit7e21a73 (not pushed yet). Local Turbopack build fails symlink filesystem root; webpack build session4472 still pending, TS passed. Cleared single guard temporarily in release; owner now specifically authorizes AI Jamaican security TEAM and requests image FIRST. Generating4adultBlackJamaicanguards3men1woman genericblue/navyuniforms facingcamera, tropicaloffice backdrop, left copy space. Do not install/publish generated asset until owner reviews. Earlier publish remains outstanding.

- Owner2morearticles: added manage-slb-loan-repayment-jamaica(967words) and car-vs-public-transport-cost-jamaica(1004words), total8. SLBcurrentFAQ/repaymentnotice/loansproductpageschecked8Dec2026; explains14month/Septemberguidancebutaccountdatecontrols,interestaccrual,extensionrequest,guarantornewvsold,traceablepayments/principalrequests. Commuteinventedtables23200publicvs81500financedcar,diff58300,paid-off45500; costsnotquotes,upfront/depreciationdistinct. Pape/HouselandSellingBooksproblem-firstframing;severalsavingsmethods,insuranceonlyappropriateuntouchedlongtermoption,no withdrawalpromotion. Two new unique real licensedPexelsphotos7191753/4625057. TS/arithmetic/metadata/bannedscanpassed. BrowserIAB2bothroutesandcommutetable/hubverified. Reviewdocappended,localonly,nopush.

- Owner wants Jamaican team as reference for AI preview: viewed Atlas Protection Group official uniform photograph IMG6196, white short sleeves/navy collars/pocketflaps/epaulettes/ties/caps. New fictional4guard2men2women generation uses uniform reference only, excludes real identities/logos. Preview first, not installed/published.

- Owner approved Jamaican AI team, asked centered. Generated centered variant exec46e11396...png, copied/converted public/images/intro/jamaican-security-team.webp, updated intro/credits AI disclosure. Built-in generation prompt: preserve four fictional officers white/navy Jamaican-style uniforms; center team/equal breathing room, no marks. Earlier webpack production build passed114routes/all63landings. Committed995add9; PUSHED origin/main d80cd18..995add9, Vercel7iQopWKCmoX7kM6zjCdBsszZYh8z pending. Live still previous version at firstcheck (newasset404, ChooseGoal absent). Need waitdeploymentready and verifylivebeforeclaimingpublished. Restorablezipretained.

- LIVE confirmed995add9: Vercel7iQopWKCmoX7kM6zjCdBsszZYh8z completed success via GitHubstatus. Public homepage ChooseGoal/newfamily verified, /book /blog examplelanding /BulwarkHealth /bulwarkGIP and centeredAIteam/newfamilyassets HTTP200. Prior naive insuranceFirst string comparison invalid (looked for wrongmarkup); explicit data-slide-kind finder/activefamily checked separately. No actual form submissions made. All63landings built in passing productionbuild. Deployment finished; backup unchanged.

- December9 owner requested SECURITY on right pockets. Built-in image edit from approvedcentered46e11396 to c9886872...png, visuallyverifiedallfourwearerrightpocketflaps(viewerleft)lettering. CopiedWebPjamaican-security-team-labelled and pointedlocalWelcomeIntrotoit. Previousimagepreserved. Localonly,nopushsince995add9.

- December9ownerrequested2moreandALLLIVE. Added check-credit-report-jamaica(965words) and throwing-partner-vs-saving-jamaica(981words), total10articles/sixnew. VerifiedBOJ/EveryData/CRIFreportfreeannual/disputesandrename; JDICdepositlimit/scope andFSC/NCBfundconcepts; partner10people5000weekearly/mid/latearithverified. Pape/Houselbooksused;GapSellingreaderproblemframing. Multiple savingsmethods,insuranceappropriateuntouchedlongtermoption,no withdrawals/premiums/returnpromises. Two unique real Pexels7690151/6693643photos. Clichereviewnoflags,TS/ESLintpassed;localbrowsersources/routes/tablechecked. Productionwebpackbuildrunning12133,compiled93s nowtypechecking. Authorizedreleaseincludespendinglabelledsecurityteamasset/WelcomeIntro;unusedunclearedteamphotoexcluded. Notyetpushed.

- Releasevalidation: nodeNextbuild--webpackPASSED118pagesincludingall63insurance landingsand10blogarticles. TypeScript/ESLintpassed, no production API/form changes. Proceeding with owner-authorized publish of latest accepted site/labelledsecurityasset and2newarticles.

- Release9a78b4fpushedmain,VercelBhDansxtEJJ5tCrgWoQkRbNPyM3o deploying. Foundblogabsentfromsitemap; added/blogandall10articleroutes. Kept/insurance/agepagesexcludedperownerselector-onlyrequest. SitemapbehaviorcheckandESLint/TSpassed.

- LIVE verified9Dec2026: final043cd42(Vercel21jQNudmzjhkKJYtA2nDpdj3UoEN)deploymentSUCCESS. AllsixnewblogroutesHTTP200withcorrectheadings/images. /homeinsurancefinderfirst,/book,/BulwarkHealth,/bulwarkGIP,example63landingHTTP200. Sitemapall10articlespresent,noinsurance/selectorpages. LabelledintroimageSHA256matcheslocal. Browserlive/blogshowsnewpairandpreviousposts,markeddeliverable. No lead/form submissionsmade. Buildpassed118pages. Ownerrequestcomplete; originalzipretained. Remaininguntrackedtmp/samplePDF/unusedreviewphotosnotpublished.

- December9 GroupCoverage centered again (same central placement/font scale as other intro titles); previouscorner was face-avoidance choice owner disliked. BrandTagline intro now FisherYates shuffles12expandedphrases per intro mount; header/footer remain ordered, Life1800intro/4000header vs800/1600others preserved. Mockcycle verifiesall12unique/longLife/headerunchanged. Localonlypendingpublish.

- December9 owner removedSkipIntro entirely: deletednormalintrobutton/blackbackgroundelement; previewcontrolsretainedlocalreview. /book brandOnly true, no photo-slide render, same shared updatedlogo-left/raisedname/no-parishes/no-flag/randomexpandedtagline ashomeJoansonframe. Existingautomaticdismiss/keyboarddismiss/reducedmotion/internalbookingbypass retained. Localonly.

- 9 December owner requested push, Documents record and four-day article reminder. Saved C:/Users/joeyb/Documents/Joanson Website and Article Log.txt with completed website work, 10 live article inventory/headings/sources, examples, book/copy rules and dated rollback reference. Added matching docs/website-and-article-log.txt and AGENTS.md instruction to read both record/current article data before future article work. Created and verified ACTIVE chat reminder 998dc323-24cc-4e29-baf3-5d867237d645, every four days at 09:00 Jamaica; writing reminder only, no automatic publishing. Recent site/articles already live043cd42. Other local BrandTagline/globals edits found during task are outside this documentation push and left untouched; unused photos/samplePDF/tmp remain excluded. Current chat metadata verified01a25918-2e05-72d2-b177-4d7840c8ca98 started2026-12-09T04:38:06Z; registered number10 and title renamed via supported tool. Earlier history summarized from checkpoint, not claimed as complete verbatim capture.
