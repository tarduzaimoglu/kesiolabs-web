import {translatedMetadata} from "@/lib/i18n/server";
import { translateObject } from "@/lib/i18n/dictionary";
import { getLocale, getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { RepresentativeLogo } from "@/components/representatives/RepresentativeLogo";
import { getRepresentativeGroups, getRepresentatives } from "@/lib/strapi";

export async function generateMetadata(){return translatedMetadata({
  title: "İş Ortaklarımız ve Referanslarımız",
  description: "Kesiolabs iş ortakları ve temsil edilen markalar.",
  alternates: { canonical: "/temsilcilikler" },
},"/temsilcilikler");}

export default async function RepresentativesPage() {
  const t = await getT();

  const [rawGroups, rawRepresentatives] = await Promise.all([
    getRepresentativeGroups().catch(() => []),
    getRepresentatives().catch(() => []),
  ]);
  const locale=await getLocale();const groups=translateObject(locale,rawGroups),representatives=translateObject(locale,rawRepresentatives);
  const groupedSlugs = new Set(groups.map((group) => group.slug));
  const ungrouped = representatives.filter((item) => !item.groupSlug || !groupedSlugs.has(item.groupSlug));
  const sections = groups.length
    ? [
        ...groups.map((group) => ({
          group,
          items: representatives.filter((item) => item.groupSlug === group.slug),
        })),
        { group: null, items: ungrouped },
      ]
    : [{ group: null, items: representatives }];

  return (
    <main className="bg-white">
      <section className="border-b border-black/10 bg-[#F3F4F5] px-5 py-9 sm:px-8 md:py-12 text-[#151A20]">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#DA291C]">{t("Markalar")}</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">{t("İş Ortaklarımız ve Referanslarımız")}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#5B626A]">{t("Birlikte çalıştığımız teknoloji markaları ve temsilciliklerimiz.")}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 md:py-10">
        {representatives.length ? (
          <div className="space-y-8">
            {sections.map(({ group, items }) =>
              items.length ? (
                <section key={group?.slug ?? "all"}>
                  <div className="mb-4 flex items-end justify-between border-b border-black/10 pb-4">
                    <h2 className="text-2xl font-bold">{group?.title ?? t("Temsilcilikler ve iş ortakları")}</h2>
                    <span className="text-xs font-bold text-black/45">{items.length}{t("marka")}</span>
                  </div>
                  <div className={"grid gap-0 divide-y divide-[#E1E4E7] "}>
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="group grid min-w-0 gap-5 bg-white py-7 text-[#151A20] sm:grid-cols-[minmax(180px,38%)_minmax(0,1fr)] sm:items-center sm:gap-12 sm:py-12"
                      >
                        <RepresentativeLogo name={item.name} logo={item.logo} />
                        <div className="min-w-0"><p className="text-[11px] uppercase tracking-[0.08em] text-[#DA291C] font-semibold">{item.relationship === "our-partner" ? t("İş Ortağımız") : item.relationship === "partner" ? t("İş ortağı") : t("Temsilcilik")}</p><h3 className="mt-1 text-lg font-semibold tracking-tight">{item.name}</h3>
                        {item.shortDescription && <p className="mt-2 text-sm leading-6 text-[#5B626A]">{item.shortDescription}</p>}
                        {item.websiteUrl && (
                          <a href={item.websiteUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#DA291C] hover:text-black">{t("Web sitesini ziyaret et")}<ExternalLink className="h-4 w-4" />
                          </a>
                        )}</div>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null,
            )}
          </div>
        ) : (
          <div className="border border-dashed border-[#B7B7B7] bg-black/[0.02] px-6 py-20 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA291C]">{t("İçerik hazırlanıyor")}</p>
            <h2 className="mt-4 text-2xl font-bold">{t("Marka bilgileri yakında burada olacak.")}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-black/55">{t("Yayınlanan temsilcilik kayıtları bu alanda otomatik olarak görüntülenecek.")}</p>
          </div>
        )}
      </div>
    </main>
  );
}
