import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export async function generateMetadata(){return translatedMetadata({ title: "Gizlilik Politikası", alternates: { canonical: "/privacy-policy" } },"/privacy-policy");}

export default function PrivacyPolicyPage() {
  return <StaticPage slug="privacy-policy" fallbackTitle="Gizlilik Politikası" />;
}
