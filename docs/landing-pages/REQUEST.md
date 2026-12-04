# Prompt: Add 63 insurance landing pages to joansonbjames.com

## Your role and the goal

You are updating my website, joansonbjames.com. I am Joanson "Joey" Baptiste James, a Financial Advisor in Jamaica. The site runs on Next.js.

The homepage has an insurance picker with two dropdowns: "Your age range" (7 options) and "Looking for" (9 options). Right now every combination sends visitors to the same form at /insurance-enquiry. I want a dedicated landing page for each of the 63 combinations.

The attached file, "Landing Pages Content.md", contains the shared build spec (sections 3.1 to 3.6) and the final copy for all 63 pages (pages 1.1 to 9.7). Use that copy exactly as written.

Build everything on a preview or staging branch. Do not deploy to production until I approve it.

## Part 1: Build the landing pages

1. Create one dynamic route, /insurance/[type]/[age], fed by a single content data file that holds all 63 pages from the attached document. Do not hard-code 63 separate page files.
2. Type slugs: life-insurance, term-insurance, health-insurance, critical-illness-insurance, personal-accident, retirement-planning, investments, group-insurance, help-choosing-insurance.
3. Age slugs: 18-to-25, 26-to-35, 36-to-45, 46-to-55, 56-to-65, 66-or-older, all-ages (all-ages is used for "Prefer not to say").
4. Each page uses this section order: hero, the problem and coverage gap, carrier and product cards, a "Why plan this with Joanson" strip, the Request Brochure form, the Discuss My Options block, then the existing footer. Follow section 3.2 of the content file for layout, card grid and breakpoints.
5. Use the site's existing brand: green #006740 for primary buttons, ink #20242B, muted #596171, lines #DFE3EC, paper #F8F9FC, square corners, DM Sans for headings, Geist for body text, Barlow Semi Condensed for small labels.
6. Follow each page's own "Layout notes" (hero photo direction, card count and grid, any extra strip or table). Use stock photography in the same style as the rest of the site.

### Request Brochure form (every page)

- Fields: Name, Email, WhatsApp Number (prefilled "+1 876 "), Preferred Carrier/Product (a dropdown using that page's options, always ending with "Not sure yet, recommend one"). All required.
- Hidden fields: age, type, page ID, UTM source. Keep the existing honeypot field named "website".
- Consent checkbox: "I agree to be contacted about this request." with a link to /privacy.
- Send submissions to the same place the existing /insurance-enquiry form sends its submissions.
- Delivery of brochures is manual. Do not attach, link or display any brochure or PDF anywhere on these pages.
- Success message: "Thanks, {first name}. Joanson will send your brochure personally and follow up with you."
- Each card's "Get this brochure" link scrolls to the form and preselects that product.

### Discuss My Options block (every page)

- WhatsApp button: https://wa.me/18762109898?text= followed by that page's prefilled message, URL-encoded.
- Call button: tel:+18763195639, labelled "Call 876-319-5639".
- Book button: /book?age={age}&type={type}. Group insurance pages use this same /book link.
- On the nine "Help choosing insurance" pages, the Book button is the primary (green) button and WhatsApp is secondary.

### Other page rules

- Mobile: a sticky bottom bar with "WhatsApp Joanson" and "Get the brochure". Tap targets at least 44px tall.
- Pages for "66 or older": body text at least 18px, and the Call button sits first on mobile.
- The Guardian Individual Health card: build it, but keep it hidden behind a simple on/off flag until I confirm its entry ages.
- Title tag: "{Type} in Jamaica, ages {age} | Joanson Baptiste James, Financial Advisor". Meta description: the page's sub-headline.
- Set every landing page to noindex until I approve them.
- Tracking: the site already loads Google Ads tag AW-18282133568. Fire a "brochure_request" event on form submit and a "whatsapp_click" event on WhatsApp clicks, each carrying the page ID.
- Keep the existing footer disclaimer on every page.

## Part 2: Changes to existing pages (only these)

1. Homepage picker: make "Let's go" send visitors to the matching /insurance/[type]/[age] page instead of /insurance-enquiry. Three options send different values from their labels, so map them: "Critical illness cover" to critical-illness-insurance, "Group coverage" to group-insurance, "Help choosing coverage" to help-choosing-insurance. Keep /insurance-enquiry working as it is.
2. Header and footer tagline: change "Your Agent for Life" to "Your Financial Advisor for Life", with the last word animated:
    - The last word rotates through: Life, Health, Critical Illness, Pensions, Investments, Your Business. Keep the italic style the current tagline uses on "Life".
    - Each word shows for about 2.5 seconds with a short fade. After one full cycle it stops on "Life".
    - On landing pages it stops on that page's word instead: Health on health insurance pages, Critical Illness on critical illness pages, Pensions on retirement planning pages, Investments on investment pages, Your Business on group insurance pages, and Life on all other pages.
    - Reserve the width of the longest word so the header does not shift.
    - If the visitor's device is set to reduce motion, show "Life" with no animation.
    - Screen readers should hear the full line once: "Your Financial Advisor for Life". Hide the rotating words from screen readers.
    - The loading screen has already been updated. Do not change it.
3. On /book, change "After all, I'm your agent for Life™." to "After all, I'm your Financial Advisor for Life™."
4. Every existing WhatsApp link on the site: change the number to wa.me/18762109898. Direct calls stay on 876-319-5639.
5. Carrier brochures must not be publicly visible. Remove brochure and PDF links from /brochures, the /insurers pages and anywhere else they appear, and take the PDFs under /documents out of public access. Keep the files themselves, outside the public site.

Do not change anything else on the existing site.

## Copy rules (apply to everything you write or edit)

- Use the copy in the content file exactly. Do not rewrite it, add products, quote rates or premiums, or invent guarantees.
- Joanson's title is always "Financial Advisor". Never "agent", "independent agent" or "sales representative".
- Never name the agency Joanson works through.
- No carrier logos anywhere.
- No em dashes.
- Do not use the words "chat", "honestly", "quietly" or the phrase "no pressure".
- No time references in calls to action (no "today", "now", "in 20 minutes").
- Frame risk as risk and risk mitigation, not wellness.

## When you finish

Give me:
1. A preview link.
2. A list of every file you added or changed.
3. Anything in the content file you could not build as written, and why.

If something in the content file conflicts with this prompt, follow this prompt. If something is unclear, ask me instead of guessing.
