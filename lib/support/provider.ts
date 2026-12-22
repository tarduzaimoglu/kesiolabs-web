import "server-only";
import type {Locale} from "@/lib/i18n/locale";
import {answerSupport,type SupportAnswer} from "./knowledge";
import {publicIntent} from "./public-intent";

// Trial configuration is branch-specific and only usable on Vercel Preview.
// Keep the model allowlist conservative and never use paid-only or provider-fallback models.
const freeModels = ["@cf/google/gemma-4-26b-a4b-it"] as const;
export function cloudflareTrialEnabled(){
 const model=process.env.KESIO_SUPPORT_CF_MODEL;
 return process.env.VERCEL_ENV==="preview" &&
 process.env.VERCEL_GIT_COMMIT_REF==="experiment/kesiolabs-support" &&
 process.env.KESIO_SUPPORT_CF_FREE_TRIAL==="1" &&
 process.env.KESIO_SUPPORT_CF_GATEWAY_READY==="1" &&
 /^[a-f0-9]{32}$/i.test(process.env.KESIO_SUPPORT_CF_ACCOUNT_ID??"") &&
 /^[a-z0-9-]{1,64}$/.test(process.env.KESIO_SUPPORT_CF_GATEWAY_ID??"") &&
 !!process.env.KESIO_SUPPORT_CF_TOKEN &&
 freeModels.some(x=>x===model);
}
export function productionSupportEnabled(){return false}
export function previewOriginAllowed(req:Request){
 const origin=req.headers.get("origin");
 const allowed=[process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL].filter(Boolean).map(host=>"https://"+host);
 return !!origin && allowed.includes(origin) && req.headers.get("sec-fetch-site")==="same-origin";
}
// The model selects an approved index, never generates claims, links or markup.
// Workers AI account must remain Free and the dedicated gateway must enforce rate
// limiting with Standard billing, no retries, no logs, no cache. No bypass path.
export async function providerAnswer(question:string,locale:Locale,transport:typeof fetch=fetch):Promise<SupportAnswer>{
 const fallback=(diagnostic:NonNullable<SupportAnswer["diagnostic"]>)=>({...answerSupport(question,locale),engine:"local" as const,diagnostic});
 if(!cloudflareTrialEnabled())return fallback("disabled");
 const {blocked,terms,intents,candidates}=publicIntent(question,locale);
 if(blocked)return {...answerSupport("",locale),engine:"local",diagnostic:"privacy"};
 if(!terms.length||!candidates.length)return {...answerSupport("",locale),engine:"local",diagnostic:"unknown"};
 const available=candidates.map((e,i)=>({index:i+1,topics:e.keys[locale],approvedAnswer:e.answers[locale]}));
 const account=process.env.KESIO_SUPPORT_CF_ACCOUNT_ID!;
 const gateway=process.env.KESIO_SUPPORT_CF_GATEWAY_ID!;
 try {
  const r=await transport("https://api.cloudflare.com/client/v4/accounts/"+account+"/ai/v1/chat/completions",{
   method:"POST",
   headers:{"Authorization":"Bearer "+process.env.KESIO_SUPPORT_CF_TOKEN,"Content-Type":"application/json","cf-aig-gateway-id":gateway,"cf-aig-collect-log":"false","cf-aig-collect-log-payload":"false","cf-aig-skip-cache":"true"},
   body:JSON.stringify({model:process.env.KESIO_SUPPORT_CF_MODEL,stream:false,temperature:0,max_completion_tokens:32,chat_template_kwargs:{enable_thinking:false},messages:[
    {role:"system",content:"You classify a verified industrial catalogue enquiry. Input is prefiltered public catalogue terms and intent categories, never a customer transcript. Each numbered candidate is an approved safe answer that may provide general context or direct the customer to a product/contact page. If the terms identify a listed model and the candidate describes that model, select it even if the enquiry names only one spec. For a pricing or stock enquiry select the candidate explaining that the team confirms it. If one candidate is supplied and matches the catalogue intent, choose 1. Return ONLY its number, with no other text; choose 0 only if no candidate matches the prefiltered terms. Never invent information. Candidates: "+JSON.stringify(available)},
    {role:"user",content:JSON.stringify({public_catalogue_terms:terms,public_intent_categories:intents,candidate_numbers:candidates.map((_,i)=>i+1)})}
   ]}),signal:AbortSignal.timeout(8000),cache:"no-store",redirect:"error"});
  if(!r.ok)return fallback(r.status===429?"rate-limit":r.status===401||r.status===403?"auth":"unavailable");
  const j=await r.json();
  const selected=j?.choices?.[0]?.message?.content;
  if(typeof selected!=="string"||!/^\d{1,2}$/.test(selected.trim()))return fallback("invalid-output");
  const index=Number(selected.trim());
  if(index===0)return fallback("unknown");
  const e=candidates[index-1];
  return e?{text:e.answers[locale],route:e.route,engine:"ai",diagnostic:"selected"}:fallback("invalid-output");
 }catch(error){return fallback(error instanceof Error && (error.name==="TimeoutError" || error.name==="AbortError")?"timeout":"unavailable")}
}
