import type {Metadata} from 'next';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import {pageMetadata} from '@/lib/seo';
export const metadata:Metadata=pageMetadata({title:'Request a free quote',description:'Ask about life, health, critical illness, retirement, investment and group insurance options.',alternates:{canonical:'/quote'}});
export default function QuotePage(){return <QuoteRequestForm standalone/>;}
