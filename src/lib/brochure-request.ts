import { landingFor, landingOptions } from "./insurance-landings";
export const brochureConsent = "I agree to be contacted about this request.";
export function parseBrochureRequest(body: Record<string,unknown>) {
  const text = (value:unknown,max:number) => typeof value === "string" && value.length <= max ? value.trim() : "";
  const name=text(body.name,100), email=text(body.email,254), phone=text(body.phone,30), product=text(body.product,200), requestId=text(body.requestId,36);
  const page=landingFor(text(body.type,80),text(body.age,30));
  if (!page || body.pageId!==page.id || !name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\+?[\d\s()-]+$/.test(phone) || phone.replace(/\D/g,"").length<7 || phone.replace(/\D/g,"").length>15 || !landingOptions(page).includes(product) || body.contactConsent!==true || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(requestId)) return null;
  return {requestId,name,email,phone,product,pageId:page.id,type:page.type,ageSlug:page.age,age:page.ageLabel,utmSource:text(body.utmSource,200),emailConsent:body.emailConsent===true,emailPermission:body.emailConsent===true?"Permission given":"Permission not given",contactConsent:true as const,messagingPermission:body.whatsappConsent===true?"Yes":"No",method:"Phone",entry:"Brochure request",goal:page.typeLabel,dateOfBirth:"",employment:"",employmentBasis:"",currentCover:"",timeframe:"",incomeType:"",incomeAmount:"",incomeFrequency:"",contactDays:[] as string[],contactWindows:[] as string[],company:"",headcount:0,coverAmount:0,purpose:"",notes:`Brochure request: ${product}. Page ${page.id}; ${page.type}; ${page.age}. UTM source: ${text(body.utmSource,200) || "Not supplied"}. Consent: ${brochureConsent}`,survey:undefined};
}
