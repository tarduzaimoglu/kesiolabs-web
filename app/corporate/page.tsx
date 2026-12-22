import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export async function generateMetadata(){return translatedMetadata({ title: "Kurumsal", alternates: { canonical: "/corporate" } },"/corporate");}

export default function CorporatePage() {
  return <StaticPage slug="corporate" fallbackTitle="Kurumsal" />;
}
