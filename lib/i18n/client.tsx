"use client";
import { createContext,useContext } from "react";
import NextLink from "next/link";
import {localePath,stripLocale,LOCALE_COOKIE,type Locale} from "./locale";
import {translate} from "./dictionary";
const LocaleContext=createContext<Locale>("tr");
export function LocaleProvider({locale,children}:{locale:Locale,children:React.ReactNode}){return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>}
export function useLocale(){return useContext(LocaleContext);}
export function useT(){const locale=useLocale();return (value:string|null|undefined)=>typeof value==="string"?translate(locale,value):""}
export function Text({children}:{children:string|number|null|undefined}){const t=useT();return <>{typeof children==="string"?t(children):children}</>}
export default function Link(props:React.ComponentProps<typeof NextLink>){const locale=useLocale();return <NextLink {...props} href={typeof props.href==="string"?localePath(props.href,locale):props.href}/>}
export function LanguageSelector(){const locale=useLocale();const t=useT();return <select aria-label={t("Dil seçin")} value={locale} onChange={event=>{const chosen=event.currentTarget.value as Locale;document.cookie=LOCALE_COOKIE+"="+chosen+"; Path=/; Max-Age=31536000; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");location.assign(localePath(stripLocale(location.pathname)+location.search+location.hash,chosen));}} className="language-selector min-h-11 min-w-12 rounded border border-current/25 bg-transparent px-2 text-xs font-bold"><option value="tr" lang="tr">TR</option><option value="en" lang="en">EN</option><option value="de" lang="de">DE</option></select>}
