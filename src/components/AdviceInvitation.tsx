import Link from "next/link";
export default function AdviceInvitation({title="Let’s work through your numbers.",body="Tell me what you are working towards. We can look at the decisions together."}:{title?:string;body?:string}){return <section className="advice-invitation"><div><h2>{title}</h2><p>{body}</p></div><Link className="advice-button" href="/book">Start a conversation </Link></section>;}
