export function isInternalBookingVisit(previousPath:string|null,referrer:string,origin:string) {
  if(previousPath!==null)return true;
  if(!referrer)return false;
  try {
    const from=new URL(referrer), current=new URL(origin);
    return from.origin===current.origin ||
      (['joansonbjames.com','www.joansonbjames.com'].includes(from.hostname)&&
       ['joansonbjames.com','www.joansonbjames.com'].includes(current.hostname));
  } catch {return false;}
}
