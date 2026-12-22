import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";
import UretimTalebiClient from "@/components/quote/UretimTalebiClient";

export async function generateMetadata(){return translatedMetadata({
  title: "3D Üretim",
  description: "Hazır STL modelinizi veya tasarım desteği ihtiyacınızı Kesiolabs teknik değerlendirmesine gönderin.",
  alternates: { canonical: "/3d-uretim" },
  openGraph: { title: "KesioLabs | 3D Üretim", description: "3D baskı, prototipleme, tasarım ve proje özelinde üretim talepleri.", url: "/3d-uretim", type: "website" },
},"/3d-uretim");}

export default async function UretimPage({ searchParams }: { searchParams: Promise<{ mode?: string | string[] }> }) {
  const { mode } = await searchParams;
  const preview = process.env.VERCEL_ENV === "preview" || process.env.KESIO_PREVIEW === "1";
  return <UretimTalebiClient key={mode === "design" ? "design" : "model"} initialMode={mode === "design" ? "design" : "model"} preview={preview} />;
}
