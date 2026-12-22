import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export async function generateMetadata(){return translatedMetadata({ title: "Sık Sorulan Sorular", alternates: { canonical: "/faq" } },"/faq");}

export default function FAQPage() {
  return <StaticPage slug="faq" fallbackTitle="Sık Sorulan Sorular" />;
}
