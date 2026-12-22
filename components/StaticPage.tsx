import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getLocale } from "@/lib/i18n/server";
import {createHash} from "node:crypto";
import staticHashes from "@/lib/i18n/static-source-hashes.json";
import staticEn from "@/lib/i18n/static-en.json";
import staticDe from "@/lib/i18n/static-de.json";
import Link from "@/lib/i18n/client";
import SupportPrivacy from "@/components/support/SupportPrivacy";
import { getPageBySlug } from "@/lib/strapi";

export default async function StaticPage({
  slug,
  fallbackTitle,
}: {
  slug: string;
  fallbackTitle: string;
}) {
  const original = await getPageBySlug(slug);
  const locale=await getLocale();
  const sourceMatches=!!original&&typeof original.body==="string"&&createHash("sha256").update(original.body).digest("hex")===(staticHashes as Record<string,string>)[slug];
  const translated = locale==="tr"||!sourceMatches?null : ((locale==="en"?staticEn:staticDe) as Record<string,{title:string;heroTitle:string;heroSubtitle:string;body:string;translationNote?:string}>)[slug];
  const page=original&&translated?{...original,...translated}:original;
  if (!page) return notFound();

  const title = page.heroTitle || page.title || fallbackTitle;
  const subtitle = page.heroSubtitle || "";
  const originalBody = page.body || "";
  const body = slug==="faq" && locale==="tr" ? originalBody
    .replace("### 3D dosyamı nasıl yükleyebilirim?","### 3D dosyamı nasıl paylaşabilirim?")
    .replace("3D dosyanızı, web sitemizde yer alan Teklif Al sayfası üzerinden ilgili alanı kullanarak yükleyebilirsiniz. Dosya yükleme işlemi sırasında, ürünle ilgili ölçü, adet ve kullanım amacı gibi bilgilerin eksiksiz iletilmesi değerlendirme sürecinin sağlıklı ilerlemesi açısından önemlidir.","3D Üretim sayfasında STL dosyanızı tarayıcınızda önizleyebilir ve teknik bilgileri inceleyebilirsiniz. Talep formu yalnızca dosya adını ve teknik özeti gönderir; STL dosyasının kendisi gönderilmez. Model dosyanızı WhatsApp veya e-posta üzerinden ayrıca iletin. Ölçü, adet ve kullanım amacını eksiksiz belirtmeniz değerlendirmeyi kolaylaştırır.")
    .replace("### Yüklediğim dosya doğrudan üretime girer mi?","### Paylaştığım dosya doğrudan üretime girer mi?")
    .replace("Hayır. Yüklenen tüm dosyalar öncelikle teknik kontrol sürecinden geçirilir. Dosyanın;","Hayır. İletilen tüm dosyalar öncelikle teknik kontrol sürecinden geçirilir. Dosyanın;") : originalBody;

  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-[900px] px-5 py-9 sm:px-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-semibold text-left tracking-tight">
          {title}
        </h1>

        {subtitle ? (
          <p className="mt-3 text-sm md:text-base text-[#5B626A] whitespace-pre-line">
            {subtitle}
          </p>
        ) : null}

        {/* Eğer Tailwind Typography plugin yoksa bile markdown düzgün çalışır */}
        {locale!=="tr"&&!sourceMatches&&<p className="mt-5 border-l-2 border-[#DA291C] pl-3 text-sm">{locale==="en"?"The Turkish source has been updated; its translation is being reviewed. The original text is shown below.":"Die türkische Fassung wurde aktualisiert; die Übersetzung wird geprüft. Unten steht der Originaltext."}</p>}
        {translated?.translationNote && <p className="mt-5 border-l-2 border-[#DA291C] pl-3 text-sm leading-6 text-[#5B626A]">{translated.translationNote}</p>}
        <article className="mt-6 border-t border-[#E1E4E7] pt-4 text-[15px] md:text-[16px] leading-7 text-[#151A20]">
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      h1: ({ children }) => (
        <h2 className="mt-10 mb-3 text-2xl md:text-3xl font-semibold tracking-tight">
          {children}
        </h2>
      ),
      h2: ({ children }) => (
        <h3 className="mt-8 mb-3 text-xl md:text-2xl font-semibold tracking-tight">
          {children}
        </h3>
      ),
      h3: ({ children }) => (
        <h4 className="mt-6 mb-2 text-lg md:text-xl font-semibold tracking-tight">
          {children}
        </h4>
      ),
      p: ({ children }) => <p className="my-3">{children}</p>,
      ul: ({ children }) => (
        <ul className="my-4 ml-5 list-disc space-y-1">{children}</ul>
      ),
      ol: ({ children }) => (
        <ol className="my-4 ml-5 list-decimal space-y-1">{children}</ol>
      ),
      li: ({ children }) => <li className="pl-1">{children}</li>,
      a: ({ children, href }) => href?.startsWith("/") ? <Link href={href} className="text-[#DA291C] underline underline-offset-4">{children}</Link> : (
        <a
          href={href}
          className="text-[#DA291C] underline underline-offset-4"
          target="_blank"
          rel="noreferrer"
        >
          {children}
        </a>
      ),
      strong: ({ children }) => (
        <strong className="font-semibold">{children}</strong>
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-5 border-l-4 pl-4 italic opacity-90">
          {children}
        </blockquote>
      ),
      hr: () => <hr className="my-8" />,
    }}
  >
    {body}
  </ReactMarkdown>
{slug==="privacy-policy"&&<SupportPrivacy locale={locale}/>}
</article>
      </section>
    </main>
  );
}
