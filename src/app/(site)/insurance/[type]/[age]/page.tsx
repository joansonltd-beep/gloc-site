import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InsuranceLanding from "@/components/InsuranceLanding";
import { landingPages, landingFor } from "@/lib/insurance-landings";
import photos from "@/lib/landing-photos.json";
import { getSiteSettings } from "@/lib/siteData";
import "./landing.css";
export const dynamicParams=false;
export function generateStaticParams(){return landingPages.map(({type,age})=>({type,age}));}
type Props={params:Promise<{type:string;age:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {type,age}=await params;const page=landingFor(type,age);if(!page)return {robots:{index:false,follow:false}};
 return {title:{absolute:`${page.typeLabel} in Jamaica, ages ${page.ageLabel} | Joanson Baptiste James, Financial Advisor`},description:page.subheadline,alternates:{canonical:`/insurance/${type}/${age}`},robots:{index:false,follow:true}};
}
export default async function Page({params}:Props){
 const {type,age}=await params;const page=landingFor(type,age);if(!page)notFound();
 const photo=(photos as Record<string,{src:string;alt:string}>)[page.id];if(!photo)notFound();
 const settings=await getSiteSettings();
 return <InsuranceLanding page={page} photo={photo} headshot={settings.headshotUrl || undefined}/>;
}
