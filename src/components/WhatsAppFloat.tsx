"use client";

import { WhatsAppIcon } from "@/components/icons";
import { captureLead } from "@/lib/leadCapture";
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { buildWhatsAppLink } from '@/config/site';
import { floatingWhatsAppNumber, linksToLeadForm } from '@/lib/whatsapp-routing';

function mainHasFormOrFormLink() {
  const main=document.querySelector('main');
  return Boolean(main?.querySelector('form')||Array.from(main?.querySelectorAll<HTMLAnchorElement>('a[href]')||[]).some(link=>linksToLeadForm(link.href,window.location.origin)));
}
function subscribeToMainContent(onChange:()=>void) {
  const main=document.querySelector('main');
  if(!main)return ()=>{};
  const observer=new MutationObserver(onChange);
  observer.observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  return ()=>observer.disconnect();
}

// Persistent WhatsApp float button on every page (spec.md §8).
export default function WhatsAppFloat() {
  const pathname=usePathname();
  const hasFormOrFormLink=useSyncExternalStore(subscribeToMainContent,mainHasFormOrFormLink,()=>false);
  const message = "Hi Joanson, I've come across your website, and I'd like to discuss my financial goals with you.";

  return (
    <a
      href={buildWhatsAppLink(floatingWhatsAppNumber(pathname,hasFormOrFormLink),message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message on WhatsApp"
      onClick={() => captureLead({ source: "float-button", message })}
      className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-[#087948] text-white hover:bg-[#06633a] focus-visible:ring-2 focus-visible:ring-[#087948] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="h-6 w-6 fill-current" />
    </a>
  );
}
