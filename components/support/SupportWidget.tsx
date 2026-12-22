"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, SendHorizontal, ArrowUpRight, RotateCcw, Sparkles } from "lucide-react";
import Link, {useLocale} from "@/lib/i18n/client";
import { answerSupport, supportCopy, type SupportAnswer } from "@/lib/support/knowledge";

type Message={id:number;question:string;answer:SupportAnswer};
export default function SupportWidget({mode}:{mode:"demo"|"ai"|"live"}){
 const locale=useLocale(), c=supportCopy[locale];
 const [open,setOpen]=useState(false),[draft,setDraft]=useState(""),[messages,setMessages]=useState<Message[]>([]),[busy,setBusy]=useState(false);
 const launcher=useRef<HTMLButtonElement>(null), input=useRef<HTMLInputElement>(null), end=useRef<HTMLDivElement>(null), seq=useRef(0), request=useRef<AbortController|null>(null);
 const session=useRef("");
 useEffect(()=>{if(!open)return;input.current?.focus({preventScroll:true});const close=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);launcher.current?.focus({preventScroll:true})}};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[open]);
 useEffect(()=>{if(open)end.current?.scrollIntoView({block:"nearest",behavior:"instant"})},[messages,open,busy]);
 useEffect(()=>()=>request.current?.abort(),[]);
 function reset(){seq.current++;request.current?.abort();setMessages([]);setDraft("");setBusy(false);session.current="";input.current?.focus({preventScroll:true})}
 async function send(text:string){
  if(busy||messages.length>=12)return;
  const question=text.trim().slice(0,500);if(!question)return;
  const id=++seq.current;setDraft("");
  if(mode==="demo"){setMessages(prev=>[...prev,{id,question,answer:answerSupport(question,locale)}]);return}
  setBusy(true);
  const controller=new AbortController();request.current=controller;
  if(!session.current)session.current=crypto.randomUUID();
  try{
   const r=await fetch("/api/support",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question,locale,session:session.current}),signal:controller.signal});
   const answer:SupportAnswer=r.ok?await r.json():{...answerSupport(question,locale),engine:"local"};
   if(seq.current===id)setMessages(prev=>[...prev,{id,question,answer}]);
  }catch{if(seq.current===id)setMessages(prev=>[...prev,{id,question,answer:{...answerSupport(question,locale),engine:"local"}}]);}
  finally{if(seq.current===id)setBusy(false)}
 }
 return <div className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] right-3 z-[120] sm:bottom-6 sm:right-6">
 <button ref={launcher} type="button" onClick={()=>setOpen(v=>!v)} aria-label={open?c.close:c.open} aria-expanded={open} aria-controls="kesio-support-panel" className={"ml-auto flex h-14 items-center gap-2 rounded-full bg-[#DA291C] px-4 text-sm font-semibold text-white shadow-lg outline-offset-4 transition-colors hover:bg-[#B92117] focus-visible:outline-2 focus-visible:outline-[#DA291C] "+(open?"w-14 justify-center px-0":"")}>{open?<X aria-hidden size={24}/>:<><MessageCircle aria-hidden size={23}/><span>{c.open}</span></>}</button>
 {open&&<section id="kesio-support-panel" role="region" aria-label={c.title} className="absolute bottom-[68px] right-0 flex h-[min(580px,calc(100dvh-100px-env(safe-area-inset-top)-env(safe-area-inset-bottom)))] w-[min(390px,calc(100vw-24px))] sm:h-[min(580px,calc(100dvh-112px-env(safe-area-inset-top)-env(safe-area-inset-bottom)))] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-[#151A20] shadow-[0_18px_65px_rgba(0,0,0,.21)]">
 <header className="flex shrink-0 items-center gap-3 bg-[#151A20] px-4 py-4 text-white">
 <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10"><Sparkles aria-hidden size={20}/></span>
 <div className="min-w-0 flex-1"><h2 className="text-[15px] font-bold leading-tight">{c.title}</h2><p className="mt-1 text-xs text-white/75">{mode==="demo"?c.demo:mode==="live"?c.live:c.ai}</p></div>
 <button type="button" aria-label={c.reset} onClick={reset} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2"><RotateCcw size={18} aria-hidden/></button>
 <button type="button" aria-label={c.close} onClick={()=>{setOpen(false);launcher.current?.focus({preventScroll:true})}} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2"><X size={20} aria-hidden/></button>
 </header>
 <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
 <div className="max-w-[95%] rounded-2xl rounded-tl-sm bg-[#F2F3F4] p-3 text-sm leading-relaxed">{c.welcome}</div>
 {!messages.length&&<div className="mt-3 grid gap-2">{c.prompts.map(p=><button key={p} type="button" onClick={()=>send(p)} className="min-h-11 rounded-xl border border-black/10 px-3 py-2 text-left text-sm font-semibold hover:border-[#DA291C] hover:text-[#DA291C] focus-visible:outline-2 focus-visible:outline-[#DA291C]">{p}<ArrowUpRight className="ml-2 inline" size={14} aria-hidden/></button>)}</div>}
 <div role="log" aria-live="polite" aria-relevant="additions" aria-atomic="false">{messages.map(({id,question,answer})=><div key={id} className="mt-4 space-y-2"><div className="ml-auto max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-[#DA291C] p-3 text-sm leading-relaxed text-white">{question}</div><div className="max-w-[96%] whitespace-pre-wrap break-words rounded-2xl rounded-tl-sm bg-[#F2F3F4] p-3 text-sm leading-relaxed">{mode!=="demo"&&<span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-black/55">{answer.engine==="ai"?c.aiAnswer:c.localAnswer}</span>}{answer.text}{answer.route&&<Link onClick={()=>setOpen(false)} href={answer.route} className="mt-2 flex min-h-11 items-center gap-1 font-bold text-[#B92117] underline underline-offset-4">{c.more}<ArrowUpRight aria-hidden size={15}/></Link>}</div></div>)}
 {busy&&<p role="status" className="mt-3 text-sm text-black/60">{c.waiting}</p>}</div><div ref={end}/>
 </div>
 <div className="shrink-0 border-t border-black/10 bg-white p-3">
 <p className="mb-2 text-[11px] leading-4 text-black/65">{mode==="demo"?c.localNotice:mode==="live"?c.liveNotice:c.privacyNotice}</p>
 <form className="flex items-center gap-2" onSubmit={e=>{e.preventDefault();send(draft)}}>
 <input ref={input} value={draft} maxLength={500} onChange={e=>setDraft(e.target.value)} disabled={busy||messages.length>=12} placeholder={c.placeholder} aria-label={c.placeholder} className="h-12 min-w-0 flex-1 rounded-xl border border-black/15 bg-white px-3 text-base focus:border-[#DA291C] focus:outline-none focus:ring-1 focus:ring-[#DA291C]"/>
 <button type="submit" aria-label={c.send} disabled={!draft.trim()||busy||messages.length>=12} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#DA291C] text-white disabled:bg-black/15 disabled:text-black/40 focus-visible:outline-2 focus-visible:outline-[#DA291C]"><SendHorizontal aria-hidden size={20}/></button>
 </form>
 {messages.length>=12&&<p role="status" className="mt-2 text-xs">{c.limit}</p>}
 <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold"><Link href="/contact" onClick={()=>setOpen(false)} className="inline-flex min-h-9 items-center text-[#B92117] underline underline-offset-4">{c.team}</Link>{mode!=="demo"&&<Link href="/privacy-policy#ai-support" onClick={()=>setOpen(false)} className="inline-flex min-h-9 items-center text-black/65 underline underline-offset-4">{c.privacyLink}</Link>}<a href="mailto:info@kesiolabs.com" className="inline-flex min-h-9 items-center text-black/65 underline underline-offset-4">{c.email}</a></div>
 </div>
 </section>}
 </div>
}
