import {translatedMetadata} from "@/lib/i18n/server";
import type { Metadata } from "next";

export async function generateMetadata(){return translatedMetadata({
  title: "Sepet",
  alternates: { canonical: "/cart" },
},"/cart");}

export default function CartLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
