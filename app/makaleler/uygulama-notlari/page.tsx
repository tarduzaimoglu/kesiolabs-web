import {translatedMetadata} from "@/lib/i18n/server";
import { getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import ArticleListing from "@/components/articles/ArticleListing";
export async function generateMetadata(){return translatedMetadata({ title: "Uygulama Notları", description: "Kesiolabs teknik uygulama notları.", alternates: { canonical: "/makaleler/uygulama-notlari" } },"/makaleler/uygulama-notlari");}
export default async function Page() {
  const t = await getT();
 return <ArticleListing type="application-note" title={t("Uygulama Notları")} intro={t("Üretim süreçleri ve uygulama senaryoları için teknik bilgi notları.")} />; }
