type Result = {ok:true} | {ok:false;message:string};
export async function submitBrochure(payload:Record<string,unknown>, send:typeof fetch=fetch, pause=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms))):Promise<Result> {
  const body=JSON.stringify(payload);
  for(let attempt=0;attempt<2;attempt++) {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),25000);
    try {
      const response=await send('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body});
      const result=await response.json().catch(()=>null);
      if(response.ok&&result?.saved===true)return {ok:true};
      if(response.status===429)return {ok:false,message:'There have been several attempts from this connection. Your details are still here. Please wait 10 minutes before trying again.'};
      if(response.status===400)return {ok:false,message:'Please check your email and phone number, and choose an insurance option again. Your details are still here.'};
      if(response.status===403)return {ok:false,message:'This page could not verify the request. Your details are still here. Please try again from www.joansonbjames.com.'};
      if(response.status<500)break;
    } catch { /* Retry a temporary connection failure with the same request ID. */ }
    finally {clearTimeout(timeout);}
    if(attempt===0)await pause(1000);
  }
  return {ok:false,message:'The connection could not confirm your request. Your details are still here. Please try again; retrying will not create a duplicate request.'};
}
