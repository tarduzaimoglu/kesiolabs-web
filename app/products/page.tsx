import {translatedMetadata} from "@/lib/i18n/server";
import { translateObject } from "@/lib/i18n/dictionary";
import { getLocale, getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsClient from "./ProductsClient";
import { getCatalogCategories, getCatalogProducts } from "@/lib/strapi";

export async function generateMetadata(){return translatedMetadata({ title: "Ürünler", description: "Kesiolabs endüstriyel ürün ve teknik ekipman kataloğu.", alternates: { canonical: "/products" } },"/products");}

export default async function ProductsPage() {
  const t = await getT();

  const [rawProducts, rawCategories] = await Promise.all([getCatalogProducts(), getCatalogCategories()]);
  const locale=await getLocale();const products=translateObject(locale,rawProducts),categories=translateObject(locale,rawCategories);
  return <main className="min-h-screen bg-white"><section className="border-b border-black/10 bg-[#F3F4F5] px-5 py-9 text-[#151A20] sm:px-8 md:py-12"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[0.24em] text-[#DA291C]">{t("Kesiolabs ürün kataloğu")}</p><h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">{t("Endüstriyel ihtiyaçlarınız için doğru teknolojiyi bulun.")}</h1><p className="mt-3 max-w-2xl text-sm leading-7 text-[#5B626A]">{t("Teknik ekipmanları kategori, model ve uygulama alanına göre inceleyin.")}</p></div></section><section className="mx-auto max-w-7xl px-5 py-7 sm:px-8 md:py-10"><Suspense fallback={<div className="py-16 text-center text-sm text-black/50">{t("Ürünler hazırlanıyor…")}</div>}><ProductsClient products={products} categories={categories} /></Suspense></section></main>;
}
