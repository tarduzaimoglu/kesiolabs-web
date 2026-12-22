import "server-only";
import {headers} from "next/headers";
import {isLocale,localePath,type Locale} from "./locale";
import {translate} from "./dictionary";
import type {Metadata} from "next";
export async function getLocale():Promise<Locale>{const locale=(await headers()).get("x-kesio-locale");return isLocale(locale)?locale:"tr";}
export async function getT(){const locale=await getLocale();return (value:string|null|undefined)=>typeof value==="string"?translate(locale,value):"";}
export async function translatedMetadata(metadata:Metadata,path:string):Promise<Metadata>{
 const locale=await getLocale();const t=(value:string|undefined|null):string|undefined=>value?translate(locale,value):undefined;
 const title=typeof metadata.title==="string"?t(metadata.title):metadata.title&&typeof metadata.title==="object"&&"absolute" in metadata.title?{...metadata.title,absolute:t(metadata.title.absolute)||metadata.title.absolute}:metadata.title&&typeof metadata.title==="object"&&"default" in metadata.title?{...metadata.title,default:t(metadata.title.default)||metadata.title.default}:metadata.title;
 return {...metadata,title,description:t(metadata.description),alternates:{...metadata.alternates,canonical:localePath(path,locale),languages:{tr:localePath(path,"tr"),en:localePath(path,"en"),de:localePath(path,"de"),"x-default":localePath(path,"tr")}},openGraph:metadata.openGraph?{...metadata.openGraph,title:typeof metadata.openGraph.title==="string"?t(metadata.openGraph.title):metadata.openGraph.title,description:t(metadata.openGraph.description),url:localePath(path,locale),locale:locale==="tr"?"tr_TR":locale==="en"?"en_US":"de_DE"}:undefined};
}
