import {translatedMetadata} from "@/lib/i18n/server";
import { getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import ArticleListing from "@/components/articles/ArticleListing";
export async function generateMetadata(){return translatedMetadata({ title: "Makaleler", description: "Kesiolabs makaleleri, haberleri ve uygulama notları.", alternates: { canonical: "/makaleler" } },"/makaleler");}
export default async function Page() {
  const t = await getT();
 return <ArticleListing title={t("Makaleler")} intro={t("Dijital üretim, malzeme teknolojileri ve endüstriyel uygulamalara dair güncel içerikler.")} />; }
