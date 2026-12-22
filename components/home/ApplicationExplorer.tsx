"use client";
import { useT } from "@/lib/i18n/client";
import Image from "next/image";
import Link from "@/lib/i18n/client";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";
type Application = { title: string; description: string; href: string; image: string; label: string };
export default function ApplicationExplorer({ applications }: { applications: readonly Application[] }) {
  const t = useT();

  const [selected, setSelected] = useState(0);
  const app = applications[selected];
  return <div className="mt-10 grid gap-6 lg:grid-cols-[.78fr_1.22fr] lg:gap-12 lg:items-center">
    <div className="flex flex-col" role="group" aria-label={t("Uygulama alanı seçin")}>
      {applications.map((item,i) => <button type="button" key={item.title} aria-pressed={i === selected} aria-controls="application-feature" onClick={()=>setSelected(i)} className={"group editorial-action grid min-h-16 grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-black/15 py-4 text-left sm:min-h-20 sm:py-6 "+(i===selected?"text-[#DA291C] border-l-2 border-l-[#DA291C] pl-3":"text-[#151A20] hover:bg-white/70 pl-3 border-l-2 border-l-transparent")}><span className="text-xs font-semibold">0{i+1}</span><span className="text-base font-semibold leading-tight sm:text-xl">{item.title}</span><ChevronRight className="h-5 w-5"/></button>)}
    </div>
    <div id="application-feature" aria-live="polite" className="min-w-0 bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E1E4E7]"><Image key={app.image} src={app.image} alt={app.title+t(" — temsili uygulama görseli")} fill sizes="(min-width:1024px) 52vw, 90vw" className="application-frame object-cover object-center"/></div>
      <div className="p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#DA291C]">{app.label}</p><h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{app.title}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-[#5B626A] sm:text-base">{app.description}</p><Link href={app.href} className="editorial-action mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#DA291C]">{t("İnceleyin")}<ArrowRight className="h-4 w-4"/></Link></div>
    </div>
    <noscript><ul>{applications.map(item=><li key={item.title}><Link href={item.href}>{item.title}</Link></li>)}</ul></noscript>
  </div>
}
