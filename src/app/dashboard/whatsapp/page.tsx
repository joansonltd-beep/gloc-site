import Link from 'next/link';
import {redirect} from 'next/navigation';
import {authenticated,configured} from '@/lib/dashboard/auth';
import {listWhatsAppConversations} from '@/lib/whatsapp/inbox';

export const dynamic='force-dynamic';
export const metadata={title:'WhatsApp inbox | Private Dashboard',robots:{index:false,follow:false}};

const time=(value:string)=>new Date(value).toLocaleString('en-JM',{timeZone:'America/Jamaica',dateStyle:'medium',timeStyle:'short'});

export default async function WhatsAppInboxPage(){
  if(!configured()||!await authenticated())redirect('/dashboard/login');
  let conversations;
  try{conversations=await listWhatsAppConversations();}
  catch(error){
    const message=error instanceof Error?error.message:'';
    const category=/token|credential|oidc/i.test(message)?'storage-authentication':/403|forbidden|access denied|unauthorized/i.test(message)?'storage-permission':/429|rate.?limit/i.test(message)?'storage-rate-limit':/json|unexpected token/i.test(message)?'stored-data-format':/getTime|localeCompare|messages/i.test(message)?'stored-data-shape':/fetch|network|timeout/i.test(message)?'storage-connection':'storage-read-failed';
    console.error('[whatsapp-inbox]',category,{tokenConfigured:Boolean(process.env.BLOB_READ_WRITE_TOKEN),storeConfigured:Boolean(process.env.BLOB_STORE_ID)});
    return <main style={{maxWidth:1100,margin:'0 auto',padding:'28px 20px',fontFamily:'Arial,sans-serif',color:'#173d33'}}><Link href="/dashboard/desk">← Lead Desk</Link><h1>WhatsApp inbox</h1><p role="alert">The message log could not be loaded. Try refreshing the page.</p></main>;}
  return <main style={{maxWidth:1100,margin:'0 auto',padding:'28px 20px',fontFamily:'Arial,sans-serif',color:'#173d33'}}>
    <Link href="/dashboard/desk" style={{color:'#126553'}}>← Lead Desk</Link>
    <header style={{margin:'22px 0 28px'}}><p style={{fontSize:11,letterSpacing:2,color:'#54806d',fontWeight:700}}>PRIVATE WORKSPACE · +1 876-312-0015</p><h1 style={{fontSize:32,margin:'8px 0'}}>WhatsApp inbox</h1><p style={{color:'#62766c',lineHeight:1.6}}>Inbound messages and replies handled by the website assistant. New messages are added as they arrive.</p><p style={{fontSize:13,color:'#62766c'}}>{conversations.length} recent {conversations.length===1?'conversation':'conversations'}</p></header>
    {!conversations.length?<section style={{padding:24,background:'#fff',border:'1px solid #dce8e0',borderRadius:12}}><h2 style={{marginTop:0}}>No messages logged yet</h2><p>New WhatsApp messages will appear here after the inbox logging update is deployed.</p></section>:<section aria-label="Conversations" style={{display:'grid',gap:14}}>
      {conversations.map(conversation=>{
        const last=conversation.messages.at(-1);
        return <details key={conversation.waId} style={{background:'#fff',border:'1px solid #dce8e0',borderRadius:12,overflow:'hidden'}}>
          <summary style={{cursor:'pointer',padding:'18px 20px',display:'flex',flexWrap:'wrap',alignItems:'center',gap:'8px 18px'}}>
            <strong style={{minWidth:160}}>{conversation.profileName||'WhatsApp contact'}</strong><span>{conversation.waId}</span><span style={{color:'#6b7e74',fontSize:13}}>{last?.content||'No message text'}</span><time style={{marginLeft:'auto',fontSize:12,color:'#6b7e74'}}>{last?time(last.at):time(conversation.updatedAt)}</time>
          </summary>
          <div style={{borderTop:'1px solid #e6eee8',padding:18,display:'grid',gap:10}}>
            {conversation.messages.map(message=><article key={message.id} style={{justifySelf:message.direction==='outbound'?'end':'start',maxWidth:'min(760px,95%)',padding:'12px 15px',borderRadius:10,background:message.direction==='outbound'?'#e8f3ed':'#f3f6f4',overflowWrap:'anywhere'}}>
              <p style={{fontSize:10,textTransform:'uppercase',letterSpacing:1,color:'#547567',margin:'0 0 6px'}}>{message.direction==='outbound'?'Sent by assistant':'Received'} · {message.type}{message.status==='failed'?' · not sent':''}</p>
              <p style={{whiteSpace:'pre-wrap',lineHeight:1.55,margin:0}}>{message.content}</p>
              {message.mediaId&&<p style={{fontSize:11,color:'#62766c',margin:'7px 0 0'}}>Media attachment recorded. WhatsApp media files are not copied into this inbox.</p>}
              <time style={{display:'block',fontSize:10,color:'#718379',marginTop:8}}>{time(message.at)}</time>
            </article>)}
          </div>
        </details>;
      })}
    </section>}
    <footer style={{fontSize:12,color:'#718379',marginTop:24,lineHeight:1.6}}>This private inbox stores message history in the website’s private Vercel Blob storage. Messages received before this update was deployed cannot be recovered here.</footer>
  </main>;
}
