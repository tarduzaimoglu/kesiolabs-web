import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";

export async function generateMetadata(){return translatedMetadata({
  title: "İletişim",
  description: "Teknik ürün, üretim ve proje ihtiyaçlarınız için Kesiolabs ile iletişime geçin.",
  alternates: { canonical: "/contact" },
},"/contact");}

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
