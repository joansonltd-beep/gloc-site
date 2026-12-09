"use client";
import {useState} from "react";
export default function ArticleShare({title,prompt}:{title:string;prompt:string}){
 const [status,setStatus]=useState("");
 async function copy(){try{await navigator.clipboard.writeText(window.location.href);setStatus("Link copied.");}catch{setStatus("Copy the address from your browser to share this article.");}}
 function whatsapp(){const message=title+"\n"+window.location.href;window.open("https://wa.me/?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}
 return <section className="article-share" aria-label="Share this article"><p>{prompt}</p><div><button type="button" onClick={whatsapp}>Share on WhatsApp <span aria-hidden>↗</span></button><button type="button" onClick={copy}>Copy article link</button></div><p role="status" className="advice-small">{status}</p></section>;
}
