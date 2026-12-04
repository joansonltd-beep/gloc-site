import pages from "./insurance-landing-pages.json";
export type InsuranceLanding = typeof pages[number];
// Batches one to four enabled for review; other routes remain unavailable.
export const landingPages = pages.filter(page => ["life-insurance", "term-insurance", "health-insurance", "critical-illness-insurance"].includes(page.type));
export const SHOW_GUARDIAN_INDIVIDUAL_HEALTH = false;
export function landingFor(type: string, age: string) { return landingPages.find(page => page.type === type && page.age === age); }
export function landingOptions(page: InsuranceLanding) { return page.options.filter(option => SHOW_GUARDIAN_INDIVIDUAL_HEALTH || !option.includes("Guardian Individual Health")); }
export const typeSlugs: Record<string,string> = {"Life insurance":"life-insurance", "Term insurance":"term-insurance", "Health insurance":"health-insurance", "Critical illness cover":"critical-illness-insurance", "Critical illness insurance":"critical-illness-insurance", "Personal accident":"personal-accident", "Retirement planning":"retirement-planning", "Investments":"investments", "Group coverage":"group-insurance", "Help choosing coverage":"help-choosing-insurance"};
export const ageSlugs: Record<string,string> = {"18 to 25":"18-to-25", "26 to 35":"26-to-35", "36 to 45":"36-to-45", "46 to 55":"46-to-55", "56 to 65":"56-to-65", "66 or older":"66-or-older", "Prefer not to say":"all-ages"};
export function finderDestination(age: string, goal: string) {
  const type=typeSlugs[goal], ageSlug=ageSlugs[age];
  return landingFor(type,ageSlug) ? `/insurance/${type}/${ageSlug}` : `/insurance-enquiry?age=${encodeURIComponent(age)}&goal=${encodeURIComponent(goal)}`;
}
