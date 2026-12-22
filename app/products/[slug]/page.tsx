import { translateObject } from "@/lib/i18n/dictionary";
import { getLocale, getT, translatedMetadata } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Link from "@/lib/i18n/client";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ImageIcon } from "lucide-react";
import { getProductDisplayImage } from "@/lib/product-display";
import { getCatalogCategories, getCatalogProductBySlug, getCatalogProducts, type TechnicalSpecification } from "@/lib/strapi";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const raw = await getCatalogProductBySlug(slug);const locale=await getLocale();const product=translateObject(locale,raw);
  if (!product) return { title: "Ürün bulunamadı" };
  return translatedMetadata({ title: product.title, description: product.shortDescription || product.title, openGraph: { title: product.title, description: product.shortDescription || product.title, images: product.primaryImg ? [product.primaryImg] : [] } },`/products/${slug}`);
}

async function SpecificationTable({ specifications }: { specifications: TechnicalSpecification[] }) {
  const t = await getT();

  const groups = specifications.reduce<Record<string, TechnicalSpecification[]>>((result, spec) => { const key = spec.group || t("Teknik Özellikler"); (result[key] ??= []).push(spec); return result; }, {});
  return <div className="divide-y divide-black/10 border border-black/10">{Object.entries(groups).map(([group, items]) => <section key={group}><h3 className="border-l-2 border-[#DA291C] bg-[#151A20] px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white">{group}</h3><dl>{items.map((spec) => <div key={`${group}-${spec.label}`} className="grid gap-1 border-t border-black/[0.07] px-5 py-4 first:border-t-0 sm:grid-cols-[minmax(160px,0.8fr)_1.2fr] sm:gap-6"><dt className="text-sm font-semibold text-black/55">{spec.label}</dt><dd className="text-sm font-semibold">{spec.value}{spec.unit ? ` ${spec.unit}` : ""}</dd></div>)}</dl></section>)}</div>;
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getT();

  const { slug } = await params;
  const [rawProduct, rawCategories, rawAllProducts] = await Promise.all([getCatalogProductBySlug(slug), getCatalogCategories(), getCatalogProducts()]);
  const locale=await getLocale();const product=translateObject(locale,rawProduct),categories=translateObject(locale,rawCategories),allProducts=translateObject(locale,rawAllProducts);
  if (!product) notFound();
  const sharedPhoto = !!product.primaryImg && /^LM2000/i.test(product.model || product.title);
  const category = categories.find((item) => item.key === product.category);
  const related = allProducts.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 3);
  const standardEquipment = product.equipment.filter((item) => item.type === "STANDARD");
  const optionalEquipment = product.equipment.filter((item) => item.type === "OPTIONAL");

  return <main className="min-h-screen bg-white text-black">
    <div className="border-b border-black/10 bg-black/[0.018]"><nav aria-label={t("Sayfa yolu")} className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-6 py-4 text-xs font-semibold text-black/50"><Link href="/products" className="hover:text-[#DA291C]">{t("Ürünler")}</Link><span>/</span>{category && <><Link href={`/products?category=${category.key}`} className="hover:text-[#DA291C]">{category.label}</Link><span>/</span></>}<span className="text-black">{product.model || product.title}</span></nav></div>
    <section className="border-b border-black/10">
    <div className="mx-auto grid max-w-7xl items-start gap-6 px-5 pb-9 pt-7 md:pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:pb-12 lg:pt-10">
      <div className="relative aspect-[4/3] border border-black/10 bg-white">{product.primaryImg ? <Image src={getProductDisplayImage(product.primaryImg)!} alt={product.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain p-[3%]" priority /> : <div className="flex h-full flex-col items-center justify-center gap-4 text-black/40"><ImageIcon className="h-14 w-14 stroke-1" /><span className="text-sm font-bold uppercase tracking-[0.16em]">{t("Ürün Görseli Yakında")}</span></div>}</div>
      <article className="self-center min-w-0"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">{category?.label ?? t("Endüstriyel ürün")}</p>{product.manufacturer && <p className="mt-5 text-sm font-bold uppercase tracking-[0.14em] text-black/45">{product.manufacturer}</p>}<h1 className="mt-3 break-words text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{product.model || product.title}</h1>{product.model && product.title !== product.model && <p className="mt-3 text-xl font-semibold text-black/60">{product.title}</p>}{product.availabilityStatus === "coming-soon" && <p className="mt-5 inline-flex bg-[#DA291C] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">{t("Yakında")}</p>}<p className="mt-5 text-base font-bold text-black/75">{product.productType}</p><p className="mt-6 text-lg leading-8 text-black/60">{product.shortDescription}</p>
        {sharedPhoto && <p className="mt-4 text-xs leading-5 text-black/60">{t("Temsili görsel; model bazında detaylar farklılık gösterebilir.")}</p>}
        {product.technicalSpecifications.length > 0 && <dl className="mt-5 grid grid-cols-2 gap-px border border-black/10 bg-black/10">{product.technicalSpecifications.slice(0, 4).map((spec) => <div key={`${spec.group}-${spec.label}`} className="bg-white p-4"><dt className="text-xs font-semibold text-black/45">{spec.label}</dt><dd className="mt-1 text-sm font-bold">{spec.value}{spec.unit ? ` ${spec.unit}` : ""}</dd></div>)}</dl>}
        <div className="mt-6 flex flex-wrap items-center gap-3"><Link href={"/contact?product=" + encodeURIComponent(product.title)} className="inline-flex items-center gap-2 bg-[#DA291C] px-6 py-3.5 text-sm font-bold text-white hover:bg-black">{t("Ürün İçin Bilgi Alın")}<ArrowRight className="h-4 w-4" /></Link><Link href={category ? "/products?category=" + encodeURIComponent(category.key) : "/products"} className="inline-flex border border-black/20 px-6 py-3.5 text-sm font-bold hover:border-black hover:bg-black hover:text-white">{t("Ürün grubuna dön")}</Link></div>
      </article>
    </div>
    </section>
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-9 sm:px-8 md:py-12">
      <nav aria-label={t("Ürün ayrıntıları")} className="flex flex-wrap gap-2 border-b border-[#E1E4E7] pb-4">
        {product.description && <a href="#aciklama" className="inline-flex min-h-11 items-center border border-[#E1E4E7] px-3 text-xs font-semibold hover:border-[#DA291C]">{t("Açıklama")}</a>}
        {product.features.length > 0 && <a href="#ozellikler" className="inline-flex min-h-11 items-center border border-[#E1E4E7] px-3 text-xs font-semibold hover:border-[#DA291C]">{t("Özellikler")}</a>}
        {product.technicalSpecifications.length > 0 && <a href="#teknik-ozellikler" className="inline-flex min-h-11 items-center border border-[#E1E4E7] px-3 text-xs font-semibold hover:border-[#DA291C]">{t("Teknik özellikler")}</a>}
        {(standardEquipment.length > 0 || optionalEquipment.length > 0) && <a href="#donanim" className="inline-flex min-h-11 items-center border border-[#E1E4E7] px-3 text-xs font-semibold hover:border-[#DA291C]">{t("Donanım")}</a>}
      </nav>
      {product.description && <section id="aciklama" className="scroll-mt-32"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">{t("Ürün hakkında")}</p><h2 className="mt-3 text-3xl font-bold tracking-tight">{t("Detaylı Açıklama")}</h2><div className="mt-6 whitespace-pre-wrap text-base leading-8 text-black/65">{product.description}</div></section>}
      {product.features.length > 0 && <section id="ozellikler" className="scroll-mt-32"><h2 className="text-3xl font-bold tracking-tight">{t("Öne Çıkan Özellikler")}</h2><ul className="mt-6 grid gap-3 md:grid-cols-2">{product.features.map((item) => <li key={item.text} className="flex gap-3 border border-black/10 p-4 text-sm leading-6"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DA291C]" />{item.text}</li>)}</ul></section>}
      {product.applications.length > 0 && <section><h2 className="text-3xl font-bold tracking-tight">{t("Uygulama Alanları")}</h2><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{product.applications.map((item) => <div key={item.text} className="border-l-2 border-[#DA291C] bg-white px-5 py-4 text-sm font-semibold leading-6">{item.text}</div>)}</div></section>}
      {product.technicalSpecifications.length > 0 && <section id="teknik-ozellikler" className="scroll-mt-32"><h2 className="mb-6 text-3xl font-bold tracking-tight">{t("Teknik Özellikler")}</h2><SpecificationTable specifications={product.technicalSpecifications} /></section>}
      {(standardEquipment.length > 0 || optionalEquipment.length > 0) && <details id="donanim" className="scroll-mt-32 border border-[#E1E4E7] p-4 sm:p-6"><summary className="min-h-11 cursor-pointer text-xl font-semibold">{t("Donanım ve aksesuarlar")}</summary><div className="mt-6 grid gap-8 md:grid-cols-2">{standardEquipment.length > 0 && <div><h3 className="border-b-2 border-black pb-3 text-sm font-bold uppercase tracking-[0.14em]">{t("Standart Donanım")}</h3><ul className="mt-4 space-y-3">{standardEquipment.map((item) => <li key={item.name} className="text-sm leading-6"><strong>{item.name}</strong>{item.description && <span className="block text-black/55">{item.description}</span>}</li>)}</ul></div>}{optionalEquipment.length > 0 && <div><h3 className="border-b-2 border-[#DA291C] pb-3 text-sm font-bold uppercase tracking-[0.14em]">Opsiyonel Aksesuarlar</h3><ul className="mt-4 space-y-3">{optionalEquipment.map((item) => <li key={item.name} className="text-sm leading-6"><strong>{item.name}</strong>{item.description && <span className="block text-black/55">{item.description}</span>}</li>)}</ul></div>}</div></details>}
      {product.variants.length > 0 && <details className="border border-[#E1E4E7] p-4 sm:p-6"><summary className="min-h-11 cursor-pointer text-xl font-semibold">{t("Konfigürasyonlar")}</summary><div className="mt-6 space-y-6">{product.variants.map((variant) => <article key={variant.name} className="border border-black/10 p-6"><h3 className="text-xl font-bold">{variant.name}</h3>{variant.description && <p className="mt-2 text-sm leading-6 text-black/60">{variant.description}</p>}{variant.specifications.length > 0 && <div className="mt-5"><SpecificationTable specifications={variant.specifications} /></div>}{variant.equipment.length > 0 && <ul className="mt-5 grid gap-2 sm:grid-cols-2">{variant.equipment.map((item) => <li key={`${item.type}-${item.name}`} className="text-sm"><span className="mr-2 text-xs font-bold text-[#DA291C]">{item.type === "STANDARD" ? t("STANDART") : t("OPSİYONEL")}</span>{item.name}</li>)}</ul>}</article>)}</div></details>}
      <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E1E4E7] pt-5 sm:flex-row sm:items-center"><p className="text-sm font-semibold">{t("Bu ürün hakkında teknik bilgi almak ister misiniz?")}</p><Link href={"/contact?product=" + encodeURIComponent(product.title)} className="inline-flex min-h-11 items-center gap-2 bg-[#DA291C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#B62418]">{t("Ürün için bilgi alın")}<ArrowRight className="h-4 w-4" /></Link></div>
    </div>
    {related.length > 0 && <section className="border-t border-black/10 bg-white"><div className="mx-auto max-w-7xl px-6 py-16"><h2 className="text-3xl font-bold tracking-tight">{t("İlgili Ürünler")}</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{related.map((item) => <Link key={item.id} href={`/products/${item.slug}`} className="group flex items-center justify-between border border-black/10 bg-white p-5 font-bold hover:border-[#DA291C] hover:text-[#DA291C]"><span><span className="block text-xs font-semibold text-black/45">{item.productType}</span><span className="mt-1 block">{item.model || item.title}</span></span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>)}</div></div></section>}
  </main>;
}
