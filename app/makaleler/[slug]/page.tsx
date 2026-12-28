import { getLocale, getT, translatedMetadata } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/lib/i18n/client";
import {localePath} from "@/lib/i18n/locale";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import sanitizeHtml from "sanitize-html";
import { ArrowLeft, ArrowUpRight, Calendar, Clock3 } from "lucide-react";
import { getCategorySlug, getCategoryTitle, getPostBySlug, getPosts, mediaUrl, type StrapiPost } from "@/lib/strapi";

import { getArticleCover, getEditorialPost } from "@/lib/articles";

const typeLabels: Record<string, string> = { article: "Makale", news: "Haber", "application-note": "Uygulama Notu" };

function validDate(value?: string) {
  return typeof value === "string" && value.trim() && !Number.isNaN(Date.parse(value)) ? value : undefined;
}

function dateTR(value?: string,locale="tr") {
  const date = validDate(value);
  return date ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date)) : "";
}

// Existing CMS posts contain plain text / Markdown. Actual HTML bodies from the
// CMS remain supported, but are sanitized before rendering.
function isHtml(value: string) {
  return /<(?:p|div|section|article|h[1-6]|ul|ol|li|blockquote|table|img|figure|pre|strong|em|br|a)(?:\s[^<>]*|\s*\/?)>/i.test(value);
}

function safeHtml(value: string) {
  return sanitizeHtml(value, {
    allowedTags: Array.from(new Set([...sanitizeHtml.defaults.allowedTags, "img", "figure", "figcaption", "h2", "h3", "h4"])),
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2",
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          src: mediaUrl(attribs.src) || "",
          loading: "lazy",
          decoding: "async",
        },
      }),
    },
  });
}

function articleText(value: string, html: boolean) {
  const text = html ? sanitizeHtml(value.replace(/<\/?(?:p|div|li|h[1-6]|br|blockquote|td|tr)\b[^>]*>/gi, " "), { allowedTags: [], allowedAttributes: {} }) : value;
  return text.replace(/[#*_~\x60]+/g, " ").trim();
}

function readingMinutes(value: string, html: boolean) {
  const text = articleText(value, html);
  if (!text) return 0;
  const words = text.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length || 0;
  return words ? Math.max(1, Math.ceil(words / 210)) : 0;
}

function relatedPosts(post: StrapiPost, allPosts: StrapiPost[]) {
  const category = getCategorySlug(post.category);
  const type = post.articleType;
  const time = (item: StrapiPost) => validDate(item.date) ? Date.parse(item.date!) : 0;
  return allPosts.filter(item => item.slug !== post.slug).sort((a,b) => {
    const sameCategory = (item: StrapiPost) => category && getCategorySlug(item.category) === category ? 1 : 0;
    const sameType = (item: StrapiPost) => type && item.articleType === type ? 1 : 0;
    return sameCategory(b) - sameCategory(a) || sameType(b) - sameType(a) || time(b) - time(a);
  }).slice(0,3);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const original = await getPostBySlug(slug);
  if (!original) return { title: "Makale bulunamadı" };
  const locale=await getLocale();const post = getEditorialPost(original,locale);
  const cover = getArticleCover(post,locale);
  const image = cover.src;
  const publishedTime = validDate(post.date);
  const base:Metadata = {
    title: post.title, description: post.excerpt,
    ...(post.previewDraft ? { robots: { index: false, follow: false } } : { alternates: { canonical: "/makaleler/" + slug } }),
    openGraph: {
      title: post.title, description: post.excerpt, type: "article",
      ...(publishedTime ? { publishedTime } : {}),
      images: image ? [image] : [],
    },
  };
  return post.previewDraft ? {...base, alternates:{canonical:null,languages:{}}} : translatedMetadata(base,"/makaleler/"+slug);
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getT();

  const { slug } = await params;
  const original = await getPostBySlug(slug);
  if (!original) notFound();
  const locale=await getLocale();const post = getEditorialPost(original,locale);
  const all = (await getPosts()).map(post=>getEditorialPost(post,locale));
  const related = relatedPosts(post, all);
  const cover = getArticleCover(post,locale);
  const image = cover.src;
  const preserveCover = post.slug === "moduler-urun-tasariminda-yapay-zeka" || post.slug === "3d-baski-silika-cam-kirilma-toklugu" || post.slug === "sfero-dokumde-yuzey-dokusu-ve-asinma" || post.slug === "fdm-3d-baskida-silindiriklik-olcumu" || post.slug === "metal-3d-baskida-kaplama-sertligi" || post.slug === "fdm-baskida-filament-yonu-ve-dayanim";
  const body = typeof post.contentBlocks === "string" ? post.contentBlocks : "";
  const html = isHtml(body);
  const minutes = readingMinutes(body || post.excerpt || "", html);
  const date = validDate(post.date);
  const category = getCategoryTitle(post.category);
  const headings = html ? [] : [...body.matchAll(/^##\s+(.+)$/gm)].map((match,index)=>({ title:match[1].trim(), id:"section-"+(index+1) }));
  let sectionIndex=0;

  return <main className="bg-white text-[#151A20]">
    <article>
      <header className="bg-white px-5 py-8 sm:px-8 md:py-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/makaleler" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#5B626A] hover:text-[#DA291C]"><ArrowLeft className="h-4 w-4 shrink-0" />{t("Bilgi merkezine dön")}</Link>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.1em]"><span className="text-[#DA291C]">{post.articleType ? t(typeLabels[post.articleType]) : t("Makale")}</span>{category && <span className="text-[#5B626A]">{t(category)}</span>}</div>
          <h1 className="mt-4 max-w-5xl break-words text-[clamp(2.1rem,5vw,4.2rem)] font-semibold leading-[1.14] tracking-[-0.035em]">{post.title}</h1>
          {post.excerpt && <p className="mt-4 max-w-[65ch] text-base leading-7 text-[#5B626A] md:text-lg md:leading-8">{post.excerpt}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5B626A]">
            {date && <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-[#DA291C]" /><time dateTime={date}>{dateTR(date,locale)}</time></div>}
            {minutes > 0 && <span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#DA291C]"/>{t("Yaklaşık")} {minutes} {t("dk okuma")}</span>}
          </div>
        </div>
      </header>
      {image && <figure className="mx-auto max-w-7xl px-5 sm:px-8"><div className={"relative overflow-hidden bg-[#F3F4F5] " + (preserveCover ? "aspect-[2/1]" : "aspect-[3/2] md:aspect-[2/1]")}><Image src={image} alt={cover.alt} fill sizes="(min-width: 1024px) 1200px, 92vw" priority className={preserveCover ? "object-contain" : "object-cover"} /></div></figure>}
      <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-12 pt-9 sm:px-8 md:pb-20 md:pt-14 lg:grid-cols-[250px_minmax(0,760px)] lg:gap-16">
        {headings.length>0 && <aside className="min-w-0 self-start lg:sticky lg:top-36"><details className="lg:hidden border-y border-black/10 py-3"><summary className="min-h-11 cursor-pointer text-sm font-bold">{t("Bu makalede")}</summary><nav aria-label={t("İçindekiler")} className="space-y-1">{headings.map(h=><a key={h.id} className="block min-h-11 py-2 text-sm leading-6 hover:text-[#DA291C]" href={"#"+h.id}>{h.title}</a>)}</nav></details><nav aria-label={t("İçindekiler")} className="hidden lg:block"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DA291C]">{t("Bu makalede")}</p><div className="mt-4 divide-y divide-black/10 border-y border-black/10">{headings.map(h=><a key={h.id} className="block py-4 text-sm font-semibold leading-6 hover:text-[#DA291C]" href={"#"+h.id}>{h.title}</a>)}</div></nav></aside>}
        <div className={"min-w-0 "+(!headings.length?"lg:col-start-2":"")}>
        {body.trim() ? html ? (
          <div className="article-content" dangerouslySetInnerHTML={{ __html: safeHtml(body) }} />
        ) : (
          <div className="article-content">
            <ReactMarkdown skipHtml remarkPlugins={[remarkGfm]} components={{
              a: ({href,children}) => href?.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href} rel="noopener noreferrer">{children}</a>,
              h1: ({ children }) => <h2>{children}</h2>,
              h2: ({ children }) => <h2 id={"section-"+(++sectionIndex)} className="scroll-mt-36">{children}</h2>,
              img: ({ src, alt, title }) => {
                const safeSrc = typeof src === "string" ? mediaUrl(src) : null;
                return safeSrc ? <img src={safeSrc} alt={alt || ""} title={title} loading="lazy" decoding="async" /> : null;
              },
            }}>{body}</ReactMarkdown>
          </div>
        ) : post.excerpt ? <div className="article-content"><p>{post.excerpt}</p></div> : null}
        <div className="mt-10 border-t border-black/10 pt-7"><p className="text-xl font-semibold tracking-tight">{t("Teknik ihtiyacınızı birlikte değerlendirelim.")}</p><Link href="/contact" className="mt-3 inline-flex min-h-12 items-center gap-2 bg-[#DA291C] px-5 py-3 text-sm font-bold text-white hover:bg-black">{t("İletişime geçin")}<ArrowUpRight className="h-4 w-4"/></Link></div>
      </div></div>
    </article>
    {related.length > 0 && <section className="border-t border-[#E1E4E7] bg-[#F3F4F5] px-5 py-10 sm:px-8 md:py-14">
      <div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DA291C]">{t("Bilgi merkezi")}</p><h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{t("İlgili makaleler")}</h2></div><Link href="/makaleler" className="editorial-action inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-[#DA291C]">{t("Tüm makaleleri görün")}<ArrowUpRight className="h-4 w-4"/></Link></div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">{related.map(item => {
          const relatedCover = getArticleCover(item,locale);
          const relatedImage = relatedCover.src;
          return <Link key={item.slug} href={"/makaleler/" + item.slug} className="group grid min-w-0 grid-cols-[minmax(92px,32%)_minmax(0,1fr)] items-start gap-3 border-b border-[#D9DDE0] bg-white p-3 hover:border-[#DA291C] md:flex md:flex-col md:p-4">
            {relatedImage && <div className="relative aspect-square w-full overflow-hidden bg-[#F3F4F5] md:aspect-[3/2]"><Image src={relatedImage} alt={(relatedCover.illustrative || relatedImage.endsWith("/ductile-iron-wear-cover.webp")) ? relatedCover.alt : ""} fill sizes="(min-width:1024px) 30vw,32vw" className="object-cover"/></div>}
            <div className="min-w-0"><p className="text-[11px] font-semibold text-[#DA291C]">{t(getCategoryTitle(item.category) || "Makale")}</p><h3 className="mt-1 break-words text-sm font-semibold leading-snug group-hover:text-[#DA291C] md:text-base">{item.title}</h3><span className="mt-2 inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#5B626A]">{t("Oku")}<ArrowUpRight className="h-4 w-4 text-[#DA291C]"/></span></div>
          </Link>;
        })}</div>
      </div>
    </section>}
  </main>;
}
