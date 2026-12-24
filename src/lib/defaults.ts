// Bundled default content (seed source + offline fallback). Plain module so
// both the server data layer (siteData.ts) and the seed script can import it.

export type SiteSettings = {
  whatsappNumber: string;
  checkupWhatsappNumber: string;
  professionalDescription: string;
  footerDisclaimer: string;
  agentName: string;
  agentTagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubcopy: string;
  headshotUrl: string | null;
  logoUrl: string | null;
  facebookUrl: string | null;
  instagramUrl: string | null;
  linkedinUrl: string | null;
  tiktokUrl: string | null;
  youtubeUrl: string | null;
  xUrl: string | null;
};

export type AboutData = {
  teaser: string;
  storyParagraphs: string[]; // fallback story when Sanity has no rich text
  credentials: string[];
  videoUrl: string;
  videoFileUrl: string | null; // uploaded video file, preferred over videoUrl
  photoUrl: string | null; // About-page photo; falls back to the headshot
  story?: unknown[] | null; // Sanity portable text, preferred over storyParagraphs
};

export const DEFAULT_SETTINGS: SiteSettings = {
  whatsappNumber: "18763120015",
  checkupWhatsappNumber: "18762109898",
  professionalDescription: "Insurance Guidance in Jamaica",
  footerDisclaimer:
    "Information on this website is general in nature and does not constitute financial, legal or tax advice. Insurance products, eligibility, terms and pricing vary by insurer and individual circumstances.",
  agentName: "Joanson “Joey” Baptiste James",
  agentTagline: "Your Financial Future in Focus™",
  heroEyebrow: "Insurance Guidance in Jamaica",
  heroHeadline: "Protect what you’ve built. Plan for what’s next.",
  heroSubcopy:
    "Let’s work through your insurance options and find what fits your needs, whether you are planning for yourself, your family or your business in Jamaica.",
  headshotUrl:
    "https://cdn.sanity.io/images/83r56hq8/production/70ccac5f33bb6fad5624099bce88930b1918396f-3222x4585.jpg",
  logoUrl: null,
  facebookUrl: "https://www.facebook.com/JoansonBJames",
  instagramUrl: "https://www.instagram.com/joansonbjames/",
  linkedinUrl: "https://www.linkedin.com/in/joanson-baptiste-james-146400137/",
  tiktokUrl: null,
  youtubeUrl: null,
  xUrl: null,
};

// Calculator rates (decimals). Editable in Sanity (entered there as percents).
export type CalculatorSettings = {
  investmentLowReturn: number; // "cautious"
  investmentHighReturn: number; // "optimistic"
  pensionSavingsReturn: number;
  pensionStructuredReturn: number;
  pensionInflation: number;
};

export const DEFAULT_CALCULATOR: CalculatorSettings = {
  investmentLowReturn: 0.025, // 2.5%/yr
  investmentHighReturn: 0.08, // 8%/yr
  pensionSavingsReturn: 0.01, // 1%/yr
  pensionStructuredReturn: 0.06, // 6%/yr
  pensionInflation: 0.04, // 4%/yr
};

// Critical-illness condition costs, J$ (spec.md §10 placeholders, verify locally).
// Conditions without a procedure price are ongoing-care / income-replacement and
// carry a note instead of a figure.
export type IllnessCost = {
  condition: string;
  costLow: number | null;
  costHigh: number | null;
  unit: "total" | "year" | "day";
  note: string;
};

export const DEFAULT_ILLNESS_COSTS: IllnessCost[] = [];

export const DEFAULT_ABOUT: AboutData = {
  teaser:
    "I am Joanson “Joey” Baptiste James, a financial advisor serving clients across Jamaica.",
  storyParagraphs: [
    "I help individuals, families and business owners throughout Jamaica compare insurance options and understand how each fits their priorities and budget.",
    "My experience in Caribbean financial services shapes a practical approach: listen first, explain clearly and give you room to decide. Whether you are getting insurance for the first time or reviewing existing insurance, we discuss what each option includes, what it leaves out and what it costs.",
    "Your needs lead the conversation. Whether you are protecting your family, reviewing retirement options or arranging group benefits, I help you make an informed decision without pressure. Start a conversation or message me on WhatsApp to get started.",
  ],
  credentials: [],
  videoUrl: "",
  videoFileUrl: null,
  photoUrl: null,
};
