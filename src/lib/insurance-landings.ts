import pages from "./insurance-landing-pages.json";
export type InsuranceLanding = typeof pages[number];
export const landingPages = pages;
export const SHOW_GUARDIAN_INDIVIDUAL_HEALTH = false;
export function landingFor(type: string, age: string) { return landingPages.find(page => page.type === type && page.age === age); }
export function landingOptions(page: InsuranceLanding) { return page.options.filter(option => SHOW_GUARDIAN_INDIVIDUAL_HEALTH || !option.includes("Guardian Individual Health")); }
export function landingCardOption(page:InsuranceLanding,card:InsuranceLanding['cards'][number],index:number) {
 const options=landingOptions(page), fallback="Not sure yet, recommend one";
 if(page.id==="9.7")return options[index]||fallback;
 const normal=(s:string)=>s.toLowerCase().replace(/\b(sagicor|guardian|jn|life)\b/g,'').replace(/[^a-z0-9]/g,'');
 const name=normal(card.product);
 const matches=options.filter(option=>option!==fallback).filter(option=>{const value=normal(option);return value.length>=4&&(value.includes(name)||name.includes(value));});
 if(matches.length)return matches.length===1?matches[0]:fallback;
 const carrier=card.carrier.split(' ')[0];
 const carrierOptions=carrier?options.filter(option=>option.startsWith(carrier)):[];
 if(carrierOptions.length===1)return carrierOptions[0];
 if(page.id==="5.3"&&index===2)return "Accident rider on a term plan";
 return fallback;
}
export const typeSlugs: Record<string,string> = {"Life insurance":"life-insurance", "Term insurance":"term-insurance", "Health insurance":"health-insurance", "Critical illness cover":"critical-illness-insurance", "Critical illness insurance":"critical-illness-insurance", "Personal accident":"personal-accident", "Retirement planning":"retirement-planning", "Investments":"investments", "Group coverage":"group-insurance", "Help choosing coverage":"help-choosing-insurance"};
export const ageSlugs: Record<string,string> = {"18 to 25":"18-to-25", "26 to 35":"26-to-35", "36 to 45":"36-to-45", "46 to 55":"46-to-55", "56 to 65":"56-to-65", "66 or older":"66-or-older", "Prefer not to say":"all-ages"};
export function finderDestination(age: string, goal: string) {
  if(goal === "Guards Income Protector") return `/protect/guards-income-protector?age=${encodeURIComponent(age)}&goal=${encodeURIComponent(goal)}`;
  const type=typeSlugs[goal] || ({"Group insurance":"group-insurance","Help choosing insurance":"help-choosing-insurance"} as Record<string,string>)[goal], ageSlug=ageSlugs[age];
  return landingFor(type,ageSlug) ? `/insurance/${type}/${ageSlug}` : `/insurance-enquiry?age=${encodeURIComponent(age)}&goal=${encodeURIComponent(goal)}`;
}
