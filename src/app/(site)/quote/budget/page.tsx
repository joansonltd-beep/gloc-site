import type {Metadata} from 'next';
import BudgetQuoteForm from '@/components/BudgetQuoteForm';
import {pageMetadata} from '@/lib/seo';
export const metadata:Metadata=pageMetadata({title:'See what your monthly budget could get you',description:'Request life insurance options based on your monthly premium budget.',alternates:{canonical:'/quote/budget'}});
export default function BudgetQuotePage(){return <BudgetQuoteForm/>;}
