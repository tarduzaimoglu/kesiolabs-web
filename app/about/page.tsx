import {translatedMetadata} from "@/lib/i18n/server";
import { translateObject } from "@/lib/i18n/dictionary";
import { getLocale, getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/lib/i18n/client";
import { ArrowRight, ArrowUpRight, Check, DraftingCompass, Factory, Layers3 } from "lucide-react";
import { getAboutPage } from "@/lib/strapi";

export async function generateMetadata(){return translatedMetadata({
  title: "Hakkımızda",
  description: "Kesiolabs; endüstriyel teknik ürünleri, dijital üretim kabiliyetlerini ve ürün geliştirme yaklaşımını aynı çözüm yapısında buluşturur.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Kesiolabs Hakkında | Endüstriyel Teknoloji ve Üretim",
    description: "Endüstriyel teknoloji, teknik ürün çözümleri, dijital üretim ve ürün geliştirme yaklaşımımızı keşfedin.",
    url: "/about",
    type: "website",
  },
},"/about");}

const fallbackActivities = [
  {
    order: 1,
    title: "Endüstriyel Ürünler ve Teknik Çözümler",
    description: "Endüstriyel ve laboratuvar uygulamalarına yönelik teknik ürün ve ekipman ihtiyaçlarını, kullanım amacı ve teknik gereksinimler doğrultusunda değerlendiriyoruz.",
  },
  {
    order: 2,
    title: "Dijital Üretim ve Prototipleme",
    description: "3D baskı, prototip üretimi ve tekrarlanabilir üretim süreçlerinde malzeme, geometri ve üretilebilirlik gereksinimlerini birlikte ele alıyoruz.",
  },
  {
    order: 3,
    title: "Ürün Geliştirme ve Özel Üretim",
    description: "Proje özelindeki ihtiyacı tasarım geliştirme, numune, üretim hazırlığı ve uygulamaya uygun çözüm adımlarıyla ilerletiyoruz.",
  },
] as const;

const fallbackConsiderations = ["Kullanım amacı", "Teknik gereksinimler", "Üretilebilirlik", "Malzeme ve süreç seçimi", "Tekrarlanabilirlik", "Kalite ve proje kısıtları"];

const fallbackPrinciples = [
  { order: 1, title: "Teknik Netlik", description: "İhtiyacı, kısıtları ve beklenen sonucu üretim veya ürün seçimi başlamadan önce açık biçimde tanımlarız." },
  { order: 2, title: "Üretilebilirlik", description: "Tasarım ve teknik kararları yalnızca görünüşe göre değil, uygulanabilir ve sürdürülebilir üretime göre değerlendiririz." },
  { order: 3, title: "Tutarlılık", description: "Numuneden tekrarlı üretime kadar süreçlerin ölçülebilir ve yeniden uygulanabilir olmasına önem veririz." },
  { order: 4, title: "Şeffaf İletişim", description: "Teknik seçenekleri, sınırlamaları ve proje adımlarını anlaşılır biçimde paylaşırız." },
] as const;

const fallbackPositioning = [
  "Her ürün ve proje aynı yöntemle çözülemez. Bu nedenle önce kullanım amacını, teknik gereksinimleri ve uygulama koşullarını değerlendiriyoruz.",
  "İhtiyaca göre teknik ürün tedariği, endüstriyel veya laboratuvar ekipmanı, dijital üretim, prototipleme ya da özel ürün geliştirme seçeneklerinden uygun olanı belirliyoruz.",
  "Amacımız belirli bir yöntemi öne çıkarmak değil; ürün, teknoloji ve üretim kararlarını aynı teknik çerçevede buluşturmaktır.",
];

const fallbackProduction = [
  "FDM üretim ve prototipleme kabiliyetimiz; tasarım doğrulama, numune üretimi, üretime hazırlık ve uygun projelerde tekrarlanabilir üretim için kullanılır.",
  "Geometri, malzeme ve proses kararlarını üretilebilirlik bakışıyla değerlendirerek dijital modelden fiziksel ürüne kontrollü bir geçiş hedefleriz.",
];

function text(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function paragraphs(value: unknown, fallback: readonly string[]) {
  if (typeof value !== "string" || !value.trim()) return fallback;
  const items = value.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);
  return items.length ? items : fallback;
}

function heroHeading(value: string) {
  const accent = "aynı çözüm yaklaşımında";
  const index = value.toLocaleLowerCase("tr-TR").indexOf(accent);
  if (index < 0) return value;
  return <>{value.slice(0, index)}<span className="text-[#DA291C]">{value.slice(index, index + accent.length)}</span>{value.slice(index + accent.length)}</>;
}

export default async function AboutPage() {
  const t = await getT();

  const { data:rawData } = await getAboutPage().catch(() => ({ data: null }));
  const locale=await getLocale();const data=translateObject(locale,rawData);
  const activityIcons = [Factory, Layers3, DraftingCompass];
  const activities = data?.activityAreas?.length ? [...data.activityAreas].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : translateObject(locale,fallbackActivities);
  const considerations = data?.approachPoints?.length ? [...data.approachPoints].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map((item) => item.title).filter(Boolean) : translateObject(locale,fallbackConsiderations);
  const principles = data?.principles?.length ? [...data.principles].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : translateObject(locale,fallbackPrinciples);

  return <main className="overflow-hidden bg-white text-[#151A20]">
    <section className="border-b border-[#E1E4E7] bg-[#F3F4F5] px-5 py-10 sm:px-8 md:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.heroEyebrow, "KesioLabs")}</p>
          <h1 className="mt-5 max-w-3xl break-words text-[clamp(2rem,4.1vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.04em]">{heroHeading(text(data?.heroTitle, t("Teknoloji, tasarım ve üretimi aynı çözüm yaklaşımında buluşturuyoruz.")))}</h1>
          <p className="mt-5 max-w-[64ch] text-[15px] leading-7 text-[#5B626A] sm:text-base sm:leading-8">{text(data?.heroDescription, t("Kesiolabs; endüstriyel ve laboratuvar uygulamalarına yönelik teknik ürünleri, dijital üretim kabiliyetlerini ve ürün geliştirme yaklaşımını aynı yapı altında bir araya getirir."))}</p>
        </div>
        <figure className="relative min-w-0 overflow-hidden bg-white">
          <div className="relative aspect-[3/2] w-full overflow-hidden">
            <Image src="/editorial/product-development-workspace.webp" alt={t("Dizüstü bilgisayar ve fiziksel model örnekleriyle temsili ürün geliştirme ve prototipleme çalışması")} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-center" />
          </div>
        </figure>
      </div>
    </section>

    <section className="editorial-entry mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:px-8 md:py-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-14" aria-labelledby="positioning-title">
      <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.positioningEyebrow, t("Kesiolabs ne yapar?"))}</p><h2 id="positioning-title" className="mt-3 max-w-lg text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{text(data?.positioningTitle, t("Tek bir üretim yöntemine değil, doğru çözüme odaklanıyoruz."))}</h2></div>
      <div className="max-w-[65ch] space-y-4 text-[15px] leading-7 text-[#5B626A] sm:text-base sm:leading-8">{paragraphs(data?.positioningDescription, fallbackPositioning).map(item => <p key={item}>{t(item)}</p>)}</div>
    </section>

    <section className="border-y border-[#E1E4E7] bg-[#F3F4F5] px-5 py-10 sm:px-8 md:py-16" aria-labelledby="activities-title"><div className="editorial-entry mx-auto max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.activitiesEyebrow, t("Çözüm kapsamı"))}</p><h2 id="activities-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{text(data?.activitiesTitle, t("Faaliyet Alanlarımız"))}</h2><div className="mt-6 divide-y divide-[#D9DDE0] border-y border-[#D9DDE0]">{activities.map((item, index) => { const Icon = activityIcons[index % activityIcons.length]; return <article key={item.title + index} className="grid min-w-0 grid-cols-[36px_minmax(0,1fr)] gap-x-3 gap-y-2 py-4 sm:grid-cols-[48px_minmax(0,1fr)_minmax(0,1.15fr)] sm:gap-5 sm:py-6"><div className="row-span-2 sm:row-span-1"><Icon className="h-6 w-6 stroke-[1.6] text-[#DA291C]"/></div><h3 className="min-w-0 break-words text-lg font-semibold leading-snug sm:text-xl">{t(item.title)}</h3><p className="min-w-0 text-sm leading-6 text-[#5B626A] sm:text-base sm:leading-7">{t(item.description)}</p></article>; })}</div></div></section>

    <section className="editorial-entry mx-auto grid max-w-7xl items-start gap-7 px-5 py-10 sm:px-8 md:py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-14" aria-labelledby="approach-title">
      <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.approachEyebrow, t("Yaklaşımımız"))}</p><h2 id="approach-title" className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{text(data?.approachTitle, t("Tasarım bizim için yalnızca nasıl göründüğü değil, nasıl çalıştığı ve nasıl üretildiğidir."))}</h2><p className="mt-4 max-w-[65ch] text-[15px] leading-7 text-[#5B626A] sm:text-base">{text(data?.approachDescription, t("Bir ürünün başarısını görünüş veya hız tek başına belirlemez. Teknik kararları kullanım, üretim ve proje gerçekleriyle birlikte değerlendiririz."))}</p></div>
      <ul className="grid gap-x-5 border-y border-[#E1E4E7] sm:grid-cols-2">{considerations.map((item, index) => <li key={item + index} className="flex min-h-12 min-w-0 items-center gap-3 border-b border-[#E1E4E7] px-1 py-3 text-sm font-semibold last:border-b-0"><Check className="h-4 w-4 shrink-0 text-[#DA291C]"/><span className="break-words">{t(item)}</span></li>)}</ul>
    </section>

    <section className="bg-[#F3F4F5] px-5 py-14 text-[#151A20] sm:px-8 md:py-24" aria-labelledby="production-title">
      <div className="editorial-entry mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[.95fr_1.05fr] lg:gap-14">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.productionEyebrow, t("Üretim kabiliyeti"))}</p><h2 id="production-title" className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{text(data?.productionTitle, t("Dijital üretimi, ürün geliştirme sürecinin bir parçası olarak görüyoruz."))}</h2><div className="mt-4 max-w-[65ch] space-y-4 text-sm leading-7 text-[#5B626A] sm:text-base">{paragraphs(data?.productionDescription, fallbackProduction).map(item => <p key={item}>{t(item)}</p>)}</div><div className="mt-6 flex flex-wrap gap-3"><Link href="/3d-uretim" className="editorial-action inline-flex min-h-12 items-center gap-2 bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B62418]">{t("3D Üretim Talebi")}<ArrowRight className="h-4 w-4"/></Link><Link href="/custom-products" className="editorial-action inline-flex min-h-12 items-center gap-2 border border-black/20 px-5 py-3 text-sm font-semibold hover:border-black">{t("Özel Üretimi İncele")}<ArrowUpRight className="h-4 w-4"/></Link></div></div>
        <figure className="relative aspect-[16/10] overflow-hidden border border-black/10 bg-white"><Image src="/editorial/fdm-process.webp" alt={t("Temsili dijital üretim uygulaması: FDM yazıcı tablasında işlevsel parça")} fill sizes="(min-width:1024px) 50vw,100vw" className="object-cover"/></figure>
      </div>
    </section>

    <section className="editorial-entry mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-16" aria-labelledby="principles-title"><div className="max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.principlesEyebrow, t("Çalışma biçimi"))}</p><h2 id="principles-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{text(data?.principlesTitle, t("Çalışma Prensiplerimiz"))}</h2></div><div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">{principles.map((item,index) => <article key={item.title + index} className="min-w-0 border-t-2 border-[#DA291C] pt-3"><h3 className="text-lg font-semibold">{t(item.title)}</h3><p className="mt-2 text-sm leading-6 text-[#5B626A]">{t(item.description)}</p></article>)}</div></section>

    <section className="border-t border-[#E1E4E7] bg-[#F3F4F5] px-5 py-10 sm:px-8 md:py-14"><div className="editorial-entry mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">{text(data?.ctaEyebrow, t("İletişim"))}</p><h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">{text(data?.ctaTitle, t("Teknik ihtiyacınızı birlikte değerlendirelim."))}</h2><p className="mt-4 max-w-[65ch] text-sm leading-7 text-[#5B626A]">{text(data?.ctaDescription, t("İhtiyacınız endüstriyel bir ürün, prototip veya projeye özel üretim çözümü olabilir. Gereksinimlerinizi paylaşın, uygun yaklaşımı birlikte belirleyelim."))}</p></div><div className="flex shrink-0 flex-wrap gap-3"><Link href={text(data?.primaryCtaHref, "/contact")} className="editorial-action inline-flex min-h-12 items-center gap-2 bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B62418]">{text(data?.primaryCtaLabel, t("İletişime Geçin"))} <ArrowUpRight className="h-4 w-4"/></Link><Link href={text(data?.secondaryCtaHref, "/products")} className="editorial-action inline-flex min-h-12 items-center gap-2 border border-[#D9DDE0] bg-white px-5 py-3 text-sm font-semibold hover:border-[#DA291C]">{text(data?.secondaryCtaLabel, t("Ürünleri İncele"))} <ArrowRight className="h-4 w-4"/></Link></div></div></section>
  </main>;
}
