"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Filter, ImageIcon, Search, X } from "lucide-react";
import type { CatalogCategory, CatalogProduct } from "@/lib/strapi";

function filterHref(category: string, query: string) {
  const params = new URLSearchParams();
  if (category !== "all") params.set("category", category);
  if (query) params.set("q", query);
  const search = params.toString();
  return `/products${search ? `?${search}` : ""}`;
}

export default function ProductsClient({ products, categories }: { products: CatalogProduct[]; categories: CatalogCategory[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category") ?? "all";
  const category = categories.some((item) => item.key === requestedCategory) ? requestedCategory : "all";
  const query = searchParams.get("q") ?? "";
  const selectedCategory = categories.find(item => item.key === category);
  const [mobileOpen, setMobileOpen] = useState(false);
  const categoryNames = useMemo(() => new Map(categories.map((item) => [item.key, item.label])), [categories]);
  const filtered = useMemo(() => products.filter((product) => {
    const categoryMatch = category === "all" || product.category === category;
    const haystack = `${product.title} ${product.model} ${product.manufacturer} ${product.productType} ${categoryNames.get(product.category) ?? ""} ${product.shortDescription}`.toLocaleLowerCase("tr");
    return categoryMatch && haystack.includes(query.toLocaleLowerCase("tr").trim());
  }), [products, category, categoryNames, query]);

  const categoriesList = (mobile = false) => (
    <nav aria-label="Ürün kategorileri" className="space-y-1">
      {[{ key: "all", label: "Tümü" }, ...categories].map((item) => (
        <Link key={item.key} href={filterHref(item.key, query)} onClick={() => mobile && setMobileOpen(false)} className={`flex items-center justify-between border-l-2 px-4 py-3 text-sm font-semibold transition-colors ${category === item.key ? "border-[#DA291C] bg-[#DA291C]/[0.07] text-[#DA291C]" : "border-transparent text-black/65 hover:border-black/20 hover:bg-black/[0.035] hover:text-black"}`}>
          <span>{item.label}</span>{category === item.key && <span className="h-1.5 w-1.5 rounded-full bg-[#DA291C]" />}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      <aside className="hidden lg:block"><div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto border border-black/10 bg-white p-3"><p className="px-4 pb-3 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-black/45">Kategoriler</p>{categoriesList()}</div></aside>
      <div className="min-w-0">
        {selectedCategory && <div className="mb-6"><h2 className="text-2xl font-semibold tracking-tight">{selectedCategory.label}</h2>{selectedCategory.description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5B626A]">{selectedCategory.description}</p>}</div>}
        <div className="flex flex-col gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-center">
          <button type="button" onClick={() => setMobileOpen(true)} className="inline-flex h-12 items-center justify-center gap-2 border border-black/15 bg-white px-4 text-sm font-bold lg:hidden"><Filter className="h-4 w-4" /> Kategoriler</button>
          <label className="flex h-12 min-h-12 flex-none items-center gap-3 border border-black/15 bg-white px-4 focus-within:border-[#DA291C] sm:flex-1"><Search className="h-4 w-4 text-black/45" /><span className="sr-only">Ürün ara</span><input defaultValue={query} onChange={(event) => { const params = new URLSearchParams(searchParams.toString()); const value = event.target.value.trimStart(); if (value) params.set("q", value); else params.delete("q"); router.replace(`${pathname}?${params.toString()}`, { scroll: false }); }} placeholder="Ürün, model veya üretici ara" className="min-h-11 w-full bg-transparent text-sm outline-none placeholder:text-black/40" /></label>
          <p className="whitespace-nowrap text-sm font-semibold text-black/50">{filtered.length} ürün</p>
        </div>
        {filtered.length ? <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((product) => (
          <article key={product.id} className="group grid min-w-0 grid-cols-[minmax(94px,35%)_minmax(0,1fr)] items-start overflow-hidden border border-[#E1E4E7] bg-white transition-colors hover:border-[#DA291C] sm:flex sm:flex-col sm:items-stretch">
            <div className="relative aspect-square w-full min-w-0 self-start overflow-hidden bg-white sm:border-b sm:border-[#E1E4E7]">{product.availabilityStatus === "coming-soon" && <span className="absolute left-4 top-4 z-10 hidden bg-[#DA291C] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white sm:inline-flex">Yakında</span>}{product.primaryImg ? <Image src={product.primaryImg} alt={product.title} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 45vw, 35vw" className="object-contain p-[10%] bg-white object-center transition-transform duration-500" /> : <div className="flex h-full flex-col items-center justify-center gap-2 p-2 text-center text-black/45"><ImageIcon className="h-7 w-7 stroke-[1.25] sm:h-9 sm:w-9" /><span className="text-[10px] font-semibold sm:text-xs">Ürün görseli yakında</span></div>}</div>
            <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">{product.availabilityStatus === "coming-soon" && <span className="mb-1 self-start bg-[#DA291C] px-2 py-1 text-[10px] font-bold uppercase text-white sm:hidden">Yakında</span>}<p className="break-words text-[10px] font-semibold uppercase tracking-[0.08em] text-[#DA291C] sm:text-xs sm:font-bold sm:tracking-[0.14em]">{categoryNames.get(product.category) ?? "Endüstriyel ürün"}</p>{product.manufacturer && <p className="mt-1 break-words text-[11px] font-semibold uppercase tracking-[0.08em] text-black/60 sm:mt-4 sm:text-xs sm:tracking-[0.13em]">{product.manufacturer}</p>}<h2 className="mt-1 break-words text-base font-semibold leading-snug tracking-tight sm:mt-2 sm:text-xl">{product.model || product.title}</h2>{product.model && product.title !== product.model && <p className="mt-1 break-words text-xs font-semibold leading-5 text-black/65 sm:text-sm">{product.title}</p>}<p className="mt-1 break-words text-xs font-medium leading-5 text-black/70 sm:mt-3 sm:text-sm">{product.productType}</p><p className="mt-3 hidden flex-1 text-sm leading-6 text-black/55 sm:block">{product.shortDescription}</p>
              {product.technicalSpecifications.length > 0 && <dl className="mt-2 space-y-1 border-t border-black/10 pt-2 sm:mt-5 sm:space-y-2 sm:pt-4">{product.technicalSpecifications.slice(0, 2).map((spec, index) => <div key={`${spec.group}-${spec.label}`} className={"gap-1 text-[11px] leading-4 sm:flex sm:justify-between sm:gap-3 sm:text-xs " + (index === 0 ? "flex flex-wrap" : "hidden")}><dt className="break-words text-black/60">{spec.label}</dt><dd className="min-w-0 break-words font-semibold sm:text-right">{spec.value}{spec.unit ? ` ${spec.unit}` : ""}</dd></div>)}</dl>}
              <Link href={`/products/${product.slug}`} className="mt-2 inline-flex min-h-11 items-center justify-between gap-2 border-t border-black/10 pt-1 text-xs font-bold hover:text-[#DA291C] sm:mt-6 sm:pt-4 sm:text-sm">Detayları İncele <ArrowUpRight className="h-4 w-4 shrink-0" /></Link></div>
          </article>
        ))}</div> : <div className="mt-8 border border-dashed border-[#B7B7B7] bg-black/[0.02] px-6 py-16 text-center"><h2 className="text-xl font-bold">Eşleşen ürün bulunamadı</h2><p className="mt-2 text-sm text-black/55">Arama ifadenizi veya kategori seçiminizi değiştirin.</p><Link href="/products" className="mt-6 inline-flex bg-black px-5 py-3 text-sm font-bold text-white hover:bg-[#DA291C]">Filtreleri temizle</Link></div>}
      </div>
      {mobileOpen && <div className="fixed inset-0 z-[120] lg:hidden"><button type="button" aria-label="Kategori filtresini kapat" className="absolute inset-0 bg-black/55" onClick={() => setMobileOpen(false)} /><aside role="dialog" aria-modal="true" aria-label="Ürün kategorileri" className="absolute inset-y-0 left-0 w-[min(88vw,360px)] overflow-y-auto bg-white p-5 shadow-2xl"><div className="mb-5 flex items-center justify-between border-b border-black/10 pb-4"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">Ürün kataloğu</p><h2 className="mt-1 text-xl font-bold">Kategoriler</h2></div><button type="button" onClick={() => setMobileOpen(false)} className="inline-flex h-10 w-10 items-center justify-center border border-black/15" aria-label="Kapat"><X className="h-5 w-5" /></button></div>{categoriesList(true)}</aside></div>}
    </div>
  );
}
