from pathlib import Path
import json
from html import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

root=Path(__file__).resolve().parents[1]
out=root/'output/pdf';out.mkdir(parents=True,exist_ok=True)
pages=json.loads((root/'src/lib/insurance-landing-pages.json').read_text(encoding='utf-8'))
byid={p['id']:p for p in pages}
def link(id):
 p=byid[id]
 return f'<a href="https://www.joansonbjames.com/insurance/{p["type"]}/{p["age"]}">{id}</a>'
def refs(ids):return ', '.join(link(id) for id in ids.split(','))

sections=[('Website review',[
('Status — 4 December 2026','All 63 landing pages are live. This report replaces the earlier review for outstanding decisions. Page numbers such as 2.7 are clickable links to the website.'),
('Already corrected','Guarantee-related wording has been revised: applications require insurer approval, claim payments depend on policy conditions, and investment returns are distinguished from stated-period interest rates. The mortgage, immediate-payment and income-replacement promises were removed. No further approval is needed for these edits.'),
('1. Confirm product details','Check benefit amounts, entry ages, payment terms, waiting periods and claim conditions against current policy schedules. The supplied copy has been checked for faithful implementation; every product figure has not been independently confirmed.'),
('2. Health eligibility',f'{refs("3.1,3.7,9.3,9.5")}: confirm entry/dependant ages, medical limits, waiting periods, optional additions and continuation rules. Guardian Individual Health remains hidden until eligibility is confirmed.'),
('3. Missing JN term ages',f'{refs("2.7")}: provide maximum entry ages for the 10, 15, 20 and 25-year terms. These cells currently say “Ask about eligibility”.'),
('4. Retirement and tax',f'{refs("6.1,6.3,6.5,7.4,7.5")}: confirm contribution limits, tax relief, withdrawal rules and tax figures with current provider documents or a qualified tax adviser.')
]),('Wording decisions',[
('Suggested replacements','These remaining edits have not been applied. Approve them together or identify the page numbers you want changed.'),
('2.7 — Term insurance','“Large cover for the years that matter most” → “Term insurance for your family’s financial commitments.”'),
('4.4 — Critical illness','Replace “the best plans” with “the plans available at your age, subject to approval”. Replace “the broadest list while it remains open” with “30 listed conditions in one plan”.'),
('4.4 — Medical statistic','Replace the unconfirmed claim that Jamaica has the world’s highest prostate-cancer incidence among men over 50 with: “A serious diagnosis can bring treatment costs and time away from work.”'),
('4.6 — Critical illness','“Standalone critical illness plans close before 66” → “The standalone critical illness plans in this comparison close before 66.”'),
('5.4 — Accident insurance','“Accident cover with weekly income closes to new applicants at 50” → “The weekly-income plans listed here accept new applicants up to 50.”'),
('6.1 and 6.3 — Retirement','Replace the “longest runway” headline with “Start planning for retirement with your first salary”. Replace “It’s not too late to catch up” with “Review what you can put towards retirement”.'),
('7.3 and 9.4','Use “Explore saving and investing while paying your mortgage” on 7.3. Use “Review the plans available at your age, subject to approval” on 9.4.'),
('Language throughout','Decide whether to replace remaining “cover” with “insurance” and third-person references to Joanson with conversational wording. The later instruction to retain supplied copy left these in place.')
]),('Other review items',[
('Age bands',f'{refs("4.5,5.4,5.6,6.5,9.4")}: some plans close partway through an age band. Confirm the displayed limits. Suggested headline approach: “Ask which plans are available at your age.” Age selection does not establish eligibility.'),
('Sparse group-plan cards',f'{refs("8.3,8.5,8.6,8.7")}: five cards have no source benefit paragraph. Supply short descriptions for Sagicor group benefits (8.3), Guardian pension administration (8.5), the group-plan review (8.6), and Guardian/Sagicor group ranges (8.7).'),
('Photography','Hero photos are real licensed stock images or your portrait. Some scenes are close alternatives: family study instead of school drop-off, hikers instead of a workplace accident, and a landscape instead of Kingston harbour. Confirm that these choices suit the page. No stock model’s exact age, relationship or occupation is established by the photo.'),
('Brochure follow-up','Bookings and landing-page brochure requests use the spreadsheet connection. Brochures still need to be sent personally. Automatic brochure email delivery and dashboard reading of the brochure tab remain separate work. Older enquiry forms retain their previous storage.'),
('Visibility','Landing pages are reached through the selector and excluded from menus and the sitemap. They are marked noindex, but direct URLs can still be opened or shared.'),
('How to respond','Reply with the item or page number and your decision. Prioritise product facts, Health eligibility and tax wording. A separate wording pass can follow.'),
('Website copy cliché check','The quoted phrases on page 2 remain flagged for your decision. Their suggested replacements are included there. No additional flags in the report’s new website wording.')
])]

pdfmetrics.registerFont(TTFont('ReviewArial',r'C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('ReviewArialBold',r'C:/Windows/Fonts/arialbd.ttf'))
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='RTitle',fontName='ReviewArialBold',fontSize=19,leading=23,spaceAfter=12))
styles.add(ParagraphStyle(name='RHead',fontName='ReviewArialBold',fontSize=12,leading=15,spaceBefore=8,spaceAfter=3,keepWithNext=True))
styles.add(ParagraphStyle(name='RBody',fontName='ReviewArial',fontSize=11.5,leading=15,spaceAfter=5))
story=[]
for i,(title,items) in enumerate(sections):
 if i:story.append(PageBreak())
 story.append(Paragraph(title,styles['RTitle']))
 for head,body in items:
  story.extend([Paragraph(head,styles['RHead']),Paragraph(body.replace('<a href=','<link color="#006740" href=').replace('</a>','</link>'),styles['RBody'])])
def footer(c,d):
 c.setFont('ReviewArial',8);c.drawString(30,20,'Joanson website review — 4 December 2026');c.drawRightString(402,20,str(d.page))
pdf=out/'Joanson-Concise-Website-Review.pdf'
SimpleDocTemplate(str(pdf),pagesize=(432,800),leftMargin=30,rightMargin=30,topMargin=28,bottomMargin=38,title='Joanson concise website review',author='Website review').build(story,onFirstPage=footer,onLaterPages=footer)
html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Joanson website review</title><style>body{font:18px/1.55 Arial,sans-serif;margin:0 auto;padding:24px;max-width:680px;color:#111;background:white}h1{font-size:29px;line-height:1.2}h2{font-size:20px;margin-top:24px}p{margin-top:6px}section+section{border-top:1px solid #ddd;margin-top:36px;padding-top:20px}a{color:#006740}</style>'
for title,items in sections:
 html+='<section><h1>'+escape(title)+'</h1>'
 for head,body in items:html+='<h2>'+escape(head)+'</h2><p>'+body+'</p>'
 html+='</section>'
html+='</html>'
(out/'Joanson-Concise-Website-Review.html').write_text(html,encoding='utf-8')
print(pdf)


