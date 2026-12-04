# joansonbjames.com Landing Pages: Build Content

Shared build spec and final copy for all 63 landing pages. Use this copy exactly as written.

## Phase 3: Shared build spec for all 63 pages

All 63 pages share one template, so the build is one component set fed by 63 content entries. Each page below lists only its own copy, products and layout variations.

### 3.1 Routing

- Slug pattern: /insurance/{type}/{age}. Type slugs: life-insurance, term-insurance, health-insurance, critical-illness-insurance, personal-accident, retirement-planning, investments, group-insurance, help-choosing-insurance. Age slugs: 18-to-25, 26-to-35, 36-to-45, 46-to-55, 56-to-65, 66-or-older, all-ages (for "Prefer not to say").
- Change the picker so "Let's go" sends the visitor to the matching slug instead of /insurance-enquiry. Map the three mismatched values: "Critical illness cover" to critical-illness-insurance, "Group coverage" to group-insurance, "Help choosing coverage" to help-choosing-insurance.
- Keep /insurance-enquiry as the full 16-question assessment. Every landing page links to it through the booking CTA.
- Set every page to noindex until you approve it.

### 3.2 Section order and wireframe

1. Site header (existing). The tagline reads "Your Financial Advisor for \_\_\_\_\_\_", with the last word rotating as described in the prompt, starting on Life: "Your Financial Advisor for *Life*".
2. Hero: full-bleed photo, ink overlay #20242B at 45%. A small label above the headline shows the combination (for example "LIFE INSURANCE · 26 TO 35") in Barlow Semi Condensed, uppercase, 14px. H1 in DM Sans, 44/52px desktop, 32/38px mobile, white. Sub-headline in Geist 18/28px. Primary button green #006740 with white text; secondary button is a white 1px outline that scrolls to the brochure form.
3. The problem and the coverage gap: paper #F8F9FC band, text column max 720px, H2 plus two short paragraphs.
4. Carrier and product solutions: H2, then cards. Grid: 3 across at 1024px and up, 2 across at 640 to 1023px, 1 across below 640px. Card: white, 1px #DFE3EC border, 4px green top rule, square corners, 24px padding. Inside: carrier name (Barlow Semi Condensed, uppercase, muted #596171), product name (DM Sans 22px), three short benefit lines, an "Ages" line, a "Why it fits" line, and a text link "Get this brochure" that scrolls to the form and preselects the product. No carrier logos, and no brochure downloads or PDF links anywhere on the page.
5. "Why plan this with Joanson" strip: one line plus a small headshot, white background, centred.
6. Request Brochure (anchor #brochure): two columns on desktop, copy left and form right, stacked on mobile. Paper background.
7. Discuss My Options (anchor #discuss): ink #20242B band, white text, three buttons in a row on desktop and stacked on mobile: WhatsApp (green), Call (white outline), Book (white outline).
8. Footer (existing) with the current disclaimer.

Mobile: a sticky bottom bar with two buttons, "WhatsApp Joanson" and "Get the brochure". All tap targets at least 44px tall. White on #006740 and white on #20242B both pass WCAG AA for body text.

### 3.3 Request Brochure form (same on every page)

- Name: text, required.
- Email: email, required.
- WhatsApp Number: tel, required, prefilled "+1 876 ".
- Preferred Carrier/Product: select, required. Options are listed on each page, always ending with "Not sure yet, recommend one".
- Hidden fields: age, type, page ID, UTM source. Keep the existing honeypot field named "website".
- Consent checkbox: "I agree to be contacted about this request." Link to /privacy. Delivery is manual: each request goes to Joanson, who sends the brochure himself.
- Success message: "Thanks, {first name}. Joanson will send your brochure personally and follow up with you."

### 3.4 Discuss My Options block (same mechanics on every page)

- WhatsApp button (876-210-9898) links to https://wa.me/18762109898?text= plus the page's prefilled message, URL-encoded.
- Call button links to tel:+18763195639 and shows 876-319-5639, the direct call line.
- Book button links to /book?age={age}&type={type} so the assessment starts with the combination already known. Every page uses this, group insurance included.

### 3.5 Tracking

The site already loads Google Ads tag AW-18282133568. Fire one conversion event on brochure form submit (brochure\_request) and one on WhatsApp click (whatsapp\_click), both carrying the page ID.

### 3.6 Copy rules applied on every page

- Joanson is always "Financial Advisor". The agency he works through is never named.
- No em dashes. No time frames in CTAs.
- Risk and risk mitigation framing, not wellness framing.
- Rates and premiums are never quoted on the pages. Product facts come from the carrier brochures in section 2.1.
- Title tag pattern: "{Type} in Jamaica, ages {age} | Joanson Baptiste James, Financial Advisor". Meta description is the page's sub-headline.

## Landing pages 1: Life insurance

### 1.1 Life insurance · 18 to 25

**Page metadata**

- Combination: Your age range "18 to 25" + Looking for "Life insurance"
- Slug: /insurance/life-insurance/18-to-25
- Audience: adults 18 to 25 in a first job or finishing studies, some engaged, some helping a parent or carrying a student or car loan.

**Hero**

- Headline: Start your life cover while your age works in your favour.
- Sub-headline: If something happened to you, would your family be left with a funeral bill and your debts? A first life plan settles that, and some plans build savings as you go.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Most people under 25 have no life cover beyond a small group benefit at work, if that. A funeral, a co-signed loan or a student loan can fall straight to parents.

Cover bought young is assessed on younger health. Waiting until a mortgage or a baby arrives often means paying more for the same protection.

**Carrier and product solutions**

- **Sagicor Life · Purple Shield.** J$250K to J$5M of permanent cover. Premiums stop after 25 years and the cover stays in force. Claims paid within 48 hours of complete forms. Ages 18 to 75. *Why it fits:* a small sum insured suits a first salary, and premiums finish by your late 40s.
- **Guardian Life · Guardian Lifesaver.** J$1M to J$14M of cover with an investment premium from J$1,000 a month into Guardian's funds. Ages 18 to 75. *Why it fits:* protection and a savings habit in one plan.
- **JN Life · JN Life COMFORT.** Guaranteed issue cover from J$300K to J$5M, with 50% paid early on terminal illness after 2 years. Ages 18 to 76. *Why it fits:* a path to cover if you have a health history.
- *Why plan this with Joanson:* you see Sagicor, Guardian and JN side by side, matched to your budget instead of one company's list.

**Request Brochure**

- Headline: Get the brochures for your first life plan
- Value statement: Read the full benefits, ages and conditions before you decide anything.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Purple Shield / Guardian Lifesaver / JN Life COMFORT / Not sure yet, recommend one)
- Button: Send me the brochure

**Discuss My Options**

- Headline: Walk through your first plan with Joanson
- Body: Share your budget and who depends on you. Joanson compares the plans that fit and explains each benefit in plain terms.
- WhatsApp button: "WhatsApp Joanson". Prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like to look at life insurance options."
- Call button: "Call 876-319-5639". Book button: "Book a free financial assessment".
- Reassurance: Asking questions does not commit you to a plan. You decide when you are ready.

**Layout notes**

- Hero photo: a young professional at work or a graduate with family. Avoid hospital or funeral imagery.
- Three cards in one row, Purple Shield first. On mobile the sticky bar shows "WhatsApp Joanson" and "Get the brochure".

### 1.2 Life insurance · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Life insurance"
- Slug: /insurance/life-insurance/26-to-35
- Audience: engaged couples, newlyweds and new parents, many with a first mortgage, many working in New Kingston.

**Hero**

- Headline: Your family's plans shouldn't rest on one paycheque.
- Sub-headline: A wedding, a baby, a mortgage. If your income stopped, how long would your household manage? Life cover with living benefits closes that gap.
- Primary CTA: "Look at my family's coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

This is the age when people take on the most obligations at once: a mortgage, childcare and a partner who plans around two incomes. A group life benefit at work usually covers a year or two of salary and ends when the job ends.

The gap is income replacement for the years your children depend on you, plus money for school fees that does not depend on you being there.

**Carrier and product solutions**

- **Guardian Life · Guardian Life Evolution.** Equity-linked universal life that combines life cover, living benefits and savings in one plan. The New Life Plus rider adds J$500K to J$6M of critical illness cover (ages 16 to 55). *Why it fits:* one plan that grows with a young family.
- **Sagicor Life · Ultra Lifeline.** Pays on death or on first diagnosis of any of 30 listed conditions, with optional automatic inflation linking. Ages 20 to 60. *Why it fits:* cover that pays while you are alive if a serious illness hits.
- **Sagicor Life · Total Woman.** Critical illness and life cover built for women, up to J$20M, with pregnancy complication and newborn benefits for women under 45. Ages 18 to 65. *Why it fits:* made for mothers and mothers-to-be.
- **Guardian Life · Guardian Achiever.** An education plan for a child aged 1 to 15. The sum insured rises five times at 18 and a lump sum is paid at 18. *Why it fits:* school fees funded whether or not you are there.
- *Why plan this with Joanson:* couples and new parents are Joanson's focus. He sizes cover to your mortgage, your children's ages and both incomes.

**Request Brochure**

- Headline: Get the family protection brochures
- Value statement: Compare benefits for you, your partner and your children in one place.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Life Evolution / Sagicor Ultra Lifeline / Sagicor Total Woman / Guardian Achiever / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan your family's cover with Joanson
- Body: Bring your partner. Joanson maps your mortgage, income and children's needs, then shows which plan covers which risk.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like to look at life insurance for my family."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You get a clear comparison first. Nothing is signed until you both agree.

**Layout notes**

- Hero photo: a young couple with a baby at home.
- Four cards in a 2 x 2 grid on desktop. Put a small "For mothers" tag on Total Woman and "For your child" on Achiever.

### 1.3 Life insurance · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Life insurance"
- Slug: /insurance/life-insurance/36-to-45
- Audience: parents with school-age children, mid-way through a mortgage, often the main earner.

**Hero**

- Headline: Make sure the mortgage and school fees outlast any surprise.
- Sub-headline: Your family's lifestyle is built on your income. Life cover sized to your mortgage and your children's years at home keeps that lifestyle in place.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many people at this stage bought a small policy years ago and never updated it. The mortgage balance, school fees and living costs have all grown since then.

The gap is usually the difference between that old policy and what your family would need to stay in the home and keep the children in school.

**Carrier and product solutions**

- **Guardian Life · Guardian Lifesaver.** J$1M to J$14M of permanent cover with an investment premium from J$1,000 a month. Ages 18 to 75. *Why it fits:* larger cover plus a fund you can build on.
- **Sagicor Life · Ultra Lifeline.** Pays on death or first diagnosis of 30 listed conditions, with inflation linking so cover keeps its value. Ages 20 to 60. *Why it fits:* protects income if illness, not only death, stops you working.
- **Guardian Life · Guardian Angel.** A non-medical, 20-year pay plan from J$1M to J$14M, with accident disablement, in-hospital and terminal illness benefits. Ages 18 to 70. *Why it fits:* no medical exam and premiums that finish.
- *Why plan this with Joanson:* Joanson reviews the policy you already have and shows the exact top-up needed, instead of starting from scratch.

**Request Brochure**

- Headline: Get the brochures and compare your current cover
- Value statement: See how much cover each plan offers next to what you already hold.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Lifesaver / Sagicor Ultra Lifeline / Guardian Angel / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Have Joanson review the policy you already own
- Body: Send a photo of your current policy schedule on WhatsApp. Joanson will show you what it covers and what it leaves out.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like a review of my life insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: A review tells you where you stand. Keeping your current plan is a valid outcome.

**Layout notes**

- Hero photo: a parent dropping children at school.
- Three cards in one row. Add a text link under the cards: "Need cover for a set number of years? See term insurance for 36 to 45" to page 2.3.

### 1.4 Life insurance · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Life insurance"
- Slug: /insurance/life-insurance/46-to-55
- Audience: established professionals and business owners with children near or in tertiary school, a property and an estate taking shape.

**Hero**

- Headline: Protect the estate you've spent decades building.
- Sub-headline: Property, a business, children in university. Life cover at this stage is about leaving things in order, so your family inherits assets instead of bills.
- Primary CTA: "Look at my estate's coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

An estate in Jamaica can take months to settle, and costs and debts still need paying while it does. Without cash, families sometimes sell property quickly to cover them.

The gap is money that arrives when it is needed: for final costs, outstanding loans and the last years of a child's education.

**Carrier and product solutions**

- **Sagicor Life · Term for Life.** Built for estate protection and key-person needs. The sum insured is paid at nearest age 100 if the plan is still in force, and it converts to permanent cover without new medical evidence. Ages 35 to 70. *Why it fits:* designed for exactly this purpose.
- **Guardian Life · Guardian Lifesaver.** J$1M to J$14M of cover with investment premiums. Ages 18 to 75. *Why it fits:* cover plus a fund your family can access.
- **Sagicor Life · Purple Shield.** Up to J$5M (J$4M if you are 51 to 60), claims paid within 48 hours of complete forms. Ages 18 to 75. *Why it fits:* fast cash for final costs while the estate is settled.
- *Why plan this with Joanson:* Joanson builds the plan around your will, property and business, not a single product.

**Request Brochure**

- Headline: Get the estate protection brochures
- Value statement: Compare how each plan pays out and when.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Term for Life / Guardian Lifesaver / Sagicor Purple Shield / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Map your estate with Joanson
- Body: List what you own and what you owe. Joanson shows how much cash your family would need and which plan provides it.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like to look at life insurance for estate planning."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson shows how and when each plan pays out, so your family knows what to expect.

**Layout notes**

- Hero photo: a couple in their 50s at home, or a business owner at their premises.
- Three cards, Term for Life first and marked "Built for estates".

### 1.5 Life insurance · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Life insurance"
- Slug: /insurance/life-insurance/56-to-65
- Audience: people nearing or entering retirement who want their final costs and legacy settled.

**Hero**

- Headline: Leave your family memories, not a bill.
- Sub-headline: Funeral costs, unpaid loans and estate fees add up quickly. The right plan at 56 to 65 means your family never has to raise that money.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Group life cover usually ends when employment ends. Many people retire with far less cover than they had while working, or none at all.

Several plans still accept new applicants in this band, but sums insured are capped by age. Knowing the caps early lets you secure the most cover available to you.

**Carrier and product solutions**

- **Sagicor Life · Purple Shield.** Up to J$4M at 51 to 60 and J$2M at 61 to 65. Premiums stop after 25 years or at 85. Claims paid within 48 hours of complete forms. *Why it fits:* permanent cover that still issues at these ages.
- **Guardian Life · Instant Coverage Plan.** Accepted regardless of health, J$500K up to J$5M (J$2M from 65). Full cover on accidental death from day one, no premiums after 20 years, cover to age 100. Ages 18 to 76. *Why it fits:* certainty of acceptance.
- **Sagicor Life · Term for Life.** Estate protection with the sum insured paid at nearest age 100 if in force. Ages 35 to 70. *Why it fits:* larger cover for estate needs.
- *Why plan this with Joanson:* Joanson checks the caps at your exact age and combines plans if one is not enough.

**Request Brochure**

- Headline: Get the brochures for plans open at your age
- Value statement: Each brochure shows the maximum cover at your age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Purple Shield / Guardian Instant Coverage Plan / Sagicor Term for Life / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Find out exactly what you qualify for
- Body: Tell Joanson your age and any health history. He will tell you which plans accept you and how much cover each allows.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like to know which life insurance plans I qualify for."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Health history does not rule you out. Guaranteed acceptance plans are part of the comparison.

**Layout notes**

- Hero photo: grandparents with grandchildren.
- Three cards. Under the cards, a small two-column "Maximum cover by age" table with the caps listed above.

### 1.6 Life insurance · 66 or older

**Page metadata**

- Combination: "66 or older" + "Life insurance"
- Slug: /insurance/life-insurance/66-or-older
- Audience: retirees who want their funeral and final costs paid without burdening children.

**Hero**

- Headline: You can still put cover in place at 66 and beyond.
- Sub-headline: Plans that accept you regardless of health, with premiums that stop, so your children never carry the cost of your final arrangements.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many retirees assume they are too old for life insurance. Several plans in Jamaica accept new applicants up to 75 or 76.

Without cover, children and relatives often split funeral and estate costs at a difficult time.

**Carrier and product solutions**

- **Guardian Life · Instant Coverage Plan.** Accepted regardless of health up to 76. Up to J$2M from age 65. No premiums after 20 years, cover to 100, full cover on accidental death from day one. *Why it fits:* the most certain route to cover at this age.
- **JN Life · JN Life COMFORT.** Guaranteed issue burial plan up to age 76, from J$250K to J$5M at 66 to 76, with 50% paid on terminal illness after 2 years. *Why it fits:* higher maximum cover with guaranteed acceptance.
- **Sagicor Life · Purple Shield.** Up to J$1M at 66 to 75 (J$100K minimum from 71). Claims paid within 48 hours of complete forms. *Why it fits:* fast payment when your family needs it.
- *Why plan this with Joanson:* Joanson compares the three side by side so you get the most cover for the premium you can manage.

**Request Brochure**

- Headline: Get the brochures for plans open after 65
- Value statement: Joanson can walk you through any brochure by phone.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Instant Coverage Plan / JN Life COMFORT / Sagicor Purple Shield / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Talk it over with Joanson, with family if you like
- Body: You are welcome to bring a son or daughter to the review. Joanson explains each plan so everyone understands what is in place.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like to know which life insurance plans I can get."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You will not be asked for a medical exam for the guaranteed acceptance plans.

**Layout notes**

- Hero photo: a retired couple at home.
- Body text at 18px minimum on this page. Buttons full width on mobile. The Call button sits first on mobile for this age band.

### 1.7 Life insurance · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Life insurance"
- Slug: /insurance/life-insurance/all-ages
- Audience: visitors who want to browse life cover without sharing their age.

**Hero**

- Headline: Life insurance that fits where you are in life.
- Sub-headline: Whether you are starting out, raising a family or planning your legacy, there is a plan that protects the people who depend on you.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

The right life plan depends on what you need it to do: pay off a mortgage, replace income, fund education or settle final costs. Each plan also has its own age window.

The gap for most people is cover that was right years ago but no longer matches their life.

**Carrier and product solutions**

- **Sagicor Life · Purple Shield.** Permanent cover from J$250K to J$5M, premiums for 25 years. Ages 18 to 75.
- **Guardian Life · Guardian Lifesaver.** J$1M to J$14M with investment premiums. Ages 18 to 75.
- **Sagicor Life · Ultra Lifeline.** Pays on death or first diagnosis of 30 conditions. Ages 20 to 60.
- **Sagicor Life · Term for Life.** Estate protection, sum insured paid at nearest age 100 if in force. Ages 35 to 70.
- **Guardian Life · Instant Coverage Plan.** Accepted regardless of health. Ages 18 to 76.
- **JN Life · JN Life COMFORT.** Guaranteed issue burial plan. Ages 18 to 76.
- *Why plan this with Joanson:* you do not need to work out which plan fits your age. Joanson filters the options once he knows your situation.

**Request Brochure**

- Headline: Get the life insurance brochures
- Value statement: Pick one plan or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (all six plans above / Not sure yet, recommend one)
- Button: Send me the brochure

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Share as much or as little as you like. Joanson narrows six plans down to the one or two that fit.
- WhatsApp prefilled message: "Hi Joanson, I'd like to look at life insurance options."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: three generations of one family.
- Six cards in a 3 x 2 grid, each with its age range shown as a tag at the top of the card.

## Landing pages 2: Term insurance

### 2.1 Term insurance · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Term insurance"
- Slug: /insurance/term-insurance/18-to-25
- Audience: young earners who want a large amount of cover for a set period at the lowest cost, often with a car loan or a first property in view.

**Hero**

- Headline: Big protection, set for the years you need it.
- Sub-headline: Term insurance gives you J$5M or more of cover for 10 to 30 years. Starting young means you can choose the longest terms available.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Permanent plans cost more per dollar of cover. Many young adults end up with a small policy, or none, because they assume large cover is out of reach.

Term insurance fills that gap: high cover for the years when loans and dependants appear, with the option to convert to permanent cover later.

**Carrier and product solutions**

- **Sagicor Life · Super Term.** 5 to 30-year terms renewable to age 80, minimum J$5M. Converts to a permanent plan without new medical evidence. Optional Return of Premium rider on 15 to 30-year terms. *Why it fits:* the 30-year term is open until 50, so you can lock in long cover now.
- **JN Life · JN Life Term Series.** Terms of 10 to 30 years from J$5M, with optional accidental death and disability waiver riders and an optional investment portion. Ages 18 to 65. *Why it fits:* add savings on top of cover in one plan.
- **Guardian Life · Flexi-Term Special.** 10 to 30-year terms from J$5M. Returns 20% to 40% of premiums at expiry depending on the term, and includes a premium holiday feature. *Why it fits:* part of your premiums come back if you outlive the term.
- *Why plan this with Joanson:* Joanson compares the three on the same sum insured and term, so the choice is clear.

**Request Brochure**

- Headline: Compare the term plan brochures
- Value statement: Same cover, three insurers, each brochure side by side.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / JN Life Term Series / Guardian Flexi-Term Special / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Choose your term with Joanson
- Body: Tell Joanson what you want covered and for how long. He will show which term and sum insured fit your budget.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like to compare term insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Every term plan here can be reviewed later as your life changes.

**Layout notes**

- Hero photo: a young adult with car keys or in front of a first apartment.
- Three cards in one row. Add a simple horizontal bar graphic showing 10, 20 and 30-year terms against an age line from 25 to 55.

### 2.2 Term insurance · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Term insurance"
- Slug: /insurance/term-insurance/26-to-35
- Audience: newlyweds and new parents taking on a mortgage, many commuting into New Kingston.

**Hero**

- Headline: Match your cover to your mortgage.
- Sub-headline: If you're signing for a home, a term plan can run for the same 20, 25 or 30 years, so the house stays with your family whatever happens.
- Primary CTA: "Look at my mortgage cover" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Mortgage creditor cover pays the lender, not your family, and it shrinks as the loan reduces. Your partner still needs income for childcare, school and daily living.

A separate term plan pays your family directly and can be sized for both the mortgage and those living costs.

**Carrier and product solutions**

- **Guardian Life · Flexi-Term Special.** Designed for long-term loans and mortgages. 10 to 30-year terms from J$5M, with 20% to 40% of premiums returned at expiry. *Why it fits:* built for the mortgage years.
- **Sagicor Life · Super Term with Return of Premium.** 15 to 30-year terms from J$5M. The rider returns up to 100% of premiums at the end of the term. Converts to permanent cover. *Why it fits:* a mortgage-length term with money back.
- **JN Life · JN Life Term Series.** 10 to 30-year terms from J$5M with accidental death and disability waiver riders. *Why it fits:* the disability waiver keeps cover in force if you cannot work.
- *Why plan this with Joanson:* Joanson lines up the term with your mortgage end date and your children's ages.

**Request Brochure**

- Headline: Get the mortgage protection brochures
- Value statement: See how each plan handles return of premium and riders.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Flexi-Term Special / Sagicor Super Term / JN Life Term Series / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Size your cover with Joanson
- Body: Share your mortgage amount, its end date and your household costs. Joanson works out the sum insured and term that cover them.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like term insurance for my mortgage."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains the difference between creditor cover and your own term plan before you decide.

**Layout notes**

- Hero photo: a couple receiving keys to a home.
- Three cards. Add a two-column comparison under the cards: "Mortgage creditor cover" vs "Your own term plan" (who gets paid, does cover reduce, can you move it).

### 2.3 Term insurance · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Term insurance"
- Slug: /insurance/term-insurance/36-to-45
- Audience: main earners who need income replacement until their children are independent.

**Hero**

- Headline: Replace your income until the children are grown.
- Sub-headline: Term insurance from J$5M covers the years your family depends on you most. The longest terms are still open to you.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

If your income stopped, your family would need it replaced for years, not months. Group cover at work rarely comes close.

The 30-year term closes at 45 with JN Life and Guardian and at 50 with Sagicor. After that, terms get shorter.

**Carrier and product solutions**

- **Sagicor Life · Super Term.** 30-year term open to 50, 25-year to 55. Minimum J$5M. Banded pricing gives a discount on larger sums insured. *Why it fits:* the widest choice of long terms at your age.
- **JN Life · JN Life Term Series.** 30-year term open to 45. Accidental death and disability waiver riders. *Why it fits:* protects the premium if you become disabled.
- **Guardian Life · Flexi-Term Special.** 25-year term open to 50 and 30-year to 45, with up to 40% of premiums returned at expiry. *Why it fits:* money back if you outlive the term.
- *Why plan this with Joanson:* Joanson calculates income replacement from your actual salary and the years your children need support.

**Request Brochure**

- Headline: Get the income protection term brochures
- Value statement: Check each plan's maximum term at your age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / JN Life Term Series / Guardian Flexi-Term Special / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Work out your number with Joanson
- Body: Joanson multiplies what your family spends by the years they need it, then subtracts what you already have.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like to work out how much term insurance I need."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You get the calculation in writing to keep, whatever you decide.

**Layout notes**

- Hero photo: a parent helping a child with homework.
- Three cards. Link the site's Life Insurance Needs calculator under the cards.

### 2.4 Term insurance · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Term insurance"
- Slug: /insurance/term-insurance/46-to-55
- Audience: professionals and business owners with loans to clear and an estate to protect.

**Hero**

- Headline: Cover the debts you'll clear in the next 10 to 25 years.
- Sub-headline: A mortgage balance, a business loan, tuition. Term cover sized to each obligation means none of them passes to your family.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

At this age obligations have end dates. Paying for cover past those dates wastes money, and too little cover leaves debts behind.

The gap is cover that ends when the debt ends, plus a permanent layer for the estate.

**Carrier and product solutions**

- **Sagicor Life · Super Term.** 20-year term open to 60, 25-year to 55, renewable to 80. Converts to permanent cover up to five years before expiry. *Why it fits:* long terms remain open.
- **Guardian Life · Flexi-Term Special.** 10-year term to 65, 15-year to 60, 20-year to 55. Built for loans and estate planning. *Why it fits:* match each term to each loan.
- **Sagicor Life · Term for Life.** For estate protection and key-person cover, sum insured paid at nearest age 100 if in force. Ages 35 to 70. *Why it fits:* the permanent layer under the term cover.
- *Why plan this with Joanson:* Joanson can split cover across two plans so each debt has its own end date.

**Request Brochure**

- Headline: Get the term and estate brochures
- Value statement: See which terms remain open at your age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / Guardian Flexi-Term Special / Sagicor Term for Life / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: List your debts with Joanson
- Body: Joanson lines up each loan's balance and end date, then builds cover around them.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like term cover for my loans and estate."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Business owners can include key-person cover in the same review.

**Layout notes**

- Hero photo: a business owner at their premises.
- Three cards. Add a stepped graphic: three bars of different lengths (mortgage, business loan, estate) to show layered cover.

### 2.5 Term insurance · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Term insurance"
- Slug: /insurance/term-insurance/56-to-65
- Audience: people with a remaining loan or estate costs who need cover for a shorter period.

**Hero**

- Headline: Short-term cover for the obligations you still carry.
- Sub-headline: 5, 10 and 15-year terms remain open in your age band. Cover the loan or the estate gap without paying for decades you don't need.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many people reach 60 with a loan still running or an estate that would need cash to settle. Long terms have closed, but shorter terms remain.

The gap closes faster each year, as each term's maximum entry age passes.

**Carrier and product solutions**

- **Sagicor Life · Super Term.** 15-year term open to 65, 10-year to 70, 5-year to 75. Minimum J$5M. *Why it fits:* the widest choice of short terms.
- **Guardian Life · Flexi-Term Special.** 10-year term open to 65, with 20% of premiums returned at expiry. *Why it fits:* money back on a 10-year term.
- **JN Life · JN Life Term Series.** 10-year term open to 65 and 5-year term to 70. *Why it fits:* a short term with optional riders up to age 60.
- **Sagicor Life · Term for Life.** Open to 70 for estate protection. *Why it fits:* cover that lasts to nearest age 100.
- *Why plan this with Joanson:* Joanson checks which terms you can still enter and how long each window stays open.

**Request Brochure**

- Headline: Get the brochures for terms open at your age
- Value statement: Each plan's entry age limits are on page one.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / Guardian Flexi-Term Special / JN Life Term Series / Sagicor Term for Life / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Find your window with Joanson
- Body: Joanson checks your exact age against each plan's limits so you apply before a window closes.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like to know which term plans I can still get."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: These plans are medically underwritten. Joanson explains what that involves before you apply.

**Layout notes**

- Hero photo: a couple in their early 60s reviewing papers at a table.
- Four cards in a 2 x 2 grid. Add an "Open terms by age" table: 56 to 60, 61 to 65.

### 2.6 Term insurance · 66 or older

**Page metadata**

- Combination: "66 or older" + "Term insurance"
- Slug: /insurance/term-insurance/66-or-older
- Audience: retirees with an outstanding loan, a business interest or estate costs.

**Hero**

- Headline: Term cover is still possible after 65.
- Sub-headline: A small number of term plans accept new applicants up to 70 or 75. If you have a loan or an estate to protect, these are worth a look.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Most term plans close between 45 and 65. After that, the choice narrows to two Sagicor plans and JN Life's 5-year term.

If term cover is not available, guaranteed acceptance plans can still cover final costs. Those are on the 66 or older life insurance page.

**Carrier and product solutions**

- **Sagicor Life · Super Term.** 5-year term open to 75 and 10-year to 70, cover to 80. Minimum J$5M. *Why it fits:* the longest entry window for term cover.
- **JN Life · JN Life Term Series (5-year).** 5-year term open to 70. *Why it fits:* a second insurer to compare at the same term.
- **Sagicor Life · Term for Life.** Open to 70, sum insured paid at nearest age 100 if in force. *Why it fits:* estate protection that does not expire at 80.
- *Why plan this with Joanson:* Joanson tells you quickly whether term cover is realistic or whether a guaranteed acceptance plan suits you better.

**Request Brochure**

- Headline: Get the term brochures open after 65
- Value statement: Check the age limits and terms before you apply.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / JN Life Term Series / Sagicor Term for Life / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a straight answer from Joanson
- Body: Share your age and what you want covered. Joanson tells you which plans are open and what each would involve.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like to know if I can get term insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: If term cover is not the right fit, Joanson shows you the alternatives.

**Layout notes**

- Hero photo: a retired professional at home.
- Three cards. Text link under the cards to page 1.6, "Plans that accept you regardless of health". Body text at 18px minimum.

### 2.7 Term insurance · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Term insurance"
- Slug: /insurance/term-insurance/all-ages
- Audience: visitors comparing term insurance without sharing their age.

**Hero**

- Headline: Large cover for the years that matter most.
- Sub-headline: Term insurance pays a fixed sum if you die within the term. Pick the length to match your mortgage, your children's ages or a business loan.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Term insurance is the most cover per dollar, but each plan sets a maximum entry age for each term length. Pick too late and the term you want has closed.

**Carrier and product solutions**

- **Sagicor Life · Super Term.** 5 to 30-year terms, renewable to 80, convertible. Entry to 75 (5-yr), 70 (10-yr), 65 (15-yr), 60 (20-yr), 55 (25-yr), 50 (30-yr).
- **Guardian Life · Flexi-Term Special.** 10 to 30-year terms with part of premiums returned at expiry. Entry to 65 (10-yr), 60 (15-yr), 55 (20-yr), 50 (25-yr), 45 (30-yr).
- **JN Life · JN Life Term Series.** 5 to 30-year terms with riders and optional investment. Entry 18 to 65 (5-yr to 70).
- **Sagicor Life · Term for Life.** Estate and key-person protection. Entry 35 to 70.
- *Why plan this with Joanson:* Joanson compares all four on the same cover and term once he knows your situation.

**Request Brochure**

- Headline: Get the term insurance brochures
- Value statement: Every brochure lists its entry ages by term.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / Guardian Flexi-Term Special / JN Life Term Series / Sagicor Term for Life / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson what you want covered. He matches the term and insurer to it.
- WhatsApp prefilled message: "Hi Joanson, I'd like to compare term insurance options."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a family home exterior.
- Four cards in a 2 x 2 grid. Under them, a table of maximum entry age by term length for each insurer.

## Landing pages 3: Health insurance

The library has no full benefit schedule for Guardian Individual Health, so its card describes the type of cover only. Build that card but keep it hidden until Joanson confirms its entry ages. The cash-benefit products on these pages are fully documented.

### 3.1 Health insurance · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Health insurance"
- Slug: /insurance/health-insurance/18-to-25
- Audience: young adults with no employer plan, contract workers, freelancers and those who have aged off a parent's plan.

**Hero**

- Headline: One hospital stay shouldn't wipe out your savings.
- Sub-headline: Without health cover, doctor visits, tests and surgery come out of your pocket. An individual plan puts a limit on what an illness or injury can cost you.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many people under 25 work on contract or in jobs without group health benefits. Others lose cover when they leave a parent's plan.

One emergency admission or a fracture can cost more than months of savings. The gap is medical expense cover you hold yourself.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Individual medical expense cover with plan levels starting at "Essential". Benefit schedule on request. *Why it fits:* cover that does not depend on an employer.
- **JN Life · JN Life AIDE.** J$1M to J$6M on first diagnosis of 13 critical illnesses, paid again on recurrence. No medical exam. Ages 18 to 60. *Why it fits:* cash if a serious illness stops your income.
- **Sagicor Life · Cancer Plus.** Pays a lump sum on first diagnosis of cancer, no medical exam, with free screening at the Jamaica Cancer Society and a full premium refund if no claim is made by 75 or the 20th anniversary. Ages 18 to 64. *Why it fits:* cash for costs a medical plan does not cover, such as lost income.
- *Why plan this with Joanson:* Joanson explains deductibles, co-pays and limits in plain terms before you choose.

**Request Brochure**

- Headline: Get the health plan brochures
- Value statement: See what each plan pays at the doctor, the pharmacy and the hospital.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / JN Life AIDE / Sagicor Cancer Plus / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Find a health plan that fits your budget
- Body: Tell Joanson how often you see a doctor and what you can spend each month. He compares plans on what you would actually pay.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like to look at health insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains any waiting periods and exclusions before you apply.

**Layout notes**

- Hero photo: a young freelancer working on a laptop.
- Three cards. Add a three-item explainer strip above the cards: "Deductible", "Co-pay", "Annual limit", each with one plain sentence.

### 3.2 Health insurance · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Health insurance"
- Slug: /insurance/health-insurance/26-to-35
- Audience: couples planning a pregnancy, new parents and workers whose group plan has gaps for dependants.

**Hero**

- Headline: Cover your growing family's medical costs.
- Sub-headline: Pregnancy, a newborn and childhood illnesses bring medical bills. The right mix of health cover and cash benefits keeps those bills from becoming debt.
- Primary CTA: "Look at my family's coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Group health plans often limit dependant cover, and pregnancy complications can bring costs well beyond a standard delivery.

The gap is medical cover for each family member plus cash if a serious illness or complication strikes.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Individual and family medical expense cover. Benefit schedule on request. *Why it fits:* fills dependant gaps in a group plan.
- **Sagicor Life · Total Woman.** Critical illness and life cover for women, with pregnancy complication and newborn benefits for women under 45. *Why it fits:* cash if a pregnancy does not go to plan.
- **JN Life · JN Life Family AIDE.** Critical illness cover for you and up to five family members, including children from birth. Family members are covered at 50% of your sum insured. *Why it fits:* one plan protects the whole household against a serious diagnosis.
- *Why plan this with Joanson:* new parents are Joanson's focus. He checks your group plan first so you only pay for what is missing.

**Request Brochure**

- Headline: Get the family health brochures
- Value statement: Compare medical cover and cash benefits for every family member.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / Sagicor Total Woman / JN Life Family AIDE / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Check your group plan with Joanson
- Body: Send Joanson your group plan summary. He will show what it covers for your partner and children and where the gaps are.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like health cover for my family."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: If your group plan already covers you well, Joanson will say so.

**Layout notes**

- Hero photo: a pregnant woman with her partner, or parents with a newborn.
- Three cards. Add a "Who is covered" row of icons: you, partner, child.

### 3.3 Health insurance · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Health insurance"
- Slug: /insurance/health-insurance/36-to-45
- Audience: parents and professionals whose health cover is tied to their job, or who are self-employed.

**Hero**

- Headline: Keep your family covered, whatever happens at work.
- Sub-headline: If your health cover comes with your job, it ends with your job. An individual plan stays with you.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

A redundancy, a career change or starting a business can leave a family without health cover overnight. Getting new cover later can be harder if a condition has developed.

The gap is portable medical cover, plus cash for a serious illness that also replaces income.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Medical expense cover you own. Benefit schedule on request. *Why it fits:* does not end when a job ends.
- **Sagicor Life · Cancer Plus.** Lump sum on first cancer diagnosis, up to J$8M to age 50. No medical exam. *Why it fits:* cash beyond what a medical plan pays.
- **JN Life · JN Life AIDE.** Pays J$1M to J$6M on first diagnosis of 13 critical illnesses and again on recurrence, without reducing cover. No medical exam. Ages 18 to 60. *Why it fits:* cash for income loss that a medical plan does not pay.
- *Why plan this with Joanson:* Joanson compares individual plans against your current group plan so there is no gap during a job change.

**Request Brochure**

- Headline: Get the portable health cover brochures
- Value statement: Compare benefits you would keep whatever happens at work.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / Sagicor Cancer Plus / JN Life AIDE / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan your cover with Joanson
- Body: Whether you are changing jobs or self-employed, Joanson builds cover that stays with you.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like health insurance I own myself."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains how pre-existing conditions are treated before you apply.

**Layout notes**

- Hero photo: a self-employed professional in their own workspace.
- Three cards.

### 3.4 Health insurance · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Health insurance"
- Slug: /insurance/health-insurance/46-to-55
- Audience: people facing rising medical costs and a higher chance of serious diagnosis.

**Hero**

- Headline: Medical costs rise with age. Your cover should too.
- Sub-headline: Medical cover plus a cash benefit for a serious diagnosis means treatment decisions are made on what you need, not what you can afford.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Cancer and heart disease become more common after 45. Jamaica has the highest incidence of prostate cancer in the world for men over 50, according to Sagicor's Cancer Plus brochure.

Medical plans have annual limits. Treatment and time off work can exceed them, which is where a cash benefit helps.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Medical expense cover. Benefit schedule on request. *Why it fits:* pays doctors and hospitals.
- **Sagicor Life · Cancer Plus.** Lump sum on first cancer diagnosis: up to J$8M to age 50 and J$7M at 51 to 60. Free screening at the Jamaica Cancer Society. *Why it fits:* cash beyond the medical plan's limits.
- **Sagicor Life · Ultra Lifeline.** Pays on death or first diagnosis of 30 listed conditions. Ages 20 to 60. *Why it fits:* a broad list of conditions in one plan.
- *Why plan this with Joanson:* Joanson layers medical cover and cash benefits so each covers what the other does not.

**Request Brochure**

- Headline: Get the brochures for medical and cash cover
- Value statement: See how the two kinds of cover work together.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / Sagicor Cancer Plus / Sagicor Ultra Lifeline / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your cover with Joanson
- Body: Joanson looks at your current medical plan and shows where a serious diagnosis would leave you paying.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like to review my health cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Cancer Plus is issued without a medical exam, using a short application form.

**Layout notes**

- Hero photo: a man in his 50s with his family.
- Three cards. Show the Jamaica Cancer Society screening benefit as a highlighted line on the Cancer Plus card.

### 3.5 Health insurance · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Health insurance"
- Slug: /insurance/health-insurance/56-to-65
- Audience: people approaching retirement whose group health plan will end.

**Hero**

- Headline: Retiring soon? Plan for the health cover you'll lose.
- Sub-headline: Group health cover usually stops when employment stops. Arranging your own cover before you retire avoids a gap at the age you need cover most.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many retirees discover their health cover ended with their last payslip. Some group plans offer a conversion option, with a deadline attached.

The gap is individual medical cover in place before retirement, plus cash benefits while they are still open to you.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Individual medical expense cover. Entry ages to confirm. *Why it fits:* replaces group cover.
- **Sagicor Life · Cancer Plus.** Up to J$7M at 51 to 60 and J$4M at 61 to 64. No medical exam. *Why it fits:* one of the last cash benefits open in this band.
- **Sagicor Life · Purple Shield.** Pays 10% of the sum insured if an accident keeps you in hospital 7 days or more, plus life cover. Ages 18 to 75 (accident benefits to issue age 70). *Why it fits:* cash for an accident hospital stay.
- *Why plan this with Joanson:* Joanson checks your group plan's conversion option and its deadline first.

**Request Brochure**

- Headline: Get the brochures for life after group cover
- Value statement: Compare what you can hold yourself once you retire.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / Sagicor Cancer Plus / Sagicor Purple Shield / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan the switch with Joanson
- Body: Tell Joanson your planned retirement date. He will map what ends, what you can convert and what to replace.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like to plan my health cover for retirement."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson tells you clearly if a plan will not accept you at your age, and what the alternatives are.

**Layout notes**

- Hero photo: a professional on their last day at work, colleagues around them.
- Three cards. Add a three-step timeline: "Before you retire", "Retirement date", "After".

### 3.6 Health insurance · 66 or older

**Page metadata**

- Combination: "66 or older" + "Health insurance"
- Slug: /insurance/health-insurance/66-or-older
- Audience: retirees paying medical costs from a pension or savings.

**Hero**

- Headline: Protect your retirement savings from medical bills.
- Sub-headline: Medical costs tend to rise in retirement while income stays fixed. Joanson will check which health plans accept you and what they cover.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Individual health plans set entry age limits, and few documents in Joanson's library cover new applicants over 65. This page does not promise cover. It offers a clear answer on what is available.

Where medical cover is not available, a guaranteed acceptance plan can still cover final costs, so savings stay with your family.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Entry ages to confirm.
- **JN Life · JN Life COMFORT.** Guaranteed issue to 76, from J$250K to J$5M at 66 to 76. *Why it fits:* final costs covered whatever your health.
- **Sagicor Life · Purple Shield.** Pays 50% of the death benefit early on terminal illness after 2 years in force, with claims paid within 48 hours of complete forms. Open to 75. *Why it fits:* early cash if an illness becomes terminal.
- **Guardian Life · Instant Coverage Plan.** Accepted regardless of health up to 76, up to J$2M from age 65, no premiums after 20 years. *Why it fits:* certain cover for final costs.
- *Why plan this with Joanson:* Joanson checks each insurer's age limits for you, so you only apply where you will be considered.

**Request Brochure**

- Headline: Get the brochures for plans after 65
- Value statement: Joanson sends only plans that accept your age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / JN Life COMFORT / Sagicor Purple Shield / Guardian Instant Coverage Plan / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a straight answer from Joanson
- Body: Share your age and current cover. Joanson tells you what is possible and what it would involve.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like to know what health cover I can get."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You get a clear answer either way.

**Layout notes**

- Hero photo: a retired couple outdoors.
- Four cards in a 2 x 2 grid. Do not publish the Guardian Individual Health card until its entry ages are confirmed. Body text at 18px minimum and Call button first on mobile.

### 3.7 Health insurance · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Health insurance"
- Slug: /insurance/health-insurance/all-ages
- Audience: visitors comparing health cover without sharing their age.

**Hero**

- Headline: Health cover that limits what illness can cost you.
- Sub-headline: Medical expense cover pays the doctor and the hospital. Cash benefits pay you. Most people need some of both.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Medical plans have limits, co-pays and exclusions. A serious illness also means time off work, which no medical plan replaces.

The gap is usually one of the two: no medical cover at all, or medical cover with no cash behind it.

**Carrier and product solutions**

- **Guardian Life · Guardian Individual Health.** Individual medical expense cover.
- **Sagicor Life · Total Woman.** Critical illness and life cover for women, with pregnancy benefits under 45. Ages 18 to 65.
- **Sagicor Life · Cancer Plus.** Lump sum on first cancer diagnosis. Ages 18 to 64.
- **JN Life · JN Life AIDE.** Lump sum on 13 critical illnesses, paid again on recurrence. Ages 18 to 60.
- **JN Life · JN Life Family AIDE.** Critical illness cover for you and up to five family members.
- *Why plan this with Joanson:* Joanson shows which mix of medical and cash cover suits your situation.

**Request Brochure**

- Headline: Get the health insurance brochures
- Value statement: Pick a plan or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Individual Health / Sagicor Total Woman / Sagicor Cancer Plus / JN Life AIDE / JN Life Family AIDE / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson who needs cover and what you spend on medical costs now.
- WhatsApp prefilled message: "Hi Joanson, I'd like to compare health insurance options."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a family at a clinic reception, calm and everyday.
- Five cards: one medical card first, labelled "Pays your medical bills", then four cash cards labelled "Pays you".

## Landing pages 4: Critical illness insurance

### 4.1 Critical illness insurance · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/18-to-25
- Audience: young earners with little savings, often supporting family, who could not afford months off work.

**Hero**

- Headline: A serious diagnosis shouldn't become a financial crisis.
- Sub-headline: Critical illness cover pays you a lump sum on diagnosis, to spend on treatment, bills or time off. Starting young means the widest choice of plans.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Serious illness is not only a later-life risk. When it strikes young, there is usually no savings cushion and no sick leave long enough to cover recovery.

The gap is cash in hand the moment a diagnosis is confirmed.

**Carrier and product solutions**

- **JN Life · JN Life AIDE.** J$1M, 2M, 4M or 6M on first diagnosis of 13 critical illnesses, and paid again if a covered illness recurs, without reducing your cover. No medical exam. Cover to 80. Ages 18 to 60. *Why it fits:* the claim does not end the plan.
- **Sagicor Life · Maximum Protector.** Non-medical plan combining J$500K to J$4M of critical illness cover with life cover, accident benefits and cash value. Ages 18 to 60. *Why it fits:* several protections in one plan.
- **Sagicor Life · Cancer Plus.** Lump sum on first cancer diagnosis, up to J$8M to age 50. Full premium refund if no claim by 75 or the 20th anniversary. Ages 18 to 64. *Why it fits:* your premiums come back if you never claim.
- *Why plan this with Joanson:* condition lists differ between plans. Joanson shows exactly what each one pays for.

**Request Brochure**

- Headline: Get the critical illness brochures
- Value statement: Compare covered conditions, waiting periods and payouts.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life AIDE / Sagicor Maximum Protector / Sagicor Cancer Plus / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Compare the condition lists with Joanson
- Body: Joanson puts the plans side by side so you see which illnesses each one covers.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like to look at critical illness cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: All three plans here are issued without a medical exam.

**Layout notes**

- Hero photo: a young worker on the job, active and capable.
- Three cards. Add a "Lump sum, paid to you" explainer icon row: diagnosis, claim, cash.

### 4.2 Critical illness insurance · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/26-to-35
- Audience: engaged couples, newlyweds and new parents.

**Hero**

- Headline: Protect your whole family against a serious diagnosis, in one plan.
- Sub-headline: Cover for you, your partner and your children, plus benefits built for mothers. If illness strikes anyone in the house, the money is there.
- Primary CTA: "Look at my family's coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

When a partner or child falls seriously ill, one parent often stops working to care for them. The household loses income just as costs go up.

The gap is a lump sum for any family member's diagnosis, not only the main earner's.

**Carrier and product solutions**

- **JN Life · JN Life Family AIDE.** Critical illness cover for you and up to five family members, including your spouse, children from birth, parents and in-laws. Family members are covered at 50% of your sum insured. *Why it fits:* the whole household in one plan.
- **Sagicor Life · Total Woman.** Covers 15 critical illnesses, including conditions specific to women, with pregnancy complication and newborn benefits for women under 45. Ages 18 to 65. *Why it fits:* made for mothers and mothers-to-be.
- **Guardian Life · Guardian Achiever with Juvenile Critical Illness rider.** An education plan for a child aged 1 to 15 with a rider paying a lump sum on illnesses including cancer, cerebral palsy, cystic fibrosis and heart attack. *Why it fits:* education funding and child illness cover together.
- *Why plan this with Joanson:* New families are Joanson's focus. He builds one plan around everyone in your household.

**Request Brochure**

- Headline: Get the family critical illness brochures
- Value statement: See how each family member is covered.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life Family AIDE / Sagicor Total Woman / Guardian Achiever / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Cover your household with Joanson
- Body: List who lives with you and depends on you. Joanson shows how to cover each person.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like critical illness cover for my family."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Family AIDE is issued without a medical exam.

**Layout notes**

- Hero photo: parents with a toddler.
- Three cards. Family AIDE card shows a row of six person icons with "You + up to 5".

### 4.3 Critical illness insurance · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/36-to-45
- Audience: main earners with a mortgage and children, whose income would stop during treatment.

**Hero**

- Headline: If illness stops your income, your mortgage won't stop.
- Sub-headline: A critical illness lump sum keeps the household running while you focus on recovery. Some plans pay again if the illness returns.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Treatment for cancer or a heart condition can mean months away from work. Sick leave runs out and the mortgage, school fees and bills continue.

The gap is enough cash to replace income for the length of a typical recovery.

**Carrier and product solutions**

- **JN Life · JN Life AIDE.** J$1M to J$6M on first diagnosis and again on recurrence, without reducing cover. Includes a 2-month premium waiver if you become unemployed and up to J$15K for ambulance costs. Ages 18 to 60. *Why it fits:* protection that survives a claim.
- **Sagicor Life · Ultra Lifeline.** Pays on death or first diagnosis of 30 listed conditions, from Alzheimer's to stroke. Ages 20 to 60. *Why it fits:* one of the broadest condition lists.
- **Guardian Life · Guardian Life Evolution with New Life Plus.** Life cover and savings, with a critical illness rider of J$500K to J$6M for ages 16 to 55. *Why it fits:* life, illness and savings in one plan.
- *Why plan this with Joanson:* Joanson sizes the lump sum to your monthly costs and the length of treatment.

**Request Brochure**

- Headline: Get the income protection brochures
- Value statement: Compare recurrence cover, condition lists and extra benefits.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life AIDE / Sagicor Ultra Lifeline / Guardian Life Evolution / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Work out your lump sum with Joanson
- Body: Share your monthly household costs. Joanson shows how many months each sum insured would cover.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like to look at critical illness cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains each plan's waiting period before you apply.

**Layout notes**

- Hero photo: a parent at home with their teenagers.
- Three cards. Add a small calculator line under the cards: "Monthly costs x months of recovery = cover needed".

### 4.4 Critical illness insurance · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/46-to-55
- Audience: adults whose cancer and heart risk is rising, including men over 50 concerned about prostate cancer.

**Hero**

- Headline: Put critical illness cover in place while the best plans are still open.
- Sub-headline: Several plans stop accepting new applicants at 60. Cover arranged now pays a lump sum on diagnosis, and some plans need no medical exam.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Jamaica has the highest incidence of prostate cancer in the world for men over 50, according to Sagicor's Cancer Plus brochure. The same brochure notes breast cancer is being diagnosed in younger women too.

The gap widens after 50: maximum cover falls and plans start to close.

**Carrier and product solutions**

- **Sagicor Life · Cancer Plus.** Up to J$8M to age 50 and J$7M at 51 to 60. No medical exam. Free screening at the Jamaica Cancer Society. Full premium refund if no claim by 75 or the 20th anniversary. *Why it fits:* targeted cover for the most common serious diagnosis.
- **JN Life · JN Life AIDE.** J$1M to J$6M, paid on first diagnosis and on recurrence. No medical exam. Open to 60. *Why it fits:* 13 conditions with recurrence cover.
- **Sagicor Life · Ultra Lifeline.** 30 listed conditions. Open to 60. *Why it fits:* the broadest list while it remains open.
- *Why plan this with Joanson:* Joanson checks the cap at your exact age so you get the most cover available.

**Request Brochure**

- Headline: Get the brochures before the age limits apply
- Value statement: Each brochure shows the maximum cover at your age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Cancer Plus / JN Life AIDE / Sagicor Ultra Lifeline / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Check your limits with Joanson
- Body: Joanson tells you which plans accept you and the most each will pay at your age.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like to look at critical illness cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Two of the three plans are issued without a medical exam.

**Layout notes**

- Hero photo: a man in his 50s with his partner.
- Three cards, Cancer Plus first. A highlighted line with the screening benefit.

### 4.5 Critical illness insurance · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/56-to-65
- Audience: people in the last age band where new critical illness cover is issued.

**Hero**

- Headline: The last window for critical illness cover is open.
- Sub-headline: Most critical illness plans close to new applicants between 60 and 65. If you are in this band, the plans below are still available.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

In Joanson's brochure library, no critical illness plan accepts new applicants past 65. After that, cover for serious illness has to come from savings.

The gap is cover arranged before your birthday moves you out of each plan's limit.

**Carrier and product solutions**

- **JN Life · JN Life AIDE.** Open to 60. J$1M to J$6M, no medical exam, cover to 80.
- **Sagicor Life · Maximum Protector.** Open to 60. J$500K to J$4M of critical illness cover with life and accident benefits, no medical exam.
- **Sagicor Life · Cancer Plus.** Open to 64. Up to J$7M at 51 to 60 and J$4M at 61 to 64. No medical exam.
- **Sagicor Life · Total Woman.** Open to women up to 65. Critical illness cover expires at 80.
- *Why plan this with Joanson:* Joanson checks which of the four you can still enter and helps you apply before a limit passes.

**Request Brochure**

- Headline: Get the brochures for plans still open to you
- Value statement: Each plan's age limit is shown on its card.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life AIDE / Sagicor Maximum Protector / Sagicor Cancer Plus / Sagicor Total Woman / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Find your window with Joanson
- Body: Joanson checks your exact age against each plan's limit.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like to know which critical illness plans I can still get."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Three of the four plans are issued without a medical exam.

**Layout notes**

- Hero photo: a couple in their early 60s.
- Four cards in a 2 x 2 grid, each with a prominent "Open to age X" tag.

### 4.6 Critical illness insurance · 66 or older

**Page metadata**

- Combination: "66 or older" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/66-or-older
- Audience: retirees looking for cover against serious illness.

**Hero**

- Headline: Serious illness cover after 65: here are your real options.
- Sub-headline: Standalone critical illness plans close before 66. Some life plans still pay part of the benefit early on a terminal illness, and Joanson can review what you already hold.
- Primary CTA: "Review my options" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

None of the critical illness brochures in Joanson's library accept new applicants at 66 or older. This page says so plainly rather than sell a plan that does not exist.

What remains: life plans with terminal illness benefits, and a review of any critical illness cover you bought earlier that may still be in force to 80.

**Carrier and product solutions**

- **JN Life · JN Life COMFORT.** Guaranteed issue to 76. Pays 50% of the benefit on terminal illness once the plan has run 2 years. *Why it fits:* early cash with guaranteed acceptance.
- **Sagicor Life · Purple Shield.** Open to 75. Pays 50% of the death benefit on terminal illness after 2 years in force. *Why it fits:* early cash plus fast claims.
- **Guardian Life · Instant Coverage Plan.** Accepted regardless of health to 76. *Why it fits:* final costs covered whatever your medical history.
- *Why plan this with Joanson:* Joanson reviews your existing policies first. Plans such as JN Life AIDE and Total Woman keep cover in force to 80 if bought earlier.

**Request Brochure**

- Headline: Get the brochures for plans open after 65
- Value statement: See how each plan pays on terminal illness.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life COMFORT / Sagicor Purple Shield / Guardian Instant Coverage Plan / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Have Joanson review what you already have
- Body: Send Joanson your existing policy schedules. He will confirm what is still in force and what is left to arrange.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like to review my illness cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You get a clear answer, including when the answer is that you are already well covered.

**Layout notes**

- Hero photo: a retired couple reading together.
- Three cards. Body text at 18px minimum and Call button first on mobile. Link to page 1.6.

### 4.7 Critical illness insurance · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Critical illness insurance"
- Slug: /insurance/critical-illness-insurance/all-ages
- Audience: visitors comparing critical illness cover without sharing their age.

**Hero**

- Headline: A lump sum on diagnosis, to spend however you need.
- Sub-headline: Critical illness cover pays you directly when a covered illness is diagnosed. Each plan has its own conditions and its own age window.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Plans differ on which illnesses they cover, whether they pay again on recurrence, and the age at which they stop accepting applicants. Choosing on price alone can leave the condition you need covered off the list.

**Carrier and product solutions**

- **JN Life · JN Life AIDE.** 13 conditions, pays on recurrence. Ages 18 to 60.
- **JN Life · JN Life Family AIDE.** You plus up to 5 family members. Ages 18 to 60, children from birth.
- **Sagicor Life · Cancer Plus.** Cancer only, premium refund if no claim. Ages 18 to 64.
- **Sagicor Life · Ultra Lifeline.** 30 conditions. Ages 20 to 60.
- **Sagicor Life · Total Woman.** Built for women, pregnancy benefits under 45. Ages 18 to 65.
- **Sagicor Life · Maximum Protector.** Critical illness plus life and accident cover. Ages 18 to 60.
- *Why plan this with Joanson:* Joanson filters these six plans down to the ones that match your age and concerns.

**Request Brochure**

- Headline: Get the critical illness brochures
- Value statement: Pick one or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (all six plans above / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson what worries you most. He shows which plans cover it.
- WhatsApp prefilled message: "Hi Joanson, I'd like to compare critical illness cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a family walking together.
- Six cards in a 3 x 2 grid, each tagged with its age window. Link the site's Critical Illness Costs calculator.

## Landing pages 5: Personal accident

### 5.1 Personal accident · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Personal accident"
- Slug: /insurance/personal-accident/18-to-25
- Audience: young workers who drive, ride or commute daily, including those in physical or field jobs.

**Hero**

- Headline: An accident can stop your pay. This keeps it coming.
- Sub-headline: Personal accident cover pays weekly income while you recover, plus lump sums for serious injury. It is sold in units, so you choose the level that fits your budget.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Road accidents and workplace injuries are a daily risk for anyone on the road or on site. Young workers often have the least sick leave and the least savings.

The gap is income while you cannot work, and cash for a permanent injury.

**Carrier and product solutions**

- **Sagicor Life · Total Protector.** Accidental death, dismemberment, permanent total disability, accident medical reimbursement, in-hospital surgical expense and accident and sickness disability income. Ages 18 to 50, renewable to 55. *Why it fits:* income cover for sickness as well as accidents.
- **Sagicor Life · Accident Protector.** Accidental death, dismemberment, accident in-hospital income and accident disability income. Ages 18 to 50. *Why it fits:* a leaner accident-only option.
- **Guardian Life · Guardian Angel.** Non-medical plan from J$1M with accidental disablement benefits, total and permanent disability, 10% of the accident sum assured after 7 days in hospital and 25% extra if injured while wearing a seatbelt, helmet or flying as a paying passenger. Ages 18 to 70. *Why it fits:* a reward for riding and driving safely.
- *Why plan this with Joanson:* your job affects your cover and price. Joanson matches your occupation to the right plan class.

**Request Brochure**

- Headline: Get the accident cover brochures
- Value statement: See the benefit schedule for each injury and the weekly income amounts.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Total Protector / Sagicor Accident Protector / Guardian Angel / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Match cover to your job with Joanson
- Body: Tell Joanson what you do for work and how you get there. He shows which plan and occupation class apply.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like personal accident cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Guardian Angel is issued without a medical exam.

**Layout notes**

- Hero photo: a young motorcyclist in a helmet, or a technician on site.
- Three cards. Add an icon strip: weekly income, hospital stay, permanent injury.

### 5.2 Personal accident · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Personal accident"
- Slug: /insurance/personal-accident/26-to-35
- Audience: young families and single parents, including one-income households.

**Hero**

- Headline: Cover the whole family against accidents, on one plan.
- Sub-headline: You, your partner and your children, covered for accidental injury, hospital costs and lost income. Single parents have a plan built for them too.
- Primary CTA: "Look at my family's coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Children get hurt, and parents lose work days caring for them. If the main earner is injured, the household loses income at once.

The gap is one plan that pays for injuries to any family member and replaces income when the earner cannot work.

**Carrier and product solutions**

- **Sagicor Life · Family Protector.** Covers you, your spouse and each dependent child for accidental death, dismemberment, permanent disability, accident medical costs, ambulance and disability income. Ages 20 to 50. Children 1 to 18, or to 23 in full-time study. *Why it fits:* the household on one policy.
- **Sagicor Life · Single Parent Protector.** The same benefits for you and each dependent child, without spouse cover. Ages 20 to 50. *Why it fits:* built for single-parent homes.
- **Guardian Life · Guardian Angel.** Non-medical, J$1M to J$14M, with accidental disablement, in-hospital and terminal illness benefits. Ages 18 to 70. *Why it fits:* larger lump sums for the main earner.
- *Why plan this with Joanson:* new parents are Joanson's focus. He combines family accident cover with a larger plan on the main earner.

**Request Brochure**

- Headline: Get the family accident brochures
- Value statement: See what each family member is covered for.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Family Protector / Sagicor Single Parent Protector / Guardian Angel / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Set up family cover with Joanson
- Body: Tell Joanson who is in your household. He shows the benefits each person would receive.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like accident cover for my family."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Students stay covered to 23 while in full-time study.

**Layout notes**

- Hero photo: a parent teaching a child to ride a bicycle.
- Three cards. Family Protector card shows how claims split: spouse 50%, child 10% of most benefits, ambulance 100%.

### 5.3 Personal accident · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Personal accident"
- Slug: /insurance/personal-accident/36-to-45
- Audience: main earners with families, often driving daily.

**Hero**

- Headline: If an accident keeps you off work, your bills still arrive.
- Sub-headline: Weekly income while you recover, lump sums for serious injury and cover for your family. Add it on its own or alongside your life plan.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Most life plans pay on death. An accident that leaves you alive but unable to work can be harder on a family's finances.

The gap is income and lump sums for injury, not only death.

**Carrier and product solutions**

- **Sagicor Life · Family Protector.** You, your spouse and children covered for accident and sickness disability income, medical costs and permanent injury. Ages 20 to 50. *Why it fits:* family-wide accident cover.
- **Guardian Life · Guardian Angel.** J$1M to J$14M with accidental disablement up to age 65 or the 5th policy anniversary, total and permanent disability and in-hospital benefits. Ages 18 to 70. *Why it fits:* larger cover on the main earner.
- **Accidental death and dismemberment rider (Sagicor Super Term or JN Life Term Series).** Adds accident benefits to a term plan. JN Life's rider is available to 60. *Why it fits:* one premium for term and accident cover.
- *Why plan this with Joanson:* Joanson checks what your existing plans already cover so you do not pay twice.

**Request Brochure**

- Headline: Get the accident protection brochures
- Value statement: Compare stand-alone plans with riders on your existing cover.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Family Protector / Guardian Angel / Accident rider on a term plan / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your accident cover with Joanson
- Body: Send your current policy schedules. Joanson shows where an injury would leave you without income.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like to look at personal accident cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Adding a rider can be simpler than a new policy. Joanson explains both.

**Layout notes**

- Hero photo: a parent driving with children in the back seat, seatbelts on.
- Three cards.

### 5.4 Personal accident · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Personal accident"
- Slug: /insurance/personal-accident/46-to-55
- Audience: established earners who want accident cover before entry limits apply.

**Hero**

- Headline: Accident cover with weekly income closes to new applicants at 50.
- Sub-headline: Sagicor's protectors accept new applicants to 50 and renew to 55. Plans with accident benefits stay open to 70. Here is what fits your age.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Recovery from an injury takes longer with age, so lost income lasts longer too.

If you are 46 to 50, you can still enter Sagicor's protectors. From 51, the choice moves to plans with accident benefits attached.

**Carrier and product solutions**

- **Sagicor Life · Total, Accident or Family Protector.** Weekly income and injury benefits. Entry to 50, renewable to 55. *Why it fits:* weekly income while you recover.
- **Guardian Life · Guardian Angel.** J$1M to J$14M, non-medical, with accidental disablement, in-hospital and total and permanent disability benefits. Entry to 70. *Why it fits:* open past 50.
- **Sagicor Life · Purple Shield.** Life cover with accident benefits: up to 125% of the sum insured on accidental death, dismemberment and permanent disability payments, and 10% after 7 days in hospital from an accident. Entry to 75 (accident benefits to issue age 70). *Why it fits:* accident and life cover in one plan.
- *Why plan this with Joanson:* Joanson tells you which plans you can still enter on your current birthday.

**Request Brochure**

- Headline: Get the accident brochures open at your age
- Value statement: Each card shows its entry age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Protectors / Guardian Angel / Sagicor Purple Shield / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Check your options with Joanson
- Body: Share your age and job. Joanson tells you which plans you can still enter.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like personal accident cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Guardian Angel is issued without a medical exam.

**Layout notes**

- Hero photo: a man in his 50s jogging or cycling.
- Three cards, each with an "Open to age X" tag.

### 5.5 Personal accident · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Personal accident"
- Slug: /insurance/personal-accident/56-to-65
- Audience: people nearing retirement who still drive, work or travel.

**Hero**

- Headline: Accident cover is still open to you up to 70.
- Sub-headline: A fall or a road accident can bring hospital costs and a long recovery. These plans pay cash for injury and hospital stays.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Injuries in this age band often mean longer hospital stays. Many people lose accident cover when they leave an employer plan.

**Carrier and product solutions**

- **Guardian Life · Guardian Angel.** Non-medical, entry to 70. Accidental disablement benefits, total and permanent disability, 10% in-hospital benefit after 7 days, 25% extra for injuries while belted, helmeted or on a scheduled flight. *Why it fits:* the broadest accident cover open at your age.
- **Sagicor Life · Purple Shield.** Accident benefits for issue ages up to 70: dismemberment, permanent disability, 10% after 7 days in hospital, up to 125% on accidental death. *Why it fits:* life and accident cover together.
- **Guardian Life · Instant Coverage Plan.** Accepted regardless of health up to 76. Full sum assured on accidental death from day one. *Why it fits:* accidental death cover with certain acceptance.
- *Why plan this with Joanson:* Joanson compares the injury schedules so you know what each plan pays.

**Request Brochure**

- Headline: Get the accident brochures for your age
- Value statement: Compare the injury schedules side by side.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Angel / Sagicor Purple Shield / Guardian Instant Coverage Plan / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Walk through the benefits with Joanson
- Body: Joanson explains what each plan pays for hospital stays and permanent injury.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like personal accident cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Guardian Angel is issued without a medical exam.

**Layout notes**

- Hero photo: a couple walking on the beach.
- Three cards.

### 5.6 Personal accident · 66 or older

**Page metadata**

- Combination: "66 or older" + "Personal accident"
- Slug: /insurance/personal-accident/66-or-older
- Audience: active retirees concerned about falls and road accidents.

**Hero**

- Headline: Accident cover after 65, while you stay active.
- Sub-headline: Guardian Angel accepts new applicants up to 70, with no medical exam. After 70, a guaranteed acceptance plan still pays in full on accidental death from day one.
- Primary CTA: "See what I qualify for" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Accident benefits on most plans stop for new applicants at 70. Between 66 and 70 there is still a choice. After 70, cover focuses on accidental death.

**Carrier and product solutions**

- **Guardian Life · Guardian Angel.** Entry to 70. Non-medical. Accidental disablement, hospital and terminal illness benefits. *Why it fits:* full accident benefits while the window is open.
- **Sagicor Life · Purple Shield.** Entry to 75. Accident benefits apply only where the issue age is 70 or under. *Why it fits:* life cover with accident benefits to 70.
- **Guardian Life · Instant Coverage Plan.** Entry to 76, regardless of health. Full sum assured on accidental death from day one. *Why it fits:* certain cover after 70.
- *Why plan this with Joanson:* Joanson checks your exact age, since the right plan changes at 70.

**Request Brochure**

- Headline: Get the brochures for plans open after 65
- Value statement: Each card shows its age limit.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Angel / Sagicor Purple Shield / Guardian Instant Coverage Plan / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a straight answer from Joanson
- Body: Share your age. Joanson tells you which plans you can enter and what each pays.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like accident cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Guardian Angel is non-medical, and the Instant Coverage Plan accepts you regardless of health.

**Layout notes**

- Hero photo: a retiree gardening or walking.
- Three cards. Body text at 18px minimum and Call button first on mobile.

### 5.7 Personal accident · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Personal accident"
- Slug: /insurance/personal-accident/all-ages
- Audience: visitors comparing accident cover without sharing their age.

**Hero**

- Headline: Income and lump sums when an accident stops you.
- Sub-headline: Personal accident cover pays for injury, hospital stays and time off work. The right plan depends on your job, your family and your age.
- Primary CTA: "Look at my coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Life cover pays on death. Health cover pays the hospital. Neither replaces your income while you recover from an injury.

**Carrier and product solutions**

- **Sagicor Life · Total Protector / Accident Protector.** Income and injury benefits. Ages 18 to 50, renewable to 55.
- **Sagicor Life · Family Protector / Single Parent Protector.** Cover for your household. Ages 20 to 50.
- **Guardian Life · Guardian Angel.** Non-medical accident and disability plan. Ages 18 to 70.
- **Sagicor Life · Purple Shield.** Life cover with accident benefits. Ages 18 to 75 (accident benefits to 70).
- *Why plan this with Joanson:* Joanson matches cover to your job, your family and your age.

**Request Brochure**

- Headline: Get the personal accident brochures
- Value statement: Pick one or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Protectors / Guardian Angel / Sagicor Purple Shield / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson what you do and who depends on you.
- WhatsApp prefilled message: "Hi Joanson, I'd like to compare personal accident cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a commuter on a motorbike in Kingston traffic, helmet on.
- Four cards in a 2 x 2 grid with age tags.

## Landing pages 6: Retirement planning

### 6.1 Retirement planning · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Retirement planning"
- Slug: /insurance/retirement-planning/18-to-25
- Audience: early-career earners, contract workers and the self-employed with no company pension.

**Hero**

- Headline: Your longest runway for retirement starts with your first salary.
- Sub-headline: Small, regular contributions started at 18 to 25 have the most years to grow. Pension contributions can also reduce the tax you pay.
- Primary CTA: "Look at my retirement gap" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

NIS alone will not replace a working income. Many young Jamaicans work on contract or for small firms with no pension at all.

The gap is a personal pension started early, plus savings you can reach before retirement.

**Carrier and product solutions**

- **JN Life · JN Individual Retirement Scheme (JNRS).** An FSC-approved personal pension for residents 18 to 63 who are not in another approved scheme. Contribute 5% to 20% of gross pay; contributions are tax deductible and growth is tax-deferred. Normal retirement at 65. *Why it fits:* built for people without a workplace pension.
- **Sagicor Life · Sagi-Gold Accumulator.** Equity-linked savings with life cover, premiums from J$5,000 a month invested in Sagicor's funds. At the 10th anniversary you can surrender without penalty or continue. *Why it fits:* savings you can reach before retirement.
- **Guardian Life · Guardian Lifesaver.** Life cover with an investment premium from J$1,000 a month. Ages 18 to 75. *Why it fits:* the lowest monthly starting point.
- *Why plan this with Joanson:* Joanson shows how a pension and flexible savings work together, so you are not locking away money you may need.

**Request Brochure**

- Headline: Get the retirement starter brochures
- Value statement: See contribution limits, tax treatment and access rules.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Individual Retirement Scheme / Sagicor Sagi-Gold Accumulator / Guardian Lifesaver / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Map your retirement plan with Joanson
- Body: Tell Joanson what you earn and what you can set aside. He shows how it could build by 65.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like to start planning for retirement."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Projections are illustrations, not guarantees. Joanson explains the difference.

**Layout notes**

- Hero photo: a young professional at a desk.
- Three cards. Link the site's Retirement Savings calculator under the cards.

### 6.2 Retirement planning · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Retirement planning"
- Slug: /insurance/retirement-planning/26-to-35
- Audience: couples and young parents, self-employed people and employees without a company pension.

**Hero**

- Headline: Build a pension of your own, even without a company plan.
- Sub-headline: If your employer offers no pension, or you work for yourself, a personal retirement scheme gives you the same tax advantages.
- Primary CTA: "Look at my retirement gap" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

At this age, a mortgage and children compete with retirement for every dollar. Retirement often gets pushed back.

The gap is a pension habit started while compounding still has 30 years or more to work.

**Carrier and product solutions**

- **JN Life · JNRS.** Contribute 5% to 20% of gross pay, tax deductible, by salary deduction, online or automatic transfer. Your employer may also contribute. *Why it fits:* tax savings while you build.
- **Sagicor Life · Sagicor Lifestyle.** Sagicor's retirement plan, brochure available on the site. *Why it fits:* a second insurer to compare.
- **Guardian Life · Guardian Retirement Scheme.** Guardian's retirement scheme. Plan details on request. *Why it fits:* a third option to compare on fees and funds.
- *Why plan this with Joanson:* Joanson balances retirement against your mortgage and children's costs so nothing is starved.

**Request Brochure**

- Headline: Get the personal pension brochures
- Value statement: Compare contribution rules, funds and fees.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Individual Retirement Scheme / Sagicor Lifestyle / Guardian Retirement Scheme / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Balance your goals with Joanson
- Body: Joanson lays out retirement, education and protection in one budget so you can see the trade-offs.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like a personal pension."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Pension funds cannot be withdrawn before retirement. Joanson explains this before you join.

**Layout notes**

- Hero photo: a self-employed couple in their own business.
- Three cards.

### 6.3 Retirement planning · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Retirement planning"
- Slug: /insurance/retirement-planning/36-to-45
- Audience: mid-career earners who have started late or saved too little.

**Hero**

- Headline: It's not too late to catch up on retirement.
- Sub-headline: With 20 or more working years left, higher contributions and the right mix of plans can still close the gap.
- Primary CTA: "Look at my retirement gap" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many people reach 40 with little set aside, because children and housing came first. The longer it waits, the larger each contribution has to be.

The gap is the difference between what you have and what you will need, divided by the years left.

**Carrier and product solutions**

- **JN Life · JNRS.** Contributions up to 20% of gross pay, tax deductible. Open to 63. *Why it fits:* the highest tax-advantaged contribution rate.
- **Sagicor Life · Sagi-Gold Accumulator.** Equity-linked savings with life cover and optional indexation so contributions keep pace with inflation. *Why it fits:* savings you can reach as well as long-term growth.
- **Guardian Life · Guardian Investor Plus.** Guaranteed issue universal life built for goals including retirement. Basic premium J$5,000 a month plus at least J$1,000 invested. *Why it fits:* no medical underwriting.
- *Why plan this with Joanson:* Joanson works out the monthly amount needed to close your gap by 65.

**Request Brochure**

- Headline: Get the catch-up retirement brochures
- Value statement: Compare tax treatment and access to your money.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Individual Retirement Scheme / Sagicor Sagi-Gold Accumulator / Guardian Investor Plus / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Find your monthly number with Joanson
- Body: Joanson calculates what you need to set aside each month to retire on your terms.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like to catch up on retirement savings."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Investment values can rise or fall. Joanson explains the risk in each fund.

**Layout notes**

- Hero photo: a couple in their 40s planning at the kitchen table.
- Three cards. Link the Retirement Savings calculator.

### 6.4 Retirement planning · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Retirement planning"
- Slug: /insurance/retirement-planning/46-to-55
- Audience: peak earners with 10 to 20 years to retirement.

**Hero**

- Headline: Make your peak earning years count for retirement.
- Sub-headline: Your income is likely at its highest and your children's costs are ending. This is the stretch where retirement savings can grow fastest.
- Primary CTA: "Look at my retirement gap" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Lifestyle often rises with income, and the extra money never reaches savings. Market swings also matter more as retirement gets closer.

The gap is redirecting freed-up income into retirement, with part of it in guaranteed-rate products.

**Carrier and product solutions**

- **JN Life · JNRS.** Up to 20% of gross pay, tax deductible. Open to 63. Lump sum at retirement within legal limits. *Why it fits:* tax relief at your highest income.
- **Sagicor Life · Sagicor Lifestyle.** Sagicor's retirement plan, brochure on the site. *Why it fits:* compare funds and fees.
- **Sagicor Life · Guaranteed Investor.** Lump sum deposit from J$50,000, rate guaranteed for each 3-month period. Tax-exempt up to J$1M a year and J$5M over 5 years when held 5 years. *Why it fits:* a guaranteed-rate portion as retirement gets closer.
- *Why plan this with Joanson:* Joanson balances growth and guaranteed products to suit your years to retirement.

**Request Brochure**

- Headline: Get the pre-retirement brochures
- Value statement: Compare growth and guaranteed-rate options.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Individual Retirement Scheme / Sagicor Lifestyle / Sagicor Guaranteed Investor / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan the final stretch with Joanson
- Body: Joanson reviews what you have saved and builds a plan for the years left.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like to review my retirement plan."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Tax rules change, so current limits are checked before you decide.

**Layout notes**

- Hero photo: a couple in their 50s on a weekend outing.
- Three cards.

### 6.5 Retirement planning · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Retirement planning"
- Slug: /insurance/retirement-planning/56-to-65
- Audience: people within a few years of retiring.

**Hero**

- Headline: Turn your savings into an income you can count on.
- Sub-headline: As retirement approaches, the questions change: how much lump sum to take, how to buy an income and how to keep the rest earning safely.
- Primary CTA: "Plan my retirement income" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

At retirement, pension funds are normally used to buy an annuity, with part taken as a tax-free lump sum within legal limits. Decisions made at this point are hard to undo.

The gap is a plan for the lump sum and the income before the retirement date arrives.

**Carrier and product solutions**

- **JN Life · JNRS.** Open to new members up to 63. At retirement the fund buys an annuity, and part can be taken as a tax-free lump sum. *Why it fits:* a few more years of tax-deductible saving.
- **Sagicor Life · Guaranteed Investor.** Lump sum deposit, rate guaranteed for each 3-month period, up to 75% of interest paid out at each review date. *Why it fits:* a place for the lump sum that pays interest.
- **Guardian Life · Guardian Investor Plus.** Guaranteed issue up to 75. Can be used to fund final expenses. *Why it fits:* no medical underwriting.
- *Why plan this with Joanson:* Joanson sets out the choices at retirement side by side before you have to make them.

**Request Brochure**

- Headline: Get the retirement income brochures
- Value statement: Compare how each plan pays income and lump sums.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Individual Retirement Scheme / Sagicor Guaranteed Investor / Guardian Investor Plus / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan your retirement income with Joanson
- Body: Bring your pension statements. Joanson shows your options for lump sum and income.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like to plan my retirement income."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains each option before any decision is final.

**Layout notes**

- Hero photo: a couple in their 60s at home, relaxed.
- Three cards. Add a two-step graphic: "Lump sum" and "Monthly income".

### 6.6 Retirement planning · 66 or older

**Page metadata**

- Combination: "66 or older" + "Retirement planning"
- Slug: /insurance/retirement-planning/66-or-older
- Audience: retirees managing savings and income.

**Hero**

- Headline: Keep your savings earning through retirement.
- Sub-headline: Retirement can last 20 years or more. Guaranteed-rate deposits and flexible plans help your money last as long as you need it.
- Primary CTA: "Review my retirement savings" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Money left in a savings account loses value to inflation. Money placed in volatile funds can fall when you need it.

The gap is a steady return on savings, plus funds set aside for final expenses.

**Carrier and product solutions**

- **Sagicor Life · Guaranteed Investor.** From J$50,000. Rate guaranteed for each 3-month period, up to 75% of interest paid out at each review date. *Why it fits:* predictable interest.
- **Guardian Life · Guardian Investor Plus.** Guaranteed issue up to 75, with funds for retirement income or final expenses. *Why it fits:* no medical underwriting.
- **Sagicor Life · Sagi-Gold Accumulator.** Insurance protection for ages 61 to 75 with savings in Sagicor's funds. *Why it fits:* life cover with a fund attached.
- *Why plan this with Joanson:* Joanson reviews your income needs and how long your savings must last.

**Request Brochure**

- Headline: Get the brochures for retirees
- Value statement: Compare guaranteed and flexible options.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Guaranteed Investor / Guardian Investor Plus / Sagicor Sagi-Gold Accumulator / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your savings with Joanson
- Body: Share what you have and what you spend each month. Joanson shows how to make it last.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like to review my retirement savings."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Family members are welcome to join the review.

**Layout notes**

- Hero photo: a retired couple on their veranda.
- Three cards. Body text at 18px minimum and Call button first on mobile.

### 6.7 Retirement planning · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Retirement planning"
- Slug: /insurance/retirement-planning/all-ages
- Audience: visitors exploring retirement options without sharing their age.

**Hero**

- Headline: A retirement plan built around the life you want.
- Sub-headline: Whether you are starting out or nearly there, the right mix of pension, savings and guaranteed-rate products gets you to retirement on your terms.
- Primary CTA: "Look at my retirement gap" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

NIS and a company pension, if you have one, rarely replace a full working income. The earlier the gap is measured, the smaller each step to close it.

**Carrier and product solutions**

- **JN Life · JNRS.** Personal pension, tax deductible contributions. Ages 18 to 63.
- **Sagicor Life · Sagicor Lifestyle.** Sagicor's retirement plan.
- **Guardian Life · Guardian Retirement Scheme.** Guardian's retirement scheme.
- **Sagicor Life · Sagi-Gold Accumulator.** Equity-linked savings with life cover.
- **Sagicor Life · Guaranteed Investor.** Guaranteed-rate lump sum deposit from J$50,000.
- *Why plan this with Joanson:* Joanson measures your gap and recommends the mix that fits.

**Request Brochure**

- Headline: Get the retirement brochures
- Value statement: Pick one or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (all five plans above / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson when you want to retire and what you have saved.
- WhatsApp prefilled message: "Hi Joanson, I'd like to plan for retirement."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a sunrise over the Blue Mountains, or a couple on a porch.
- Five cards: three pension cards in the first row, two savings cards in the second.

## Landing pages 7: Investments

Every product on these pages is an insurance plan with an investment or savings element, not a stand-alone mutual fund. Each page carries the line already used on the site: "Insurance products with an investment or savings element. They are not the same as stand-alone mutual funds." Fund values can rise or fall, apart from the guaranteed elements named on each card.

### 7.1 Investments · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Investments"
- Slug: /insurance/investments/18-to-25
- Audience: young earners ready to start investing small, regular amounts.

**Hero**

- Headline: Start investing with what you can spare each month.
- Sub-headline: Regular contributions into professionally managed funds, with life cover built in. Time is the biggest advantage you have at 18 to 25.
- Primary CTA: "Look at my savings plan" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Most young adults keep savings in a bank account that barely keeps up with inflation. Investing feels complicated, so it gets postponed.

The gap is a simple monthly habit into funds that are built for long-term growth.

**Carrier and product solutions**

- **Guardian Life · Guardian Investor.** A 15-year endowment linked to Guardian's Blue Chip Fund, with up to 85% of the basic premium invested from the third year. Ages 0 to 65. *Why it fits:* a set 15-year goal.
- **Sagicor Life · Sagi-Gold Accumulator.** Monthly contributions into a choice of Sagicor funds, including balanced, equity, money market and international equity. No surrender penalty from the 10th anniversary. *Why it fits:* choose your own fund mix.
- **Guardian Life · Guardian Lifesaver.** Life cover plus an investment premium from J$1,000 a month. *Why it fits:* the lowest monthly starting point.
- *Why plan this with Joanson:* Joanson explains each fund's risk in plain terms before you choose.

**Request Brochure**

- Headline: Get the starter investment brochures
- Value statement: See the funds, charges and how to access your money.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Investor / Sagicor Sagi-Gold Accumulator / Guardian Lifesaver / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Start your first plan with Joanson
- Body: Tell Joanson what you want to save for. He shows which plan and fund mix suits the goal.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'd like to start investing."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains surrender charges before you start, so there are no surprises.

**Layout notes**

- Hero photo: a young adult checking a phone in a café.
- Three cards. Link the site's Savings and Investment Growth calculator.

### 7.2 Investments · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Investments"
- Slug: /insurance/investments/26-to-35
- Audience: couples saving for a home deposit and parents planning for a child's education.

**Hero**

- Headline: Save for the home and the school fees, with a plan for each.
- Sub-headline: A deposit on a house and your child's education are two of the biggest costs you will face. Goal-based plans keep each one on track.
- Primary CTA: "Look at my savings goals" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

When everything sits in one account, the home fund gets spent on emergencies and the education fund never starts.

The gap is separate plans for separate goals, with protection so each goal survives if you do not.

**Carrier and product solutions**

- **Guardian Life · Guardian Investor Plus.** Guaranteed issue universal life designed for goals such as a home deposit or education. Basic premium J$5,000 a month plus at least J$1,000 invested, no mortality charges taken from the funds and no policy fee. *Why it fits:* built for a named goal.
- **Guardian Life · Guardian Achiever.** An education endowment for a child aged 1 to 15. Pays a lump sum at 18 (twice the sum insured if the child joined at 1 to 10), and the life cover rises five times at 18. *Why it fits:* tertiary fees funded.
- **JN Life · JN Life Vest.** Term life cover of J$5M or more for 10 to 30 years, with an option to add investment. Ages 18 to 65. *Why it fits:* large cover and savings in one plan.
- *Why plan this with Joanson:* engaged couples and new parents are Joanson's focus. He sets up one plan per goal.

**Request Brochure**

- Headline: Get the goal-based savings brochures
- Value statement: See how each plan works toward a home or school fees.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Investor Plus / Guardian Achiever / JN Life Vest / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan your goals with Joanson
- Body: Tell Joanson the goal and the target year. He works out the monthly amount.
- WhatsApp prefilled message: "Hi Joanson, I'm between 26 and 35 and I'd like to save for a home and my child's education."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You can start with one goal and add the other later.

**Layout notes**

- Hero photo: a young family outside a new home.
- Three cards. Link the Education Savings calculator.

### 7.3 Investments · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Investments"
- Slug: /insurance/investments/36-to-45
- Audience: earners building wealth alongside a mortgage and family costs.

**Hero**

- Headline: Build wealth beside the mortgage, not after it.
- Sub-headline: Combine growth funds with guaranteed-rate deposits, so part of your money grows and part stays steady.
- Primary CTA: "Look at my investment mix" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many people at this stage wait until the mortgage is paid before investing. That can mean losing 15 or 20 years of growth.

The gap is a balanced mix that grows while keeping some money accessible and steady.

**Carrier and product solutions**

- **Sagicor Life · Sagi-Gold Accumulator.** Choice of Sagicor funds with optional indexation so contributions keep pace with inflation. *Why it fits:* long-term growth you can adjust.
- **Guardian Life · Guardian Investor.** A 15-year endowment linked to the Blue Chip Fund. Open to 65. *Why it fits:* a defined horizon.
- **Sagicor Life · Guaranteed Investor.** Lump sum deposit from J$50,000, rate guaranteed for each 3-month period. *Why it fits:* the steady part of the mix.
- *Why plan this with Joanson:* Joanson sets the balance between growth and guaranteed products to your comfort with risk.

**Request Brochure**

- Headline: Get the wealth-building brochures
- Value statement: Compare growth funds and guaranteed deposits.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Sagi-Gold Accumulator / Guardian Investor / Sagicor Guaranteed Investor / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Set your mix with Joanson
- Body: Joanson asks how you would feel if values fell for a year, then builds the mix around your answer.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like to start building investments."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Past fund performance is not a guide to future returns. Joanson shows the record and explains it.

**Layout notes**

- Hero photo: a professional in their 40s at home reviewing finances.
- Three cards. A simple split bar graphic: "Growth" and "Guaranteed".

### 7.4 Investments · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Investments"
- Slug: /insurance/investments/46-to-55
- Audience: established earners protecting what they have built and using tax-exempt allowances.

**Hero**

- Headline: Protect what you've built while it keeps growing.
- Sub-headline: As retirement gets closer, shifting part of your savings into guaranteed-rate products reduces the impact of a market fall.
- Primary CTA: "Review my investments" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

A large fall in fund values close to retirement leaves less time to recover. Tax rules on withdrawals also matter more as balances grow.

The gap is a plan to reduce risk gradually and use tax-exempt limits well.

**Carrier and product solutions**

- **Sagicor Life · Guaranteed Investor.** Rate guaranteed for each 3-month period. Tax-exempt up to J$1M a year and J$5M over 5 years when the deposit is held for 5 years. Withdrawals before 5 years attract 25% withholding tax. *Why it fits:* steady returns with known tax treatment.
- **Guardian Life · Guardian Investor.** 15-year endowment, open to 65. *Why it fits:* maturity lines up with retirement.
- **Sagicor Life · Sagi-Gold Accumulator.** Fund switching inside one plan, savings focus up to 60. *Why it fits:* move from growth to money market funds as you get closer.
- *Why plan this with Joanson:* Joanson maps when you will need each dollar and places it accordingly.

**Request Brochure**

- Headline: Get the brochures for protecting your gains
- Value statement: Compare guarantees, tax treatment and fund choices.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Guaranteed Investor / Guardian Investor / Sagicor Sagi-Gold Accumulator / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your portfolio with Joanson
- Body: Share your current savings and plans. Joanson shows where risk sits and how to reduce it.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like to review my investments."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Tax rules change, so current limits are checked before you decide.

**Layout notes**

- Hero photo: a couple in their 50s reviewing documents.
- Three cards.

### 7.5 Investments · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Investments"
- Slug: /insurance/investments/56-to-65
- Audience: people preparing to live on their savings.

**Hero**

- Headline: Keep your capital safe and earning.
- Sub-headline: Guaranteed-rate deposits with interest you can draw, plus a guaranteed issue plan that needs no medical.
- Primary CTA: "Review my investments" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Large balances left in volatile funds near retirement put your income at risk. Leaving them in a current account loses value to inflation.

The gap is a guaranteed-rate home for capital, with interest you can draw.

**Carrier and product solutions**

- **Sagicor Life · Guaranteed Investor.** From J$50,000, rate guaranteed each 3 months, up to 75% of interest available at each review date, the rest added to your principal. *Why it fits:* income without selling units.
- **Guardian Life · Guardian Investor Plus.** Guaranteed issue to 75, built for goals including retirement and final expenses. *Why it fits:* no medical underwriting.
- *Why plan this with Joanson:* Joanson works out how much to keep steady and how much to keep growing.

**Request Brochure**

- Headline: Get the capital protection brochures
- Value statement: See how interest is paid and how to access your money.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Guaranteed Investor / Guardian Investor Plus / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan your income with Joanson
- Body: Joanson shows how much interest your capital could pay and how often.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like a safer place for my savings."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Early encashment of Guaranteed Investor forfeits 50% of interest since the last review date. Joanson explains this first.

**Layout notes**

- Hero photo: a couple in their 60s on a veranda.
- Two cards side by side, wider than standard.

### 7.6 Investments · 66 or older

**Page metadata**

- Combination: "66 or older" + "Investments"
- Slug: /insurance/investments/66-or-older
- Audience: retirees living on savings and planning what they leave behind.

**Hero**

- Headline: Steady income from your savings, and something left for family.
- Sub-headline: Guaranteed-rate deposits pay interest you can draw. Plans open to 75 can also fund final expenses.
- Primary CTA: "Review my savings" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Retirees need income they can count on and access to cash for emergencies. Many also want to leave something for children or cover their own final costs.

**Carrier and product solutions**

- **Sagicor Life · Guaranteed Investor.** Up to 75% of interest paid at each 3-month review date. *Why it fits:* regular, predictable interest.
- **Guardian Life · Guardian Investor Plus.** Guaranteed issue to 75, can fund final expenses. *Why it fits:* no medical underwriting.
- **Sagicor Life · Sagi-Gold Accumulator.** Insurance protection for ages 61 to 75 with savings in Sagicor's funds. *Why it fits:* a fund that also leaves cover behind.
- *Why plan this with Joanson:* Joanson balances income now with what you want to leave.

**Request Brochure**

- Headline: Get the brochures for retirees
- Value statement: Compare income, access and what each plan leaves behind.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Guaranteed Investor / Guardian Investor Plus / Sagicor Sagi-Gold Accumulator / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your savings with Joanson
- Body: Joanson shows how to draw income and keep a reserve.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like to review my savings."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Family members are welcome to join the review.

**Layout notes**

- Hero photo: grandparents with a grandchild.
- Three cards. Body text at 18px minimum and Call button first on mobile.

### 7.7 Investments · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Investments"
- Slug: /insurance/investments/all-ages
- Audience: visitors comparing investment-linked plans without sharing their age.

**Hero**

- Headline: Grow your money with protection built in.
- Sub-headline: Investment-linked insurance plans combine managed funds or guaranteed rates with life cover. Pick the one that matches your goal.
- Primary CTA: "Look at my savings plan" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Each plan has its own charges, access rules and guarantees. The right one depends on when you need the money and how much risk you accept.

**Carrier and product solutions**

- **Sagicor Life · Guaranteed Investor.** Guaranteed-rate lump sum deposit from J$50,000.
- **Sagicor Life · Sagi-Gold Accumulator.** Monthly contributions into a choice of Sagicor funds.
- **Guardian Life · Guardian Investor.** 15-year endowment linked to the Blue Chip Fund. Ages 0 to 65.
- **Guardian Life · Guardian Investor Plus.** Guaranteed issue universal life for set goals. Up to 75.
- **Guardian Life · Guardian Achiever.** Education endowment for a child aged 1 to 15.
- *Why plan this with Joanson:* Joanson matches the plan to your goal and timeline.

**Request Brochure**

- Headline: Get the investment plan brochures
- Value statement: Pick one or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (all five plans above / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson what you are saving for and when you need it.
- WhatsApp prefilled message: "Hi Joanson, I'd like to compare investment plans."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a calm city skyline over Kingston harbour.
- Five cards: guaranteed products first row, growth products second row, labelled "Steady" and "Growth".

## Landing pages 8: Group insurance

On these pages the age range is the business owner's or decision-maker's, so the copy speaks to the stage of the business. The Book button goes to /book, the same as every other page.

### 8.1 Group insurance · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Group insurance"
- Slug: /insurance/group-insurance/18-to-25
- Audience: young founders and first-time employers with a small team.

**Hero**

- Headline: Offer benefits that help a young business hire well.
- Sub-headline: Group life and health cover is one way a small business can compete with larger employers for good staff.
- Primary CTA: "Look at benefits for my team" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Small businesses often lose candidates to employers who offer health and life cover. If a team member dies or falls seriously ill, the owner may also feel obliged to help with costs personally.

The gap is a basic benefit package that protects staff and the business.

**Carrier and product solutions**

- **JN Life · Employee Benefit Group Life.** Covers death, permanent disability, accidental dismemberment and up to 21 critical illnesses, with cover set as a multiple of salary, for example 3 to 5 times gross annual pay. *Why it fits:* a meaningful benefit with simple administration.
- **Sagicor Life · Group benefits.** Sagicor's group range, including employer-sponsored pension plans. *Why it fits:* a third quote to compare.
- **Guardian Life · Group life and group health.** Guardian's employee benefits range. *Why it fits:* a second insurer to compare.
- *Why plan this with Joanson:* Joanson compares group quotes and explains each plan to your staff.

**Request Brochure**

- Headline: Get the small business benefits brochures
- Value statement: See what a starter benefits package includes.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life Employee Benefit Group Life / Guardian group benefits / Sagicor group benefits / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan your first benefits package with Joanson
- Body: Tell Joanson how many people you employ and your budget per person.
- WhatsApp prefilled message: "Hi Joanson, I run a small business and I'd like to look at group insurance for my team."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Minimum group sizes vary by insurer. Joanson checks which ones fit your team.

**Layout notes**

- Hero photo: a young founder with two or three staff in a small studio or shop.
- Three cards. Add a short "What you'll need for a quote" list: number of staff, ages, salaries.

### 8.2 Group insurance · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Group insurance"
- Slug: /insurance/group-insurance/26-to-35
- Audience: owners and HR leads at growing businesses adding staff.

**Hero**

- Headline: Grow your team with benefits that keep people.
- Sub-headline: Life, health and pension benefits in one review, compared across Guardian Life, JN Life and Sagicor Life.
- Primary CTA: "Look at benefits for my team" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

As a business grows, ad hoc help for staff in a crisis becomes unaffordable. Staff also start to compare your package with competitors'.

The gap is a structured package with clear benefits for everyone.

**Carrier and product solutions**

- **JN Life · Employee Benefit Group Life.** Death, disability, dismemberment and up to 21 critical illnesses, cover tied to salary. *Why it fits:* broad cover in one plan.
- **Guardian Life · Group life, group health and pension administration.** Guardian's full employee benefits range. *Why it fits:* life, health and pension from one insurer.
- **Sagicor Life · Group benefits and employer-sponsored pension plans.** Sagicor's group range. *Why it fits:* compare on price and service.
- *Why plan this with Joanson:* Joanson brings quotes from all three insurers side by side.

**Request Brochure**

- Headline: Get the group benefits brochures
- Value statement: Compare packages from three insurers.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (JN Life Employee Benefit Group Life / Guardian employee benefits / Sagicor group benefits / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Compare packages with Joanson
- Body: Joanson collects quotes from each insurer and shows them on one page.
- WhatsApp prefilled message: "Hi Joanson, my business is growing and I'd like to compare group benefits."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson can present the chosen plan to your staff.

**Layout notes**

- Hero photo: a team meeting in a New Kingston office.
- Three cards with carrier names in the card header.

### 8.3 Group insurance · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Group insurance"
- Slug: /insurance/group-insurance/36-to-45
- Audience: owners of established SMEs facing staff turnover.

**Hero**

- Headline: Keep your best people with benefits they value.
- Sub-headline: Health cover and a pension are among the benefits staff weigh when deciding whether to stay. A review can show what yours is missing.
- Primary CTA: "Review my staff benefits" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Replacing an experienced employee costs time, training and lost output. A thin benefits package makes leaving easier.

The gap is often health cover for dependants and a pension that builds loyalty over time.

**Carrier and product solutions**

- **Guardian Life · Group health and pension administration.** Group health cover plus administration of an employer pension. *Why it fits:* the two benefits most linked to retention.
- **Sagicor Life · Group benefits and employer-sponsored pension plans.** *Why it fits:* a second quote on the same package.
- **JN Life · JNRS employer contributions.** Employers can contribute to staff members' personal JNRS accounts. Staff not in an approved scheme can join from 18 to 63. *Why it fits:* a pension option without setting up your own scheme.
- *Why plan this with Joanson:* Joanson reviews your current package against what staff are asking for.

**Request Brochure**

- Headline: Get the retention benefits brochures
- Value statement: Compare health and pension options for your staff.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian employee benefits / Sagicor group benefits / JN Individual Retirement Scheme / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your package with Joanson
- Body: Send your current group plan summary. Joanson shows where it falls short and what improving it would cost.
- WhatsApp prefilled message: "Hi Joanson, I'd like to review my company's staff benefits."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: If your current package is competitive, Joanson will tell you.

**Layout notes**

- Hero photo: a business owner with long-serving staff.
- Three cards.

### 8.4 Group insurance · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Group insurance"
- Slug: /insurance/group-insurance/46-to-55
- Audience: owners thinking about succession and the people the business depends on.

**Hero**

- Headline: Protect the business from losing a key person.
- Sub-headline: If you or a key manager died or became seriously ill, would the business survive? Key-person cover and a solid staff package protect both.
- Primary CTA: "Look at my business's coverage gaps" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Many SMEs depend on one or two people for sales, relationships or technical skill. Their loss can cut revenue and unsettle lenders and staff.

The gap is key-person cover for the business, alongside group cover for the team.

**Carrier and product solutions**

- **Sagicor Life · Term for Life.** Designed for estate protection and key-person insurance. Entry 35 to 70. *Why it fits:* cash for the business if a key person dies.
- **JN Life · Employee Benefit Group Life.** Cover at 3 to 5 times salary, including critical illness and disability. *Why it fits:* protects the wider team.
- **Guardian Life · Pension administration.** Administration of an employer pension. *Why it fits:* part of a package that holds senior staff.
- *Why plan this with Joanson:* Joanson looks at the business and its people together.

**Request Brochure**

- Headline: Get the business protection brochures
- Value statement: Key-person, group life and pension options in one pack.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Term for Life / JN Life Employee Benefit Group Life / Guardian pension administration / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Map your business risks with Joanson
- Body: Joanson asks who the business could not run without, then shows how to protect against losing them.
- WhatsApp prefilled message: "Hi Joanson, I'd like to look at key-person and group cover for my business."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Key-person cover is medically underwritten. Joanson explains the process first.

**Layout notes**

- Hero photo: an owner and senior manager in a warehouse or office.
- Three cards. Term for Life card tagged "Key-person cover".

### 8.5 Group insurance · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Group insurance"
- Slug: /insurance/group-insurance/56-to-65
- Audience: owners planning an exit or handover.

**Hero**

- Headline: Get your business ready to hand over or sell.
- Sub-headline: A business with structured staff benefits and key-person cover is easier to pass on. Review both before you step back.
- Primary CTA: "Review my business cover" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Buyers and successors look at staff stability and hidden obligations. Informal promises to long-serving staff can become liabilities.

The gap is turning informal arrangements into formal benefits, and protecting the business through the handover.

**Carrier and product solutions**

- **Group plan review across Guardian Life, JN Life and Sagicor Life.** Life, health and pension options compared. *Why it fits:* formal benefits a successor can continue.
- **Sagicor Life · Term for Life or Super Term.** Key-person cover through the handover. Term for Life entry to 70, Super Term 10-year entry to 70. *Why it fits:* cover that lasts the transition.
- **Guardian Life · Pension administration.** *Why it fits:* a pension structure that retains staff after you leave.
- *Why plan this with Joanson:* Joanson handles the insurance and benefits side of the handover.

**Request Brochure**

- Headline: Get the succession planning brochures
- Value statement: Group benefits and key-person options for a handover.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Group plan review / Sagicor Term for Life / Sagicor Super Term / Guardian pension administration / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan the handover with Joanson
- Body: Joanson reviews current staff arrangements and what a buyer or successor would inherit.
- WhatsApp prefilled message: "Hi Joanson, I'm planning to hand over my business and I'd like to review our cover."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Everything shared in the review stays confidential.

**Layout notes**

- Hero photo: an older owner with a younger successor.
- Three cards.

### 8.6 Group insurance · 66 or older

**Page metadata**

- Combination: "66 or older" + "Group insurance"
- Slug: /insurance/group-insurance/66-or-older
- Audience: owners still running their business past 65.

**Hero**

- Headline: Keep your business and your team protected.
- Sub-headline: If you are still leading the business, your staff depend on its continuity. A benefits review keeps their cover current and plans for what comes next.
- Primary CTA: "Review my business cover" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Group plans set up years ago may no longer match salaries or headcount. Continuity planning often has not been written down.

The gap is an up-to-date group plan and a clear continuity arrangement.

**Carrier and product solutions**

- **Group plan review across Guardian Life, JN Life and Sagicor Life.** *Why it fits:* cover that matches today's team.
- **JN Life · Employee Benefit Group Life.** Cover tied to salary so it keeps pace. *Why it fits:* benefits that rise with pay.
- **Sagicor Life · Term for Life.** Key-person cover, entry to 70. *Why it fits:* protects the business if you or a key person dies.
- *Why plan this with Joanson:* Joanson updates the plan and documents what should happen if you step away.

**Request Brochure**

- Headline: Get the group benefits brochures
- Value statement: See current options for your team.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Group plan review / JN Life Employee Benefit Group Life / Sagicor Term for Life / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Review your plan with Joanson
- Body: Joanson checks your existing group plan against your current team.
- WhatsApp prefilled message: "Hi Joanson, I'd like to review my company's group insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Everything shared in the review stays confidential.

**Layout notes**

- Hero photo: a long-established family business storefront.
- Three cards.

### 8.7 Group insurance · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Group insurance"
- Slug: /insurance/group-insurance/all-ages
- Audience: business owners, HR leads and association managers comparing group cover.

**Hero**

- Headline: Group life, health and pension benefits for your team.
- Sub-headline: Compare employee benefits from Guardian Life, JN Life and Sagicor Life in one review.
- Primary CTA: "Look at benefits for my team" (WhatsApp). Secondary: "Get the brochure".

**The problem and the coverage gap**

Each insurer structures group plans differently. Comparing them on your own takes time most owners do not have.

**Carrier and product solutions**

- **JN Life · Employee Benefit Group Life.** Death, disability, dismemberment and up to 21 critical illnesses.
- **Guardian Life · Group life, group health and pension administration.**
- **Sagicor Life · Group benefits and employer-sponsored pension plans.**
- **JN Life · Bulk Premium Creditor Life.** For lenders such as credit unions: covers borrowers aged 18 to 64, with no maximum limit, until the loan is repaid.
- **JN Life · JNRS employer contributions.** Employers can contribute to staff members' personal pensions.
- *Why plan this with Joanson:* Joanson gathers the quotes and presents them side by side.

**Request Brochure**

- Headline: Get the group insurance brochures
- Value statement: Pick one or ask for a recommendation.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (all five options above / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Get a recommendation from Joanson
- Body: Tell Joanson about your team or members and what you want to offer.
- WhatsApp prefilled message: "Hi Joanson, I'd like to compare group insurance options."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Your details stay private and are used only to answer your request.

**Layout notes**

- Hero photo: a diverse team in a modern office.
- Five cards: three employer benefit cards in the first row, lender and pension cards in the second.

## Landing pages 9: Help choosing insurance

These visitors have not picked a product, so the primary CTA on these seven pages is the free financial assessment, with WhatsApp second. Cards are grouped by risk (death, illness, accident, retirement) rather than by product.

### 9.1 Help choosing insurance · 18 to 25

**Page metadata**

- Combination: "18 to 25" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/18-to-25
- Audience: young adults buying insurance for the first time and unsure where to start.

**Hero**

- Headline: Not sure where to start? Start with the risks that would hurt most.
- Sub-headline: At 18 to 25, three risks matter most: an accident that stops your income, a serious illness, and leaving debts behind. Joanson shows you a simple first layer of cover.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

Insurance has dozens of products and the brochures assume you know what you need. Many people buy nothing, or buy whatever a friend bought.

The gap is a short, ordered list of what to cover first.

**Carrier and product solutions**

- **If you can't work after an accident: Sagicor Life · Total Protector.** Weekly income and injury benefits. Ages 18 to 50.
- **If you're diagnosed with a serious illness: JN Life · JN Life AIDE.** J$1M to J$6M lump sum, paid again on recurrence. No medical. Ages 18 to 60.
- **If you die with debts: Sagicor Life · Purple Shield or Sagicor Super Term.** Permanent cover from J$250K, or term cover from J$5M.
- *Why plan this with Joanson:* Joanson puts the three in order of priority for your budget.

**Request Brochure**

- Headline: Get a starter pack of brochures
- Value statement: One brochure for each of the three risks.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Total Protector / JN Life AIDE / Sagicor Purple Shield / Sagicor Super Term / Not sure yet, recommend one)
- Button: Send me the starter pack

**Discuss My Options**

- Headline: Get your first plan mapped out by Joanson
- Body: The assessment asks about your income, debts and family, then shows which risk to cover first.
- WhatsApp prefilled message: "Hi Joanson, I'm between 18 and 25 and I'm not sure which insurance I need."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: There are no wrong questions. Joanson explains every term he uses.

**Layout notes**

- Hero photo: a young adult looking at a phone, thoughtful.
- Three cards, each headed by the risk in large type and the product underneath. The Book button is green; WhatsApp is the outline button on this page.

### 9.2 Help choosing insurance · 26 to 35

**Page metadata**

- Combination: "26 to 35" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/26-to-35
- Audience: engaged couples, newlyweds and new parents, Joanson's focus.

**Hero**

- Headline: Getting married or starting a family? Here's what to protect first.
- Sub-headline: A mortgage, a baby and two careers bring new risks. Joanson maps each one to the plan that covers it, so you buy only what you need.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

Couples often hold whatever cover came with their jobs, plus an old policy bought years ago. Few have looked at it as a household.

The gap is a household plan where each risk has an owner and a sum insured.

**Carrier and product solutions**

- **If a parent dies: term cover sized to the mortgage.** Guardian Flexi-Term Special or Sagicor Super Term, from J$5M.
- **If anyone in the family is seriously ill: JN Life · JN Life Family AIDE.** You plus up to five family members.
- **For your child's education: Guardian Life · Guardian Achiever.** Lump sum at 18.
- **For retirement: JN Life · JNRS.** Tax-deductible personal pension.
- *Why plan this with Joanson:* couples and new parents are Joanson's focus. He reviews the household as one plan.

**Request Brochure**

- Headline: Get the new family starter pack
- Value statement: One brochure for each household risk.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Flexi-Term Special / Sagicor Super Term / JN Life Family AIDE / Guardian Achiever / JN Individual Retirement Scheme / Not sure yet, recommend one)
- Button: Send me the starter pack

**Discuss My Options**

- Headline: Plan as a couple with Joanson
- Body: Book a review for both of you. Joanson maps your household risks and shows what each would cost to cover.
- WhatsApp prefilled message: "Hi Joanson, we're a young family and we'd like help choosing insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: You get the plan in writing to discuss at home before deciding.

**Layout notes**

- Hero photo: an engaged couple or newlyweds at home.
- Four cards in a 2 x 2 grid, each headed by the risk.

### 9.3 Help choosing insurance · 36 to 45

**Page metadata**

- Combination: "36 to 45" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/36-to-45
- Audience: busy parents and professionals with several policies and no clear overview.

**Hero**

- Headline: Several policies, one question: are you actually covered?
- Sub-headline: By 40 most people hold a mix of group cover, old policies and savings plans. One review shows where they overlap and where they leave gaps.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

Policies bought at different times rarely add up to a plan. Some risks are covered twice while others are not covered at all.

The gap is a single view of life, illness, health and retirement cover.

**Carrier and product solutions**

- **Income if you die: Sagicor Super Term or JN Life Term Series.** 30-year terms still open at 45 to 50.
- **Income if you're ill: JN Life AIDE or Sagicor Ultra Lifeline.** Lump sums on diagnosis.
- **Medical bills: Guardian Individual Health.** Cover you own.
- **Retirement: JNRS or Sagi-Gold Accumulator.** Pension and savings.
- *Why plan this with Joanson:* Joanson reviews everything you hold before suggesting anything new.

**Request Brochure**

- Headline: Get the brochures for a full review
- Value statement: One brochure for each area of cover.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Super Term / JN Life AIDE / Guardian Individual Health / JN Individual Retirement Scheme / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Bring your policies to Joanson
- Body: Send photos of your policy schedules on WhatsApp before the assessment. Joanson maps them before you meet.
- WhatsApp prefilled message: "Hi Joanson, I'm between 36 and 45 and I'd like a review of all my insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: If something you hold is good value, Joanson will tell you to keep it.

**Layout notes**

- Hero photo: a professional with papers spread on a table.
- Four cards in a 2 x 2 grid.

### 9.4 Help choosing insurance · 46 to 55

**Page metadata**

- Combination: "46 to 55" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/46-to-55
- Audience: established earners preparing for the next 10 to 20 years.

**Hero**

- Headline: Close your gaps while the best plans are still open.
- Sub-headline: Several important plans stop accepting applicants between 50 and 60. A review now shows which ones you still need.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

Critical illness and long-term plans close to new applicants as you approach 60. Retirement is close enough that every contribution counts.

The gap is cover and savings arranged before the age limits apply.

**Carrier and product solutions**

- **Estate and final costs: Sagicor Term for Life.** Entry 35 to 70.
- **Cancer: Sagicor Cancer Plus.** Up to J$7M at 51 to 60. No medical.
- **Retirement: JNRS.** Up to 20% of pay, tax deductible, open to 63.
- **Steady savings: Sagicor Guaranteed Investor.** Rate guaranteed for each 3-month period.
- *Why plan this with Joanson:* Joanson checks each plan's limit against your exact age.

**Request Brochure**

- Headline: Get the brochures for your next decade
- Value statement: Each card notes its age limit.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Term for Life / Sagicor Cancer Plus / JN Individual Retirement Scheme / Sagicor Guaranteed Investor / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Plan the next decade with Joanson
- Body: Joanson reviews your cover, savings and retirement plans together.
- WhatsApp prefilled message: "Hi Joanson, I'm between 46 and 55 and I'd like help choosing the right insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson explains which windows close first, so you can decide in order.

**Layout notes**

- Hero photo: a couple in their 50s at home.
- Four cards in a 2 x 2 grid with "Open to age X" tags.

### 9.5 Help choosing insurance · 56 to 65

**Page metadata**

- Combination: "56 to 65" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/56-to-65
- Audience: people approaching retirement who want everything in order.

**Hero**

- Headline: Get everything in order before you retire.
- Sub-headline: Group cover ending, plans closing to new applicants, and decisions about your pension. Joanson helps you put each in the right order.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

Retirement ends group life and health cover, and several plans close in this age band. Pension decisions made at retirement are hard to reverse.

The gap is a checklist completed before your retirement date.

**Carrier and product solutions**

- **Final costs: Sagicor Purple Shield or Guardian Instant Coverage Plan.** Purple Shield up to J$2M at 61 to 65. Instant Coverage accepts any health.
- **Serious illness: Sagicor Cancer Plus or Total Woman.** Open to 64 and 65.
- **Retirement income: Sagicor Guaranteed Investor.** Interest available at each review date.
- **Medical bills: Guardian Individual Health.** Entry ages to confirm.
- *Why plan this with Joanson:* Joanson builds the checklist around your retirement date.

**Request Brochure**

- Headline: Get the pre-retirement brochure pack
- Value statement: Final costs, illness, income and medical cover.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Sagicor Purple Shield / Guardian Instant Coverage Plan / Sagicor Cancer Plus / Sagicor Guaranteed Investor / Guardian Individual Health / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Build your checklist with Joanson
- Body: Tell Joanson your retirement date. He will list what to arrange and in what order.
- WhatsApp prefilled message: "Hi Joanson, I'm between 56 and 65 and I'd like help getting my insurance in order before I retire."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Joanson tells you plainly where a plan will not accept you, and what to do instead.

**Layout notes**

- Hero photo: a couple in their 60s with a calendar or planner.
- Four cards in a 2 x 2 grid, plus a checklist graphic: "Before", "At", "After" retirement.

### 9.6 Help choosing insurance · 66 or older

**Page metadata**

- Combination: "66 or older" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/66-or-older
- Audience: retirees and their adult children looking for clear options.

**Hero**

- Headline: Clear answers on what cover is still available to you.
- Sub-headline: Several plans accept new applicants into your 70s, some regardless of health. Joanson tells you exactly which ones apply.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

Retirees are often told they are too old for insurance. That is not true for every plan.

The gap is final cost cover, accident cover while still active, and a steady return on savings.

**Carrier and product solutions**

- **Final costs: Guardian Instant Coverage Plan or JN Life COMFORT.** Guaranteed acceptance to 76.
- **Accidents: Guardian Angel.** Non-medical, entry to 70.
- **Savings: Sagicor Guaranteed Investor.** Interest available at each 3-month review.
- *Why plan this with Joanson:* Joanson explains each plan to you and your family together.

**Request Brochure**

- Headline: Get the brochures for plans after 65
- Value statement: Only plans that accept your age.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Guardian Instant Coverage Plan / JN Life COMFORT / Guardian Angel / Sagicor Guaranteed Investor / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Talk it over with Joanson, with family if you like
- Body: You are welcome to bring a son, daughter or trusted friend to the review.
- WhatsApp prefilled message: "Hi Joanson, I'm 66 or older and I'd like help choosing insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: No medical exam for the guaranteed acceptance plans.

**Layout notes**

- Hero photo: a retiree with an adult child at home.
- Three cards. Body text at 18px minimum. On mobile, Call sits first, then Book, then WhatsApp.

### 9.7 Help choosing insurance · Prefer not to say

**Page metadata**

- Combination: "Prefer not to say" + "Help choosing insurance"
- Slug: /insurance/help-choosing-insurance/all-ages
- Audience: visitors who want guidance without sharing their age up front.

**Hero**

- Headline: Tell Joanson what matters. He'll show you what fits.
- Sub-headline: The free financial assessment asks about your family, income and plans, then matches you with cover from Guardian Life, JN Life and Sagicor Life.
- Primary CTA: "Book a free financial assessment". Secondary: "WhatsApp Joanson".

**The problem and the coverage gap**

The right cover depends on who depends on you, what you owe and what you are planning. Without those answers, any recommendation is a guess.

**Carrier and product solutions**

- **If you die: life and term cover.** Sagicor, Guardian and JN Life plans for every life stage.
- **If you're seriously ill: critical illness cover.** Lump sums on diagnosis.
- **If you're injured: personal accident cover.** Income and injury benefits.
- **For the future: retirement and investment plans.** Pensions, savings and guaranteed-rate deposits.
- *Why plan this with Joanson:* one Financial Advisor, three insurers compared, one plan.

**Request Brochure**

- Headline: Get a brochure pack
- Value statement: Tell us which area interests you, or let Joanson recommend.
- Fields: Name · Email · WhatsApp Number · Preferred Carrier/Product (Life or term cover / Critical illness / Personal accident / Retirement and investments / Not sure yet, recommend one)
- Button: Send me the brochures

**Discuss My Options**

- Headline: Start with a conversation
- Body: Joanson asks a few questions about your life and plans, then explains your options in plain terms.
- WhatsApp prefilled message: "Hi Joanson, I'd like help choosing the right insurance."
- Call: "Call 876-319-5639". Book: "Book a free financial assessment".
- Reassurance: Consider what you have learned. Decide when you are ready.

**Layout notes**

- Hero photo: Joanson's own headshot, the only page where he leads the hero.
- Four cards headed by risk. The "Preferred Carrier/Product" dropdown on this page lists areas of cover instead of products.
