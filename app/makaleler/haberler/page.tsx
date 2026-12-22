import {translatedMetadata} from "@/lib/i18n/server";
import { getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import ArticleListing from "@/components/articles/ArticleListing";
export async function generateMetadata(){return translatedMetadata({ title: "Haberler", description: "Kesiolabs haberleri ve gelişmeleri.", alternates: { canonical: "/makaleler/haberler" } },"/makaleler/haberler");}
export default async function Page() {
  const t = await getT();
 return <ArticleListing type="news" title={t("Haberler")} intro={t("Kesiolabs ve endüstriyel teknoloji dünyasından güncel gelişmeler.")} />; }
