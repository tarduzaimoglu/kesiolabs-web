import type { Metadata } from "next";
import CustomProductsClient from "./CustomProductsClient";
import { getCustomProductTypes } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Firmanıza Özel Ürünler",
  description: "Kurumsal ihtiyaçlarınıza özel ürün geliştirme ve üretim çözümleri için teklif alın.",
  alternates: { canonical: "/custom-products" },
};

export default async function CustomProductsPage() {
  // ✅ Strapi'den çek
  const typesFromStrapi = await getCustomProductTypes();

  // ✅ UI komponentlerinin beklediği shape'e çevir
  const types = typesFromStrapi.map((t) => ({
    id: t.slug,
    title: t.title,
    imageUrl: t.imageUrl || t.image || "",
  }));

  return <CustomProductsClient types={types} />;
}
