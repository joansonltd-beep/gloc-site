import 'server-only';
import {createHash,randomUUID} from 'node:crypto';
import {list} from '@vercel/blob';
import {Conflict,readDocument,writeDocument} from '@/lib/dashboard/storage';

export type WhatsAppLogMessage={
  id:string;
  direction:'inbound'|'outbound';
  type:string;
  content:string;
  mediaId?:string;
  at:string;
  status?:'sent'|'failed';
};
export type WhatsAppConversation={
  waId:string;
  profileName:string;
  updatedAt:string;
  messages:WhatsAppLogMessage[];
};
const PREFIX='whatsapp/conversations/';
export const whatsappConversationId=(waId:string)=>createHash('sha256').update(waId).digest('hex');
const pathFor=(waId:string)=>`${PREFIX}${whatsappConversationId(waId)}.json`;

export async function appendWhatsAppMessage(input:Omit<WhatsAppLogMessage,'id'|'status'> & {id?:string;status?:'sent'|'failed';waId:string;profileName?:string}){
  const {waId,profileName='',...message}=input;
  const entry:WhatsAppLogMessage={...message,id:message.id||randomUUID()};
  const path=pathFor(waId);
  for(let attempt=0;attempt<8;attempt++){
    const {value:previous,etag}=await readDocument<WhatsAppConversation|null>(path,null);
    if(previous?.messages.some(item=>item.id===entry.id))return;
    const messages=[...(previous?.messages??[]),entry].sort((a,b)=>a.at.localeCompare(b.at));
    const next:WhatsAppConversation={
      waId,
      profileName:profileName||previous?.profileName||'',
      updatedAt:previous?.updatedAt&&previous.updatedAt>entry.at?previous.updatedAt:entry.at,
      messages,
    };
    try{await writeDocument(path,next,etag);return;}catch(error){if(error instanceof Conflict)continue;throw error;}
  }
  throw new Conflict('Could not append WhatsApp message after concurrent updates.');
}

export async function listWhatsAppConversations(limit=200){
  const blobs:{pathname:string;uploadedAt:Date}[]=[];
  let cursor:string|undefined;
  do{
    const page=await list({prefix:PREFIX,limit:1000,...(cursor?{cursor}:{})});
    blobs.push(...page.blobs.map(blob=>({pathname:blob.pathname,uploadedAt:blob.uploadedAt})));
    cursor=page.hasMore?page.cursor:undefined;
  }while(cursor);
  blobs.sort((a,b)=>b.uploadedAt.getTime()-a.uploadedAt.getTime());
  const rows=await Promise.all(blobs.slice(0,limit).map(async blob=>{
    const {value}=await readDocument<WhatsAppConversation|null>(blob.pathname,null);
    return value;
  }));
  return rows.filter((row):row is WhatsAppConversation=>Boolean(row)).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
}
