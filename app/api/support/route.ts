import {NextResponse} from "next/server";
import {isLocale} from "@/lib/i18n/locale";
import {cloudflareTrialEnabled,previewOriginAllowed,providerAnswer} from "@/lib/support/provider";
import {answerSupport,type SupportAnswer} from "@/lib/support/knowledge";

export const runtime="nodejs";
export const dynamic="force-dynamic";
function reply(body:unknown,status=200){return NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}})}
function answerReply(answer:SupportAnswer){return NextResponse.json(answer,{headers:{"Cache-Control":"no-store","X-Kesio-Support-Engine":answer.engine??"local","X-Kesio-Support-Result":answer.diagnostic??"unavailable"}})}
export async function POST(req:Request){
 // Only the explicitly authorized protected preview trial can call the free provider.
 if(!cloudflareTrialEnabled())return reply({error:"disabled"},403);
 if(!previewOriginAllowed(req))return reply({error:"forbidden"},403);
 if(!req.headers.get("content-type")?.startsWith("application/json"))return reply({error:"invalid"},415);
 let payload:unknown;
 try{
  const reader=req.body?.getReader();if(!reader)return reply({error:"invalid"},400);
  const chunks:Uint8Array[]=[];let length=0;
  while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>4096){await reader.cancel();return reply({error:"size"},413)}chunks.push(value)}
  payload=JSON.parse(Buffer.concat(chunks).toString("utf8"));
 }catch{return reply({error:"invalid"},400)}
 if(!payload||typeof payload!=="object")return reply({error:"invalid"},400);
 const {locale,question,session}=payload as Record<string,unknown>;
 if(!isLocale(locale)||typeof question!=="string"||!question.trim()||question.length>500||typeof session!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(session))return reply({error:"invalid"},400);
 // Avoid sending obvious personal identifiers to a model; no logging of the message.
 if(/[^\s@]+@[^\s@]+\.[^\s@]+|(?:\d[\s.()+-]*){8,}/.test(question))return answerReply({...answerSupport("",locale),engine:"local",diagnostic:"privacy"});
 try{
  return answerReply(await providerAnswer(question,locale));
 }catch{return answerReply({...answerSupport(question,locale),engine:"local",diagnostic:"unavailable"})}
}
