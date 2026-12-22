import {translatedMetadata} from "@/lib/i18n/server";
import { getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Link from "@/lib/i18n/client";

export async function generateMetadata(){return translatedMetadata({ title: "Online Mağaza", alternates: { canonical: "/shop" } },"/shop");}

export default async function ShopPage() {
  const t = await getT();

  return <main className="min-h-[calc(100vh-80px)] bg-white"><section className="bg-[#F3F4F5] px-5 py-9 sm:px-8 md:py-12"><div className="mx-auto max-w-7xl"><h1 className="text-3xl font-semibold text-[#151A20] md:text-5xl">{t("Online mağaza")}</h1><p className="mt-3 text-sm leading-7 text-[#5B626A]">{t("Online mağazamız henüz açılmadı. Ürün kataloğumuzu inceleyebilir veya ihtiyacınız için bize ulaşabilirsiniz.")}</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/products" className="inline-flex min-h-12 items-center bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white">{t("Ürün kataloğu")}</Link><Link href="/contact" className="inline-flex min-h-12 items-center border border-[#D9DDE0] bg-white px-5 py-3 text-sm font-semibold">{t("İletişim")}</Link></div></div></section></main>;
}
