import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Box, DraftingCompass, Factory, ImageIcon, Layers3 } from "lucide-react";
import { getCatalogCategories, getCatalogProducts, getCategoryTitle, getMediaUrl, getPosts, getRepresentatives, type CatalogCategory, type StrapiPost } from "@/lib/strapi";
import { RepresentativeLogo } from "@/components/representatives/RepresentativeLogo";

export const metadata: Metadata = {
  title: { absolute: "KesioLabs | Anasayfa" },
  description: "Kesiolabs; endüstriyel teknik ürünler, ölçüm çözümleri, 3D baskı, prototipleme ve özel ürün geliştirme alanlarında işletmelere çözüm sunar.",
  alternates: { canonical: "/" },
  openGraph: { title: "Kesiolabs | Endüstriyel Teknoloji ve Üretim Çözümleri", description: "Teknik ürün kataloğu, endüstriyel çözümler ve dijital üretim kabiliyetleri.", url: "/", type: "website" },
};

const capabilities = [
  { icon: DraftingCompass, title: "Endüstriyel Tasarım ve Ürün Geliştirme", description: "Fikirden 3D model ve üretilebilir ürün tasarımına.", href: "/3d-uretim?mode=design", image: "/blog/covers/tasarim-1.jpg" },
  { icon: Layers3, title: "3D Baskı ve Prototipleme", description: "Modelinizi uygun malzeme ve üretim yöntemiyle hayata geçirin.", href: "/3d-uretim", image: "/blog/covers/uretim-1.jpg" },
  { icon: Factory, title: "Endüstriyel Ekipman ve Sistemler", description: "Uygulamanıza uygun teknik ürün ve ekipmanları keşfedin.", href: "/products", image: "" },
  { icon: Box, title: "Projeye Özel Üretim", description: "İhtiyacınıza özel ürün ve parça üretimi için bize ulaşın.", href: "/custom-products", image: "/custom-products/anahtarlik.png" },
] as const;
const articleLabels: Record<NonNullable<StrapiPost["articleType"]>, string> = { article: "Makale", news: "Haber", "application-note": "Uygulama Notu" };
const formatDate = (value?: string) => value ? new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value)) : "";

function CategoryCard({ category, count }: { category: CatalogCategory; count: number }) {
  return <Link href={"/products?category=" + encodeURIComponent(category.key)} className="group flex min-w-0 flex-col overflow-hidden border border-black/12 bg-white transition-colors hover:border-[#DA291C]">
    <div className="relative aspect-[4/3] min-w-0 overflow-hidden border-b border-black/5 bg-white">
      {category.image ? <Image src={category.image} alt={category.label} fill sizes="(min-width:1024px) 33vw,(min-width:768px) 50vw,100vw" className="object-contain p-[10%]" /> : <ImageIcon aria-hidden="true" className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-black/25" />}
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#DA291C]">{count} ürün</p><h3 className="mt-3 break-words text-2xl font-bold tracking-tight">{category.label}</h3>{category.description && <p className="mt-3 text-sm leading-6 text-black/60">{category.description}</p>}<div className="mt-auto pt-6"><span className="flex items-center justify-between border-t border-black/10 pt-4 text-sm font-bold">Kategoriyi İncele <ArrowUpRight className="h-5 w-5 text-[#DA291C]" /></span></div></div>
  </Link>;
}

export default async function HomePage() {
  const [categories, products, representatives, posts] = await Promise.all([getCatalogCategories().catch(() => []), getCatalogProducts().catch(() => []), getRepresentatives().catch(() => []), getPosts().catch(() => [])]);
  const latestPosts = posts.slice(0, 3);

  return <main className="overflow-hidden bg-white text-black">
    <section className="border-b border-black/10 bg-[#F7F7F5]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20">
        <div className="grid items-end gap-7 lg:grid-cols-[1.2fr_.8fr]">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">Tasarım · Teknoloji · Üretim</p><h1 className="mt-5 max-w-4xl break-words text-[clamp(2.3rem,5.5vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.055em]">Fikirden ürüne, tek çözüm ortağı.</h1></div>
          <div><p className="text-base leading-7 text-black/65">KesioLabs; ürün geliştirme, dijital üretim, teknik ekipman ve özel üretim ihtiyaçlarınızı aynı yaklaşım altında buluşturur.</p><a href="#faaliyetler" className="mt-5 inline-flex items-center gap-2 border-b-2 border-[#DA291C] pb-2 text-sm font-bold">Çözümlerimizi keşfedin <ArrowRight className="h-4 w-4" /></a></div>
        </div>
        <div id="faaliyetler" className="mt-10 grid scroll-mt-28 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item, index) => {
            const image = item.image || categories.find(category => category.image)?.image || "";
            return <Link key={item.title} href={item.href} className="group flex min-w-0 flex-col overflow-hidden border border-black/10 bg-white transition-colors hover:border-[#DA291C] focus-visible:outline-2 focus-visible:outline-[#DA291C]">
              <div className="relative aspect-[4/3] min-w-0 overflow-hidden border-b border-black/5 bg-white">{image ? <Image src={image} alt="" fill priority={index === 0} sizes="(min-width:1024px) 25vw,(min-width:640px) 50vw,100vw" className="object-contain p-[10%]" /> : <item.icon aria-hidden="true" className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-black/30" />}</div>
              <div className="flex flex-1 flex-col p-5"><span className="flex items-center gap-3 text-xs font-semibold text-[#DA291C]"><item.icon className="h-5 w-5" aria-hidden="true" />0{index + 1}</span><h2 className="mt-4 break-words text-xl font-bold tracking-tight">{item.title}</h2><p className="mt-3 text-sm leading-6 text-black/60">{item.description}</p><div className="mt-auto pt-6"><span className="inline-flex items-center gap-2 text-sm font-bold group-hover:text-[#DA291C]">İnceleyin <ArrowUpRight className="h-4 w-4" /></span></div></div>
            </Link>;
          })}
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      <SectionHeading eyebrow="Ürün kataloğu" title="Ürün Grupları" href="/products" link="Tüm ürünleri görüntüle" />
      {categories.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map(category => <CategoryCard key={category.key} category={category} count={products.filter(product => product.category === category.key).length} />)}</div> : <Empty text="Ürün grupları şu anda yüklenemiyor. Kataloğumuzu inceleyebilirsiniz." />}
    </section>
    <section className="border-y border-black/10 bg-[#F7F7F5] px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">Projenizi birlikte değerlendirelim</p><h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Bir fikriniz veya üretime hazır modeliniz mi var?</h2><p className="mt-5 max-w-xl text-base leading-7 text-black/65">Tasarım gereksinimlerinizi, malzeme seçimini ve üretim olasılıklarını projenize uygun şekilde değerlendirelim.</p></div>
        <div className="flex flex-wrap gap-3 md:justify-end"><Link href="/3d-uretim" className="inline-flex items-center gap-2 bg-[#DA291C] px-5 py-4 text-sm font-bold text-white hover:bg-black">3D Üretim Hizmetleri <ArrowRight className="h-4 w-4" /></Link><Link href="/contact" className="inline-flex border border-black/20 bg-white px-5 py-4 text-sm font-bold hover:bg-black hover:text-white">İletişime Geçin</Link></div>
      </div>
    </section>
    {representatives.length > 0 && <section className="border-y border-black/10 bg-[#F7F7F5] px-6 py-16"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Teknoloji ağı" title="Temsilcilikler" href="/temsilcilikler" link="Tüm Temsilcilikleri Gör" /><div className="mt-8 grid grid-cols-2 border-l border-t border-black/10 md:grid-cols-3 lg:grid-cols-5">{representatives.slice(0, 10).map(item => <div key={item.id} className="border-b border-r border-black/10 bg-white p-4"><RepresentativeLogo name={item.name} logo={item.logo} /></div>)}</div></div></section>}

    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28"><SectionHeading eyebrow="Bilgi merkezi" title="Son Makaleler" href="/makaleler" link="Tüm Makaleleri Gör" />{latestPosts.length ? <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{latestPosts.map(post => { const image = getMediaUrl(post.coverImage); return <article key={post.id} className="group flex flex-col border border-black/10"><Link href={`/makaleler/${post.slug}`} className="relative aspect-[16/10] overflow-hidden bg-black/[0.035]">{image ? <Image src={image} alt={post.title} fill sizes="(min-width:1024px) 33vw,100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" /> : <div className="flex h-full items-center justify-center"><ImageIcon className="h-9 w-9 text-black/25" /></div>}</Link><div className="flex flex-1 flex-col p-6"><div className="flex justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.13em]"><span className="text-[#DA291C]">{post.articleType ? articleLabels[post.articleType] : "Makale"}</span><time className="text-black/40">{formatDate(post.date)}</time></div><p className="mt-3 text-xs font-semibold text-black/40">{getCategoryTitle(post.category)}</p><h3 className="mt-3 text-xl font-bold leading-tight"><Link href={`/makaleler/${post.slug}`} className="hover:text-[#DA291C]">{post.title}</Link></h3><p className="mt-4 line-clamp-3 flex-1 text-sm leading-6 text-black/60">{post.excerpt}</p><Link href={`/makaleler/${post.slug}`} className="mt-6 inline-flex items-center justify-between border-t border-black/10 pt-4 text-sm font-bold">Devamını Oku <ArrowUpRight className="h-4 w-4 text-[#DA291C]" /></Link></div></article>; })}</div> : <Empty text="Yayınlanan makaleler burada görüntülenecek." />}</section>

    <section className="px-6 pb-20 md:pb-28"><div className="mx-auto max-w-7xl bg-[#DA291C] px-7 py-14 text-white md:px-14 md:py-16"><div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Birlikte çalışalım</p><h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-[-0.045em] md:text-5xl">Projenizi veya ürün ihtiyacınızı konuşalım.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/80">Teknik gereksiniminizi paylaşın; doğru ürün, prototip veya özel üretim yaklaşımını birlikte değerlendirelim.</p></div><div className="flex shrink-0 flex-col gap-3 sm:flex-row"><Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-white px-6 py-4 text-sm font-bold text-black hover:bg-black hover:text-white">İletişime Geçin <ArrowUpRight className="h-4 w-4" /></Link><Link href="/products" className="inline-flex items-center justify-center gap-3 border border-white/40 px-6 py-4 text-sm font-bold hover:bg-white hover:text-black">Ürünleri İncele <ArrowRight className="h-4 w-4" /></Link></div></div></div></section>
  </main>;
}

function SectionHeading({ eyebrow, title, href, link }: { eyebrow: string; title: string; href?: string; link?: string }) { return <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-7 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA291C]">{eyebrow}</p><h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] md:text-5xl">{title}</h2></div>{href && link && <Link href={href} className="inline-flex items-center gap-2 text-sm font-bold hover:text-[#DA291C]">{link} <ArrowRight className="h-4 w-4" /></Link>}</div>; }
function Empty({ text }: { text: string }) { return <div className="mt-9 border border-dashed border-[#B7B7B7] px-6 py-14 text-center text-sm text-black/55">{text}</div>; }
