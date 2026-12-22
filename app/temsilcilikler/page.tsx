import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { RepresentativeLogo } from "@/components/representatives/RepresentativeLogo";
import { getRepresentativeGroups, getRepresentatives } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "İş Ortaklarımız ve Referanslarımız",
  description: "Kesiolabs iş ortakları ve temsil edilen markalar.",
  alternates: { canonical: "/temsilcilikler" },
};

export default async function RepresentativesPage() {
  const [groups, representatives] = await Promise.all([
    getRepresentativeGroups().catch(() => []),
    getRepresentatives().catch(() => []),
  ]);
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
    <main className="min-h-screen bg-white">
      <section className="border-b border-black/10 bg-[#F3F4F5] px-5 py-9 sm:px-8 md:py-12 text-[#151A20]">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#DA291C]">Markalar</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">İş Ortaklarımız ve Referanslarımız</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#5B626A]">
            Birlikte çalıştığımız teknoloji markaları ve temsilciliklerimiz.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 md:py-10">
        {representatives.length ? (
          <div className="space-y-8">
            {sections.map(({ group, items }) =>
              items.length ? (
                <section key={group?.slug ?? "all"}>
                  <div className="mb-4 flex items-end justify-between border-b border-black/10 pb-4">
                    <h2 className="text-2xl font-bold">{group?.title ?? "Temsilciliklerimiz"}</h2>
                    <span className="text-xs font-bold text-black/45">{items.length} marka</span>
                  </div>
                  <div className={"grid gap-3 sm:grid-cols-2 " + (items.length === 2 ? "" : "lg:grid-cols-3")}>
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="group grid min-w-0 gap-3 border border-[#E1E4E7] bg-white p-3 sm:grid-cols-[minmax(120px,40%)_minmax(0,1fr)] sm:items-center sm:p-4 hover:border-[#DA291C]"
                      >
                        <RepresentativeLogo name={item.name} logo={item.logo} />
                        <div className="min-w-0"><p className="text-[11px] uppercase tracking-[0.08em] text-[#DA291C] font-semibold">Temsilcilik</p><h3 className="mt-1 text-lg font-semibold tracking-tight">{item.name}</h3>
                        {item.shortDescription && <p className="mt-2 text-sm leading-6 text-black/60">{item.shortDescription}</p>}
                        {item.websiteUrl && (
                          <a href={item.websiteUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#DA291C] hover:text-black">
                            Web sitesini ziyaret et
                            <ExternalLink className="h-4 w-4" />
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#DA291C]">İçerik hazırlanıyor</p>
            <h2 className="mt-4 text-2xl font-bold">Marka bilgileri yakında burada olacak.</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-black/55">Yayınlanan temsilcilik kayıtları bu alanda otomatik olarak görüntülenecek.</p>
          </div>
        )}
      </div>
    </main>
  );
}
