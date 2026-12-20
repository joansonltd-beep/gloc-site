"use client";

import {usePathname} from 'next/navigation';
import {buildWhatsAppLink} from '@/config/site';
import {floatingWhatsAppNumber} from '@/lib/whatsapp-routing';

export default function FooterWhatsAppLink() {
  const pathname=usePathname();
  return <a href={buildWhatsAppLink(floatingWhatsAppNumber(pathname), "Hi Joanson, I've come across your website, and I'd like to discuss my financial goals with you.")} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>;
}
