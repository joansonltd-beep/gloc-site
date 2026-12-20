import { plainInsuranceText } from "@/lib/plain-insurance-text";
// Server-side data layer (spec.md §11).
// Every page fetches content through these functions. When Sanity is configured
// they return CMS content; otherwise (or on error, or before seeding) they
// return the bundled defaults, so the site always renders.

import "server-only";
import { getClient } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { CLUSTERS, LINES, TESTIMONIALS, type ClusterKey } from "@/lib/content";
import { DEFAULT_COST_FIGURE_VALUES } from "@/lib/costFigures";
import {
  DEFAULT_SETTINGS,
  DEFAULT_ABOUT,
  DEFAULT_CALCULATOR,
  DEFAULT_ILLNESS_COSTS,
  type SiteSettings,
  type AboutData,
  type CalculatorSettings,
  type IllnessCost,
} from "@/lib/defaults";

export type { SiteSettings, AboutData, CalculatorSettings, IllnessCost };

// --- normalized types the components consume ---------------------------
export type ClusterData = {
  key: ClusterKey;
  title: string;
  intent: string;
  lines: string;
};

export type LineData = {
  title: string;
  blurb: string;
  icon: string;
  clusterKey: ClusterKey;
};

export type TestimonialData = {
  quote: string;
  person: string;
  relatedLine: string;
};

// --- bundled defaults (seed + offline fallback) ------------------------
const DEFAULT_CLUSTERS: ClusterData[] = CLUSTERS.map((c) => ({
  key: c.key,
  title: c.title,
  intent: c.intent,
  lines: c.lines,
}));

const DEFAULT_LINES: LineData[] = (Object.keys(LINES) as ClusterKey[]).flatMap(
  (k) => LINES[k].map((l) => ({ ...l, clusterKey: k })),
);

const DEFAULT_TESTIMONIALS: TestimonialData[] = TESTIMONIALS.map((t) => ({
  quote: t.quote,
  person: t.person,
  relatedLine: t.line,
}));

// --- GROQ ---------------------------------------------------------------
const SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  contentEdition, whatsappNumber, checkupWhatsappNumber, professionalDescription, footerDisclaimer,
  agentName, agentTagline, heroEyebrow, heroHeadline, heroSubcopy,
  "headshotUrl": headshot.asset->url,
  "logoUrl": logo.asset->url,
  facebookUrl, instagramUrl, linkedinUrl, tiktokUrl, youtubeUrl, xUrl
}`;
const CLUSTERS_QUERY = `*[_type == "cluster" && contentEdition == "joanson-v1"]|order(order asc){key, title, intent, lines}`;
const LINES_QUERY = `*[_type == "line" && contentEdition == "joanson-v1"]|order(order asc){title, blurb, icon, "clusterKey": cluster->key}`;
const TESTIMONIALS_QUERY = `*[_type == "testimonial" && contentEdition == "joanson-v1"]|order(order asc){quote, person, relatedLine}`;
const COST_FIGURES_QUERY = `*[_type == "costFigure" && contentEdition == "joanson-v1"]{key, value}`;
const ABOUT_QUERY = `*[_type == "aboutContent" && contentEdition == "joanson-v1"][0]{
  teaser, story, videoUrl, credentials,
  "videoFileUrl": videoFile.asset->url,
  "photoUrl": photo.asset->url
}`;
const CALCULATOR_QUERY = `*[_type == "calculatorSettings" && contentEdition == "joanson-v1"][0]{
  investmentLowReturn, investmentHighReturn,
  pensionSavingsReturn, pensionStructuredReturn, pensionInflation
}`;
const ILLNESS_COSTS_QUERY = `*[_type == "illnessCost" && contentEdition == "joanson-v1"]|order(order asc){
  condition, costLow, costHigh, unit, note
}`;

// Cache CMS reads for a minute; edits show up shortly after publishing.
const fetchOpts = { next: { revalidate: 60 } } as const;

function stripNulls<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v != null && v !== ""),
  ) as Partial<T>;
}

async function query<T>(groq: string): Promise<T | null> {
  if (!isSanityConfigured) return null;
  // Race the fetch against an 8s timeout so a slow/unreachable Sanity response
  // can never hang the build or a request; we just fall back to bundled content.
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getClient().fetch<T>(groq, {}, fetchOpts),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), 8000);
      }),
    ]);
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

// --- public fetchers ----------------------------------------------------
export async function getSiteSettings(): Promise<SiteSettings> {
  const res = await query<Partial<SiteSettings> & { contentEdition?: string }>(
    SETTINGS_QUERY,
  );
  if (!res) return DEFAULT_SETTINGS;
  if (res.contentEdition === "joanson-v1")
    return {
      ...DEFAULT_SETTINGS,
      ...stripNulls(res),
      whatsappNumber: DEFAULT_SETTINGS.whatsappNumber,
      agentName: DEFAULT_SETTINGS.agentName,
      agentTagline: DEFAULT_SETTINGS.agentTagline,
    };
  // The owner-confirmed phone is bundled until CMS contact data is updated.
  // Retain existing social channels and personal photo. Legacy
  // market copy and unreviewed logo assets must not appear on the new site.
  const {
    headshotUrl,
    facebookUrl,
    instagramUrl,
    linkedinUrl,
    tiktokUrl,
    youtubeUrl,
    xUrl,
  } = res;
  return {
    ...DEFAULT_SETTINGS,
    ...stripNulls({
      headshotUrl,
      facebookUrl,
      instagramUrl,
      linkedinUrl,
      tiktokUrl,
      youtubeUrl,
      xUrl,
    }),
  };
}

export async function getClusters(): Promise<ClusterData[]> {
  const res = await query<ClusterData[]>(CLUSTERS_QUERY);
  const available = res?.filter((item) => DEFAULT_CLUSTERS.some(({ key }) => key === item.key));
  return (available?.length ? available : DEFAULT_CLUSTERS).map(c=>({...c,title:plainInsuranceText(c.title),intent:plainInsuranceText(c.intent),lines:plainInsuranceText(c.lines)}));
}

export async function getCluster(key: ClusterKey): Promise<ClusterData> {
  const all = await getClusters();
  return (
    all.find((c) => c.key === key) ??
    DEFAULT_CLUSTERS.find((c) => c.key === key)!
  );
}

export async function getLines(clusterKey?: ClusterKey): Promise<LineData[]> {
  const res = await query<LineData[]>(LINES_QUERY);
  const available = res?.filter((item) => DEFAULT_CLUSTERS.some(({ key }) => key === item.clusterKey));
  const all = available?.length ? available : DEFAULT_LINES;
  return (clusterKey ? all.filter((l) => l.clusterKey === clusterKey) : all).map(l=>({...l,title:plainInsuranceText(l.title),blurb:plainInsuranceText(l.blurb)}));
}

export async function getTestimonials(): Promise<TestimonialData[]> {
  const res = await query<TestimonialData[]>(TESTIMONIALS_QUERY);
  return res?.length ? res : DEFAULT_TESTIMONIALS;
}

export async function getCostFigures(): Promise<Record<string, number>> {
  const res = await query<{ key: string; value: number }[]>(COST_FIGURES_QUERY);
  if (!res?.length) return DEFAULT_COST_FIGURE_VALUES;
  // Start from defaults so a missing row never breaks a tool.
  const map = { ...DEFAULT_COST_FIGURE_VALUES };
  for (const f of res)
    if (f.key && typeof f.value === "number") map[f.key] = f.value;
  return map;
}

export async function getAbout(): Promise<AboutData> {
  const res = await query<Partial<AboutData>>(ABOUT_QUERY);
  return res ? { ...DEFAULT_ABOUT, ...stripNulls(res) } : DEFAULT_ABOUT;
}

export async function getCalculatorSettings(): Promise<CalculatorSettings> {
  const res = await query<Record<string, number | null>>(CALCULATOR_QUERY);
  if (!res) return DEFAULT_CALCULATOR;
  // Sanity stores percentages (e.g. 2.5); convert to decimals (0.025).
  const out = { ...DEFAULT_CALCULATOR };
  for (const k of Object.keys(out) as (keyof CalculatorSettings)[]) {
    const v = res[k];
    if (typeof v === "number") out[k] = v / 100;
  }
  return out;
}

export async function getIllnessCosts(): Promise<IllnessCost[]> {
  const res = await query<IllnessCost[]>(ILLNESS_COSTS_QUERY);
  return res?.length ? res : DEFAULT_ILLNESS_COSTS;
}

// Editable copy for a single product page. Returns null (so the caller falls
// back to the bundled content.ts) when Sanity isn't configured or has no match.
export type LineDetailContent = {
  title?: string;
  tagline?: string;
  what?: string[];
  why?: string[];
};
const LINE_DETAIL_QUERY = `*[_type == "lineDetail" && contentEdition == "joanson-v1" && clusterKey == $clusterKey && slug.current == $slug][0]{
  title, tagline, what, why
}`;
export async function getLineDetail(
  clusterKey: string,
  slug: string,
): Promise<LineDetailContent | null> {
  if (!isSanityConfigured) return null;
  try {
    return await getClient().fetch<LineDetailContent>(
      LINE_DETAIL_QUERY,
      { clusterKey, slug },
      fetchOpts,
    );
  } catch {
    return null;
  }
}
