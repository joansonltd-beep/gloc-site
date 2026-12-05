from pathlib import Path
import re,json
source=Path(r'C:/Users/joeyb/Downloads/Landing Pages Content.md').read_text(encoding='utf-8-sig')
source=source[source.index('## Landing pages 1:'):]
parts=re.split(r'(?m)^### (\d+\.\d+) ([^\n]+)\n',source)
def clean(s):
 s=s.strip().replace('Book a free financial assessment','Start a conversation').replace('free financial assessment','conversation')
 # Owner approved removal of premium quotations only; benefit sums remain intact.
 s=re.sub(r' from J\$1,000 a month','',s)
 s=s.replace('premiums from J$5,000 a month invested', 'premiums invested')
 s=s.replace('Basic premium J$5,000 a month plus at least J$1,000 invested.', '')
 s=s.replace('Basic premium J$5,000 a month plus at least J$1,000 invested, no mortality charges taken from the funds and no policy fee.', 'No mortality charges taken from the funds and no policy fee.')
 s=s.replace('brochure available on the site.', 'plan details on request.').replace('brochure on the site.', 'plan details on request.')
 return s
pages=[]
for i in range(1,len(parts),3):
 id,title,body=parts[i:i+3];body=body.split('\n## ')[0]
 ss=re.split(r'(?m)^\*\*([^\n]+)\*\*\s*\n',body);sec=dict(zip(ss[1::2],ss[2::2]))
 def field(section,name,default=''):
  m=re.search(r'(?m)^- '+re.escape(name)+r': (.*)$',sec[section]);return clean(m.group(1)) if m else default
 slug=field('Page metadata','Slug');_,_,type,age=slug.split('/')
 hero=sec['Hero'];cta=field('Hero','Primary CTA')
 primary=re.search(r'"([^"]+)"',cta).group(1)
 cards=[];why=''
 for line in sec['Carrier and product solutions'].strip().splitlines():
  if line.startswith('- *Why plan this with Joanson:* '):why=clean(line[len('- *Why plan this with Joanson:* '):]);continue
  if not line.startswith('- **'):continue
  m=re.match(r'- \*\*(.+?)\*\*\s*(.*)',line);heading=m.group(1).rstrip('.');text=m.group(2)
  whyFit=''
  if '*Why it fits:*' in text:text,whyFit=text.split('*Why it fits:*',1)
  premiumCTA=bool(re.search(r'(?:investment premium|Basic premium|premiums from).*?J\$',text,re.I))
  heading=clean(heading);text=clean(text);whyFit=clean(whyFit)
  carrier='';product=heading;risk=''
  if ' · ' in heading:
   left,product=heading.split(' · ',1)
   if ': ' in left:risk,carrier=left.rsplit(': ',1)
   else:carrier=left
  elif ': ' in heading:risk,product=heading.split(': ',1)
  cards.append(dict(heading=heading,carrier=carrier,product=product,risk=risk,text=text,why=whyFit,hidden='Guardian Individual Health' in heading,premiumCTA=premiumCTA))
 fields=field('Request Brochure','Fields');opts=fields[fields.index('(')+1:fields.rindex(')')].split(' / ')
 if re.fullmatch(r'all \w+ (?:options|plans) above',opts[0]):opts=[c['product'] if c['product'].startswith(c['carrier']) else (c['carrier']+' '+c['product']).strip() for c in cards]+['Not sure yet, recommend one']
 discuss=sec['Discuss My Options']
 msg=re.search(r'(?:Prefilled message|prefilled message): "([^"]+)"',discuss).group(1)
 ageLabel=title.split(' · ')[1];typeLabel=title.split(' · ')[0]
 pages.append(dict(id=id,type=type,age=age,ageLabel=ageLabel,typeLabel=typeLabel,title=title,headline=field('Hero','Headline'),subheadline=field('Hero','Sub-headline'),primaryCTA="Learn More",problem=[clean(x) for x in sec['The problem and the coverage gap'].strip().split('\n\n') if x.strip()],cards=cards,why='Have a conversation with a Financial Advisor who takes the time to understand your goals and explain your options. Learn how each option could help you achieve those goals, which product suits your needs and why it is being recommended. You will have time to ask questions and understand the recommendation before deciding.',brochureHeadline=field('Request Brochure','Headline'),brochureValue=field('Request Brochure','Value statement'),options=[clean(o) for o in opts],brochureButton=field('Request Brochure','Button'),discussHeadline=field('Discuss My Options','Headline'),discussBody=field('Discuss My Options','Body'),message=clean(msg),reassurance=field('Discuss My Options','Reassurance'),layout=sec['Layout notes'].strip()))
assert len(pages)==63
# Owner-approved Health plan focus supersedes the original carrier mix.
health_overrides=Path('docs/landing-pages/HEALTH-COPY-OVERRIDES.json')
if health_overrides.exists():
 overrides=json.loads(health_overrides.read_text(encoding='utf-8'))
 for page in pages:
  if page['id'] in overrides:page.update(overrides[page['id']])
# Owner-approved corrections to unconditional promises and guarantee wording.
guarantee_overrides=Path('docs/landing-pages/GUARANTEE-COPY-OVERRIDES.json')
if guarantee_overrides.exists():
 overrides=json.loads(guarantee_overrides.read_text(encoding='utf-8'))
 for page in pages:
  if page['id'] in overrides:page.update(overrides[page['id']])
# General household wording uses bills; mortgage-specific term descriptions remain.
audience_overrides=Path('docs/landing-pages/AUDIENCE-COPY-OVERRIDES.json')
if audience_overrides.exists():
 overrides=json.loads(audience_overrides.read_text(encoding='utf-8'))
 for page in pages:
  if page['id'] in overrides:page.update(overrides[page['id']])
Path('src/lib/insurance-landing-pages.json').write_text(json.dumps(pages,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
print('Generated',len(pages),'pages,',sum(len(p['cards']) for p in pages),'cards')
for p in pages:
 if any(x in json.dumps(p,ensure_ascii=False) for x in ['—','honestly','quietly','no pressure']):print('COPY FLAG',p['id'])
 if not p['why']:print('WHY MISSING',p['id'])
for p in pages:
 if p['id'] in ['1.5','2.5','2.7','5.2']:print(p['id'],json.dumps(p['cards'],ensure_ascii=False))
