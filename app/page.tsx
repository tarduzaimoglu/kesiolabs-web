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
  { icon: Factory, title: "Teknik Ekipman", description: "Ürün kataloğu", href: "/products" },
  { icon: DraftingCompass, title: "Endüstriyel Tasarım", description: "Ürün geliştirme", href: "/3d-uretim?mode=design" },
  { icon: Layers3, title: "3D Baskı ve Prototipleme", description: "Dijital üretim", href: "/3d-uretim" },
  { icon: Box, title: "Özel Üretim", description: "Projeye özel çözümler", href: "/custom-products" },
] as const;
const applications = [
  { title: "Malzeme inceleme ve kalite kontrol", description: "Malzeme yüzeylerinin ve yapısal özelliklerinin incelenmesi için uygun teknik ekipmanlar.", href: "/products?category=optik-mikroskoplar", image: "/editorial/optical-inspection.webp", label: "Teknik ekipman" },
  { title: "Ar-Ge ve eğitim", description: "Deneysel çalışmalar, prototipler ve uygulama odaklı teknik gereksinimler.", href: "/products", image: "/editorial/fdm-process.webp", label: "Ürün kataloğu" },
  { title: "Ürün geliştirme ve doğrulama", description: "Fikirlerin modellenmesi ve fiziksel prototipler üzerinden üretilebilirliğin değerlendirilmesi.", href: "/3d-uretim?mode=design", image: "/editorial/engineering-design.webp", label: "Tasarım desteği" },
  { title: "Numune ve tekrarlı üretim", description: "Malzeme, geometri ve adet gereksinimlerine göre uygun üretim yaklaşımının belirlenmesi.", href: "/custom-products", image: "/blog/covers/tasarim-1.jpg", label: "Özel üretim" },
] as const;
const articleLabels: Record<NonNullable<StrapiPost["articleType"]>, string> = { article: "Makale", news: "Haber", "application-note": "Uygulama Notu" };
const formatDate = (value?: string) => value ? new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value)) : "";

function CategoryCard({ category, count }: { category: CatalogCategory; count: number }) {
  return <Link href={"/products?category=" + encodeURIComponent(category.key)} className="group grid min-w-0 grid-cols-[minmax(96px,34%)_minmax(0,1fr)] overflow-hidden border border-[#E1E4E7] bg-white transition-colors hover:border-[#DA291C] sm:flex sm:flex-col">
    <div className="relative aspect-square min-w-0 self-start overflow-hidden border-[#E1E4E7] bg-white sm:w-full sm:border-b">
      {category.image ? <Image src={category.image} alt={category.label} fill sizes="(min-width:1024px) 33vw,(min-width:640px) 50vw,34vw" className="object-contain p-[10%]" /> : <ImageIcon aria-hidden="true" className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 text-black/25" />}
    </div>
    <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-7"><p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#DA291C] sm:text-xs">{count} ürün</p><h3 className="mt-2 break-words text-base font-semibold tracking-tight sm:mt-3 sm:text-xl">{category.label}</h3>{category.description && <p className="mt-2 text-[13px] leading-5 text-black/65 sm:mt-3 sm:text-sm sm:leading-6">{category.description}</p>}<div className="mt-auto pt-3 sm:pt-6"><span className="flex items-center justify-between gap-2 border-t border-black/10 pt-2.5 text-xs font-bold sm:pt-4 sm:text-sm">Kategoriyi İncele <ArrowUpRight className="h-5 w-5 text-[#DA291C]" /></span></div></div>
  </Link>;
}

export default async function HomePage() {
  const [categories, products, representatives, posts] = await Promise.all([getCatalogCategories().catch(() => []), getCatalogProducts().catch(() => []), getRepresentatives().catch(() => []), getPosts().catch(() => [])]);
  const latestPosts = posts.slice(0, 3);
  const heroEquipment = categories.find(c => c.image)?.image;

  return <main className="overflow-hidden bg-white text-[#171B20]">
    <section className="relative isolate bg-[#151A20] text-white">
      <div className="relative mx-auto grid max-w-[1600px] lg:grid-cols-[52%_48%]">
        <div className="relative z-10 flex flex-col justify-center px-5 py-10 sm:px-10 sm:py-20 lg:min-h-[530px] lg:py-24 xl:pl-20">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/75"><span className="h-[3px] w-9 bg-[#DA291C]"/> KesioLabs · Teknoloji ve üretim</div>
          <h1 className="mt-6 max-w-3xl break-words text-[clamp(2.4rem,4.8vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.045em]">Endüstriyel teknoloji, tasarım ve üretim çözümleri.</h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-7 text-white/73 sm:text-lg sm:leading-8">Laboratuvar ve üretim ekipmanlarından 3D baskı ve ürün geliştirmeye, teknik ihtiyaçlarınıza uygun çözümü birlikte belirliyoruz.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href="/products" className="inline-flex min-h-12 items-center gap-3 bg-[#DA291C] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#B62418] sm:px-6">Ürünleri inceleyin <ArrowRight className="h-4 w-4" /></Link><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 border border-white/40 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-[#151A20] sm:px-6">Projenizi paylaşın <ArrowUpRight className="h-4 w-4" /></Link></div>
        </div>
        <div className="relative grid min-h-0 grid-cols-[1.1fr_.9fr] grid-rows-2 gap-1 border-t border-white/10 bg-[#222930] lg:border-l lg:border-t-0" aria-hidden="true">
          <div className="relative row-span-2 min-h-[205px] overflow-hidden sm:min-h-[360px] lg:min-h-full"><Image src="/editorial/precision-parts.webp" alt="" fill priority sizes="(min-width:1024px) 26vw,55vw" className="object-contain bg-white" /><div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"/><p className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:bottom-5 sm:left-5 sm:text-xs">Tasarım ve geliştirme · Temsili</p></div>
          <div className="relative min-h-0 overflow-hidden"><Image src="/editorial/fdm-process.webp" alt="" fill priority sizes="(min-width:1024px) 22vw,45vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"/><p className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:bottom-4 sm:text-xs">Dijital üretim · Temsili</p></div>
          <div className="relative min-h-0 overflow-hidden bg-white">{heroEquipment ? <Image src={heroEquipment} alt="" fill sizes="(min-width:1024px) 22vw,45vw" className="object-contain p-[10%]" /> : <Image src="/blog/covers/tasarim-1.jpg" alt="" fill sizes="(min-width:1024px) 22vw,45vw" className="object-contain p-[6%]" />}<p className="absolute bottom-3 left-3 bg-[#151A20] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white sm:bottom-4 sm:text-xs">Teknik ekipman</p></div>
        </div>
      </div>
    </section>
    <section aria-label="Faaliyet alanları" id="faaliyetler" className="scroll-mt-28 border-b border-[#E1E4E7] bg-[#F3F4F5]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px border-x border-[#E1E4E7] bg-[#E1E4E7] min-[390px]:grid-cols-2 lg:grid-cols-4">
        {capabilities.map(item => <Link key={item.title} href={item.href} className="group flex min-w-0 flex-col border-t-[3px] border-transparent bg-white p-3.5 transition-colors hover:border-[#DA291C] hover:bg-[#F7F8F9] sm:p-6"><div className="flex items-start justify-between gap-2"><item.icon className="h-6 w-6 shrink-0 stroke-[1.6] text-[#DA291C]" aria-hidden="true"/><ArrowUpRight className="h-4 w-4 shrink-0 text-[#69717A] group-hover:text-[#DA291C]" /></div><h2 className="mt-2.5 break-words text-base font-semibold leading-snug sm:mt-4 sm:text-lg">{item.title}</h2><p className="mt-1 text-xs leading-5 text-[#69717A]">{item.description}</p></Link>)}
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-[72px]" id="urun-gruplari">
      <SectionHeading eyebrow="Ürün kataloğu" title="Teknik ürün grupları" href="/products" link="Tüm ürünleri görüntüleyin" />
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5B626A] sm:text-base">İhtiyacınıza uygun cihaz, üretim ekipmanı ve malzemeleri teknik ayrıntılarıyla inceleyin.</p>
      {categories.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map(category => <CategoryCard key={category.key} category={category} count={products.filter(product => product.category === category.key).length} />)}</div> : <Empty text="Ürün grupları şu anda yüklenemiyor. Kataloğumuzu inceleyebilirsiniz." />}
    </section>
    <section id="uygulamalar" className="scroll-mt-28 bg-[#151A20] px-5 py-10 text-white sm:px-8 md:py-[72px]">
      <div className="mx-auto max-w-7xl"><div className="grid gap-4 md:grid-cols-2 md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EF756C]">Uygulama alanları</p><h2 className="mt-3 max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">İhtiyaca göre teknik yaklaşım</h2></div><p className="max-w-xl text-sm leading-7 text-white/68 md:justify-self-end sm:text-base">Ürün seçimi, tasarım ve üretim seçeneklerini projenizin kullanım amacına göre değerlendirin.</p></div>
        <div className="mt-8 grid gap-px overflow-hidden border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">{applications.map((app) => {
          const image = app.image || categories.find(c => c.image)?.image;
          return <Link key={app.title} href={app.href} className="group grid min-w-0 grid-cols-[minmax(96px,32%)_minmax(0,1fr)] bg-[#20262D] hover:bg-[#2B323A] sm:flex sm:flex-col">
            <div className="relative aspect-square self-start overflow-hidden bg-white sm:aspect-[16/10] sm:w-full">{image ? <Image src={image} alt={app.title + " — temsili uygulama görseli"} fill sizes="(min-width:1024px) 25vw,(min-width:640px) 50vw,32vw" className={app.image.startsWith("/editorial/") ? "object-cover object-center" : "object-contain p-[8%]"} /> : <ImageIcon className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 text-black/30" />}</div>
            <div className="flex min-w-0 flex-1 flex-col p-3.5 sm:p-5"><span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#EF756C]">{app.label}</span><h3 className="mt-2 text-base font-semibold leading-snug sm:mt-3 sm:text-[1.15rem]">{app.title}</h3><p className="mt-2 flex-1 text-[13px] leading-5 text-white/75 sm:mt-3 sm:text-sm sm:leading-6">{app.description}</p><span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold sm:mt-5">İnceleyin <ArrowUpRight className="h-4 w-4 text-[#EF756C]" /></span></div>
          </Link>;
        })}</div>
      </div>
    </section>
    <section className="bg-[#F3F4F5] px-5 py-10 sm:px-8 md:py-[72px]">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden bg-white sm:aspect-[16/10]"><Image src="/blog/covers/tasarim-1.jpg" alt="Farklı geometri ve üretim yöntemlerine sahip parçalar" fill sizes="(min-width:1024px) 50vw,100vw" className="object-contain" /></div>
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DA291C]">KesioLabs yaklaşımı</p><h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">İhtiyaçtan üretime, teknik kararlar bir bütün.</h2><p className="mt-5 text-base leading-7 text-[#5B626A]">Tasarım, ekipman ve üretim arasındaki bağlantıları aynı süreç içinde değerlendiriyoruz. Amacımız projenizin gereksinimlerini netleştirmek, doğru teknik yaklaşımı belirlemek ve uygulanabilir çözümler geliştirmek.</p><Link href="/about" className="mt-6 inline-flex items-center gap-3 border-b border-[#DA291C] pb-2 text-sm font-bold hover:text-[#DA291C]">KesioLabs hakkında <ArrowRight className="h-4 w-4 text-[#DA291C]" /></Link></div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-[#D9DDE0] pt-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DA291C]">Nasıl çalışıyoruz?</p><div className="mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-3">{[
        ["İhtiyacınızı tanımlayın","Kullanım alanı ve proje gereksinimlerini paylaşın."],
        ["Teknik değerlendirme","Malzeme, geometri ve ürün seçeneklerini inceleyelim."],
        ["Uygulamaya geçelim","Belirlenen teknik kapsam doğrultusunda ilerleyelim."]
      ].map(([title, description],i) => <div key={title} className="border-l-2 border-[#DA291C] pl-4"><p className="text-xs font-semibold text-[#69717A]">0{i+1} / Aşama</p><h3 className="mt-2 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#5B626A]">{description}</p></div>)}</div></div>
    </section>
    {representatives.length > 0 && <section className="border-y border-black/10 bg-[#F7F7F5] px-5 py-10 sm:px-8 md:py-16"><div className="mx-auto max-w-7xl"><SectionHeading eyebrow="Teknoloji ağı" title="İş Ortaklarımız ve Referanslarımız" href="/temsilcilikler" link="Tüm iş ortaklarımızı görün" /><div className={"mt-5 grid grid-cols-2 gap-3 " + (representatives.length === 2 ? "" : "lg:grid-cols-3")}>{representatives.slice(0, 10).map(item => <Link key={item.id} href="/temsilcilikler" className="grid min-w-0 gap-2 border border-[#E1E4E7] bg-white p-2.5 hover:border-[#DA291C] sm:grid-cols-[minmax(120px,40%)_minmax(0,1fr)] sm:items-center sm:gap-4 sm:p-4"><RepresentativeLogo name={item.name} logo={item.logo} /><div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#DA291C]">Temsilcilik</p><p className="mt-1 text-sm font-semibold">{item.name}</p>{item.shortDescription && <p className="mt-1 text-xs leading-5 text-[#5B626A]">{item.shortDescription}</p>}</div></Link>)}</div></div></section>}

    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 md:py-[72px]"><SectionHeading eyebrow="Bilgi merkezi" title="Son Makaleler" href="/makaleler" link="Tüm Makaleleri Gör" />{latestPosts.length ? <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{latestPosts.map(post => { const image = getMediaUrl(post.coverImage); return <article key={post.id} className="group grid grid-cols-[minmax(92px,31%)_minmax(0,1fr)] border border-black/10 md:flex md:flex-col"><Link href={`/makaleler/${post.slug}`} className="relative aspect-square self-start overflow-hidden bg-black/[0.035] md:aspect-[16/10] md:w-full">{image ? <Image src={image} alt={post.title} fill sizes="(min-width:1024px) 33vw,(min-width:768px) 50vw,31vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" /> : <div className="flex h-full items-center justify-center"><ImageIcon className="h-9 w-9 text-black/25" /></div>}</Link><div className="flex min-w-0 flex-1 flex-col p-3.5 md:p-6"><div className="flex flex-wrap justify-between gap-1 text-[11px] font-bold uppercase tracking-[0.13em]"><span className="text-[#DA291C]">{post.articleType ? articleLabels[post.articleType] : "Makale"}</span><time className="text-black/40">{formatDate(post.date)}</time></div><p className="mt-2 text-xs font-semibold text-black/40 md:mt-3">{getCategoryTitle(post.category)}</p><h3 className="mt-2 text-base font-bold leading-tight md:mt-3 md:text-xl"><Link href={`/makaleler/${post.slug}`} className="hover:text-[#DA291C]">{post.title}</Link></h3><p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-5 text-black/65 md:mt-4 md:text-sm md:leading-6">{post.excerpt}</p><Link href={`/makaleler/${post.slug}`} className="mt-3 inline-flex min-h-11 items-center justify-between gap-2 border-t border-black/10 pt-2 text-xs font-bold md:mt-6 md:pt-4 md:text-sm">Devamını Oku <ArrowUpRight className="h-4 w-4 text-[#DA291C]" /></Link></div></article>; })}</div> : <Empty text="Yayınlanan makaleler burada görüntülenecek." />}</section>

    <section className="px-0"><div className="bg-[#151A20] px-5 py-10 text-white sm:px-8 md:py-16"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">Birlikte çalışalım</p><h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Projenizi veya ürün ihtiyacınızı konuşalım.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/80">Teknik gereksiniminizi paylaşın; doğru ürün, prototip veya özel üretim yaklaşımını birlikte değerlendirelim.</p></div><div className="flex shrink-0 flex-col gap-3 sm:flex-row"><Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-[#DA291C] px-6 py-4 text-sm font-bold text-white hover:bg-[#B62418]">İletişime Geçin <ArrowUpRight className="h-4 w-4" /></Link><Link href="/products" className="inline-flex items-center justify-center gap-3 border border-white/40 px-6 py-4 text-sm font-bold hover:bg-white hover:text-black">Ürünleri İncele <ArrowRight className="h-4 w-4" /></Link></div></div></div></section>
  </main>;
}

function SectionHeading({ eyebrow, title, href, link }: { eyebrow: string; title: string; href?: string; link?: string }) { return <div className="flex flex-col justify-between gap-3 border-b border-black/10 pb-4 md:gap-6 md:pb-7 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA291C]">{eyebrow}</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">{title}</h2></div>{href && link && <Link href={href} className="inline-flex items-center gap-2 text-sm font-bold hover:text-[#DA291C]">{link} <ArrowRight className="h-4 w-4" /></Link>}</div>; }
function Empty({ text }: { text: string }) { return <div className="mt-9 border border-dashed border-[#B7B7B7] px-6 py-14 text-center text-sm text-black/55">{text}</div>; }
