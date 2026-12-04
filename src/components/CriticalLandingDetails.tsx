import Link from "next/link";

function Person() {
  return <svg viewBox="0 0 24 32" width="24" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="7" r="5"/><path d="M3 30V22a9 9 0 0 1 18 0v8M7 22v8M17 22v8"/></svg>;
}
export function CriticalFamilyRow() {
  return <div className="critical-family"><span className="critical-people" aria-hidden="true">{Array.from({length:6},(_,index)=><Person key={index}/>)}</span><p>You + up to 5</p></div>;
}
export function criticalAgeTag(pageId:string, text:string) {
  if(pageId==="4.5") { const age=text.match(/Open to(?: women up to)? (\d+)/i)?.[1]; return age?`Open to age ${age}`:null; }
  if(pageId==="4.7") { const ages=text.match(/Ages (\d+ to \d+)/i)?.[1]; return ages?`Ages ${ages}`:null; }
  return null;
}
export default function CriticalLandingDetails({pageId}:{pageId:string}) {
  if(pageId==="4.1") return <section className="critical-payment-steps"><h3>Lump sum, paid to you</h3><ol>{["Qualifying diagnosis","Claim assessment","Payment if approved"].map((label,index)=><li key={label}><svg viewBox="0 0 36 40" width="36" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{index===0?<><path d="M10 4v14a8 8 0 0 0 16 0V4M7 4h6M23 4h6M18 26v4a6 6 0 0 0 12 0"/><circle cx="30" cy="25" r="3"/></>:index===1?<><path d="M8 6h20v30H8zM14 3h8v6h-8zM12 17h12M12 23h12M12 29h8"/></>:<><rect x="3" y="10" width="30" height="20"/><circle cx="18" cy="20" r="6"/><path d="M7 15h3M26 25h3"/></>}</svg><span>{label}</span></li>)}</ol></section>;
  if(pageId==="4.3") return <p className="critical-income-formula">Monthly costs × months of recovery = cover needed</p>;
  if(pageId==="4.7") return <Link className="landing-related" href="/tools#critical-illness">Critical Illness Costs calculator</Link>;
  return null;
}
