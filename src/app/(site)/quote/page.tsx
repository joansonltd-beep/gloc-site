import type {Metadata} from 'next';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import BudgetQuoteForm from '@/components/BudgetQuoteForm';
import {pageMetadata} from '@/lib/seo';
export const metadata:Metadata=pageMetadata({title:'Request a free quote',description:'Ask about life, health, critical illness, retirement, investment and group insurance options.',alternates:{canonical:'/quote'}});
export default async function QuotePage({searchParams}:{searchParams:Promise<{ad?:string}>}){const {ad}=await searchParams;return ad==='budget'?<BudgetQuoteForm/>:<QuoteRequestForm standalone/>;}
