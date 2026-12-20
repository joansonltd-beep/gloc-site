export const enquiryWhatsAppNumber = '18763120015';
export const formWhatsAppNumber = '18762109898';

export function isLeadFormPath(pathname:string) {
  const path=pathname.toLowerCase().replace(/\/+$/,'');
  return ['/book','/review','/quote','/insurance','/insurance-enquiry','/coverage-enquiry','/anonymousfeedback','/survey','/bulwarkgip','/bulwarkhealth'].some(route=>path===route||path.startsWith(route+'/'));
}

export function linksToLeadForm(href:string,origin:string) {
  try {
    const url=new URL(href,origin),current=new URL(origin);
    const ownHost=url.origin===current.origin||(['joansonbjames.com','www.joansonbjames.com'].includes(url.hostname)&&['joansonbjames.com','www.joansonbjames.com'].includes(current.hostname));
    return ownHost&&/^https?:$/.test(url.protocol)&&isLeadFormPath(url.pathname);
  } catch {return false;}
}

export function floatingWhatsAppNumber(pathname:string,hasFormOrFormLink=false) {
  if(pathname.replace(/\/+$/,'')==='')return enquiryWhatsAppNumber;
  return isLeadFormPath(pathname)||hasFormOrFormLink?formWhatsAppNumber:enquiryWhatsAppNumber;
}
