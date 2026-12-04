"""Build the owner's single review register from saved content and asset notes."""
import json, re
from pathlib import Path
from html import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter

root=Path(__file__).resolve().parents[1]
pages=json.loads((root/'src/lib/insurance-landing-pages.json').read_text(encoding='utf-8'))
photos=json.loads((root/'src/lib/landing-photos.json').read_text(encoding='utf-8'))
out=root/'docs/landing-pages/REVIEW-ALL-PAGES.pdf'
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='ReviewTitle',fontName='Times-Bold',fontSize=19,leading=23,spaceAfter=12))
styles.add(ParagraphStyle(name='ReviewHeading',fontName='Times-Bold',fontSize=15,leading=19,spaceBefore=15,spaceAfter=7,keepWithNext=True))
styles.add(ParagraphStyle(name='ReviewSub',fontName='Times-Bold',fontSize=12,leading=15,spaceBefore=10,spaceAfter=5,keepWithNext=True))
styles.add(ParagraphStyle(name='ReviewBody',fontName='Times-Roman',fontSize=12,leading=15,spaceAfter=7))
styles.add(ParagraphStyle(name='ReviewSmall',fontName='Times-Roman',fontSize=10.5,leading=13,spaceAfter=5))
styles.add(ParagraphStyle(name='ReviewFlag',fontName='Times-Roman',fontSize=11,leading=14,spaceAfter=3))
story=[]
def p(text,style='ReviewBody'):story.append(Paragraph(text,styles[style]))
def text(text,style='ReviewBody'):p(escape(text),style)
def title(s):text(s,'ReviewHeading')
byid={p['id']:p for p in pages}
def links(ids):
    values=[]
    for id in ids:
        page=byid[id]
        url=f"https://www.joansonbjames.com/insurance/{page['type']}/{page['age']}"
        values.append(f'<link href="{url}" color="#006740">Page {id}</link>')
    return ', '.join(values)
def issue(name,ids,detail,action):
    text(name,'ReviewSub')
    if ids:p(links(ids),'ReviewSmall')
    text(detail)
    text('Review decision: '+action)

text('Website review register','ReviewTitle')
text('Joanson Baptiste James | 4 December 2026','ReviewSmall')
text('This is the consolidated owner review for all 63 selector landing pages. The pages are implemented and approved for publication. This document separates content decisions from completed website work.')
title('What is complete')
text('All nine insurance choices and seven age choices have a page. The selector says “Let’s get you started.” and “I am”. “Let’s go” plays the Joanson/Jamaica drawing sequence before the chosen page appears. The drawing has the looping “Your Advisor for” tagline.')
text('The pages use “Carrier and product options”, “Learn More” and “Start a conversation”. Health focuses on the owner-supplied medical plan and four options. Premium quotations are replaced by message links. Brochure requests save to the Brochure Requests tab in Joanson™ Leads; bookings retain the Leads tab. Delivery of brochures remains personal, not automatic.')
text('WhatsApp links use 876-210-9898; direct calls retain 876-319-5639. Email and WhatsApp permissions start unticked and are recorded explicitly. The 13 PDFs previously under /documents are retained outside the public website. No PDFs were uploaded to Sanity.')
text('The landing pages are reached through the homepage selector, excluded from menus and sitemap, and marked noindex. A person who knows a direct URL can still open it. This is navigation and search visibility, not password protection.')
title('How to use this document')
text('Review the product confirmations first, then decide on the wording and photo alternatives. Page IDs are clickable. The remaining items are content confirmations; they are not placeholders for unfinished page construction. Supplied product claims were carried forward rather than silently rewritten.')
story.append(PageBreak())
title('1. Product and eligibility confirmations')
issue('Confirm the current policy details',[],
      'The supplied copy contains benefit amounts, entry ages, payment terms, recurrence benefits, premium refunds and claim conditions. A faithful content check is not confirmation that every insurer’s current contract still matches those figures.',
      'Confirm these against the current insurer benefit schedules. Send any corrected wording with its page ID. The site does not quote new premium amounts.')
issue('Guardian Individual Health remains hidden',['9.3','9.5'],
      'The entry ages were not confirmed. Its cards and brochure choices remain behind the off switch. These pages consequently have fewer visible cards than the source layout.',
      'Confirm eligibility before enabling it. The Health pages use the owner-directed medical plan instead of this original carrier mix.')
issue('JN term ages that were not supplied',['2.7'],
      'The intermediate maximum-entry-age cells use the owner-approved “Ask about eligibility”. The supplied five-year and thirty-year values remain.',
      'Provide the confirmed maximum ages for ten, fifteen, twenty and twenty-five-year terms if you want the placeholders replaced.')
issue('Health membership, benefits and optional insurance',['3.1','3.2','3.3','3.4','3.5','3.6','3.7'],
      'The four option amounts come from the owner-supplied sheets. The salary-deduction paragraph, spouse/domestic partner and child/stepchild definitions are retained. Life and critical illness additions are presented separately rather than as automatic medical benefits.',
      'Confirm entry ages, dependant ages, dental/optical and major-medical limits, waiting periods, claim requirements, optional additions and policy continuation. Fourth-option figures remain from the owner’s sheet.')
p('Health reference: <link href="https://www.bulwarkja.com/health-insurance/" color="#006740">Bulwark Health Insurance</link>. Optional-topic eligibility still needs separate confirmation.','ReviewSmall')
issue('Retirement and tax figures',['6.1','6.2','6.3','6.4','6.5','7.4','7.5'],
      'The supplied retirement/investment copy includes contribution percentages, tax deductibility, retirement withdrawal rules, tax-exemption thresholds and withholding-tax figures. These depend on the actual product and current rules.',
      'Confirm the tax wording and caps with the provider or qualified tax adviser. Do not treat the copied figures as independently verified legal advice.')
issue('Age bands can contain plans closed to some visitors',['4.5','5.4','5.6','6.5','9.4'],
      'A broad age band may include a plan whose entry limit falls inside that band. For example, the 56 to 65 critical-illness page shows limits of 60, 60, 64 and 65. Source limits are displayed rather than eligibility being inferred from the age-band choice.',
      'Confirm the entry limits and decide whether headline wording should be softened to “Ask which plans accept your age”. No automatic eligibility decision is made.')
issue('Guaranteed acceptance is not a guaranteed investment return',['7.3','7.4','7.5','7.6','7.7'],
      '“Guaranteed issue” describes acceptance for insurance. The source also describes a guaranteed-rate deposit. These claims must not be treated as equivalent. Steady/Growth labels are only added where the supplied description explicitly supports the distinction; goal-based cards without that evidence remain unlabelled.',
      'Confirm product classification, surrender charges, withdrawal terms and the wording around guarantees. The split bar is illustrative, not a personalised allocation.')
issue('Group-plan details were sparse',['8.3','8.5','8.6','8.7'],
      'Five source cards have no benefit paragraph: Sagicor group benefits on 8.3; Guardian pension administration on 8.5; the group-plan review on 8.6; and Guardian and Sagicor group ranges on 8.7. The cards retain their names and enquiry buttons. No unsupported benefit text was invented.',
      'Supply a short current benefit description for each if you want richer cards. Confirm minimum group size, underwriting, salary multiples and the available pension/health arrangements.')
story.append(PageBreak())
title('2. Wording decisions and cliché check')
text('The quotations below are preserved supplied copy. Each proposed alternative is for your decision; it has not been silently substituted on the website.')
copy_flags=[
 ('2.2','so the house stays with your family whatever happens.','Could read as an unconditional guarantee.','to help your family pay the mortgage after a valid claim.'),
 ('2.7','Large cover for the years that matter most.','Vague emotional wording.','Term insurance for your family’s financial commitments.'),
 ('4.1','The gap is cash in hand the moment a diagnosis is confirmed.','Implies immediate payment before claim assessment.','The gap is money to help with expenses after a qualifying diagnosis and an accepted claim.'),
 ('4.4','the best plans','Subjective ranking without a stated comparison.','the plans that accept your age'),
 ('4.4',"Jamaica has the highest incidence of prostate cancer in the world for men over 50, according to Sagicor's Cancer Plus brochure.",'Specific medical ranking not established as current here.','A serious diagnosis can bring treatment costs and time away from work.'),
 ('4.4','the broadest list while it remains open.','Could be valid within the listed cards but read as market-wide.','30 listed conditions in one plan.'),
 ('4.6','Standalone critical illness plans close before 66.','A library-specific observation presented as universal.','The standalone critical illness plans in this comparison close before 66.'),
 ('5.1','An accident can stop your pay. This keeps it coming.','Could promise income replacement regardless of limits or the claim.','Ask about accident insurance with income benefits.'),
 ('5.4','Accident cover with weekly income closes to new applicants at 50.','May describe the listed products, rather than the whole market.','The weekly-income plans listed here accept new applicants up to 50.'),
 ('6.1','Your longest runway for retirement starts with your first salary.','“Runway” metaphor may feel generic.','Start planning for retirement with your first salary.'),
 ('6.3',"It's not too late to catch up on retirement.",'A reassurance that needs individual context.','Review what you can put towards retirement.'),
 ('7.3','Build wealth beside the mortgage, not after it.','Negative parallelism and a broad recommendation.','Explore saving and investing while paying your mortgage.'),
 ('9.4','Close your gaps while the best plans are still open.','Unqualified “best” and urgency framing.','Review the plans that accept your age.'),
]
for id,quote,reason,fix in copy_flags:
    p(links([id]),'ReviewSub')
    text('Flagged phrase: “'+quote+'”','ReviewFlag')
    text('Tell / habit: '+reason,'ReviewFlag')
    text('Suggested fix: “'+fix+'”','ReviewFlag')
text('Global wording choice','ReviewSub')
text('The supplied copy repeatedly uses “cover” and third-person references to Joanson. Earlier preferences favoured plain “insurance” and more conversational wording. Because the later instruction was to preserve the supplied page copy, those expressions remain except in approved replacements. Decide whether a separate wording pass should standardise them.')
title('3. Implementation choices to be aware of')
text('Product selections','ReviewSub')
text('A card naming several possible products no longer silently selects an unrelated product. When its meaning is ambiguous, the form selects “Not sure yet, recommend one”. The personal-introduction page uses insurance areas rather than individual product names. “All six/five plans above” has been expanded into actual choices.')
text('Brochure and contact flow','ReviewSub')
text('Each request records the selected product/area, page ID, age band, source and contact permissions in the private spreadsheet. General permission to respond remains required. Email and WhatsApp permissions are separate and unchecked by default. An unchecked box is recorded as permission not given. Brochures are sent personally; automatic email delivery and dashboard syncing of the new brochure tab are separate future work.')
text('Existing tools and enquiries','ReviewSub')
text('The existing /insurance-enquiry route and non-landing enquiry forms retain their previous behavior, as required by the original brief. This release does not claim to move every older form to the spreadsheet. Bookings and new landing-page brochure requests use the spreadsheet connection.')
text('Navigation, indexing and documents','ReviewSub')
text('Cross-links between landing pages were omitted to keep discovery through the selector. Calculator links remain internal. The new pages stay noindex and outside the sitemap. URLs can be shared directly. The rate-sheet PNG files remain available for QR use; no rate-sheet link is shown in the landing Health comparison. The removed PDF files are preserved under private/documents.')
text('Branding and timing','ReviewSub')
text('The later approved “Your Advisor for” loop takes precedence over the initial one-shot “Your Financial Advisor for” proposal. Life™ stays longer. The selector’s drawing intro can finish on any active word, uses no photo slides, and does not replay on refresh. Reduced-motion preferences skip the decorative intro and show a static tagline.')
text('Graphics and card grouping','ReviewSub')
text('The timelines and split bar illustrate the supplied concepts; they do not calculate recommended insurance amounts or investment allocations. Retirement and employer-benefit cards retain the supplied ordering. No product has been labelled a guaranteed investment merely because it has guaranteed acceptance.')
story.append(PageBreak())
title('4. Photo substitutions for review')
text('All marketing hero photos are real, licensed images or the owner’s supplied portrait. Checks covered identical files and close visual matches. Stock photographs do not establish someone’s precise age, retirement status, employment or relationship. The notes below identify the departures from the requested scene. The same people may appear in different photographs; the photographs themselves are distinct.')
for id,a in photos.items():
    note=a.get('reviewNote','')
    if re.search(r'alternative|unverified|not verified|rather|instead|unknown|illustrative|faces|not documented|not visible|actual|supplied|substitut',note,re.I):
        page=byid[id]
        source=a.get('source','')
        source_link=f' <link href="{escape(source,quote=True)}" color="#006740">Source photograph</link>.' if source.startswith('https://') else ''
        block=links([id])+' - <b>'+escape(page['typeLabel']+', '+page['ageLabel'])+'</b><br/>'+escape(note)+source_link
        story.append(KeepTogether([Paragraph(block,styles['ReviewSmall']),Spacer(1,6)]))
text('Portrait reuse','ReviewSub')
text('Page9.7 expressly uses the actual Joanson portrait. It is bundled locally for reliability. Its smaller Why-plan portrait is omitted on that page. Small identity portraits used as an advisor badge elsewhere are intentional branding, not duplicate marketing hero images.','ReviewSmall')
story.append(PageBreak())
title('5. Page index')
text('Every age choice is available under each insurance type. Use these links to locate wording or photo items in this register. The homepage selector remains the normal visitor entry point.')
for group in range(1,10):
    entries=[x for x in pages if x['id'].startswith(str(group)+'.')]
    text(entries[0]['typeLabel'],'ReviewSub')
    p('; '.join(links([x['id']])+' ('+escape(x['ageLabel'])+')' for x in entries),'ReviewSmall')

def footer(canvas,doc):
    canvas.setFont('Times-Roman',9)
    canvas.setFillColor(HexColor('#596171'))
    canvas.drawString(72,40,'Joanson website review | 4 December 2026')
    canvas.drawRightString(540,40,str(doc.page))
doc=SimpleDocTemplate(str(out),pagesize=letter,rightMargin=72,leftMargin=72,topMargin=62,bottomMargin=60,title='Joanson website review register',author='Joanson Baptiste James')
doc.build(story,onFirstPage=footer,onLaterPages=footer)
print(out)
