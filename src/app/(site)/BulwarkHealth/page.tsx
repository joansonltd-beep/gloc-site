import type {Metadata} from 'next';
import BulwarkHealthForm from '@/components/BulwarkHealthForm';
export const metadata:Metadata={title:'Bulwark health insurance enrollment',robots:{index:false,follow:false}};
export default function Page(){return <BulwarkHealthForm/>;}
