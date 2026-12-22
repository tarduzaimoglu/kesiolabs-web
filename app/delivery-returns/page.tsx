import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";

export async function generateMetadata(){return translatedMetadata({ title: "Teslimat ve İade", alternates: { canonical: "/delivery-returns" } },"/delivery-returns");}

export default function DeliveryReturnsPage() {
  return <StaticPage slug="delivery-returns" fallbackTitle="Teslimat & İade" />;
}
