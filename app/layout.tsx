import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";

// ✅ Senin header/footer dosyaların nerede ise burayı ona göre ayarla:
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getCatalogCategories } from "@/lib/strapi";

export const metadata = {
  metadataBase: new URL("https://www.kesiolabs.com"),
  title: { default: "KesioLabs | Anasayfa", template: "KesioLabs | %s" },
  description: "Dijital üretim, 3D baskı ve endüstriyel teknoloji çözümleri.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const preview = process.env.VERCEL_ENV === "preview" || process.env.KESIO_PREVIEW === "1";
  const categories = await getCatalogCategories().catch(() => []);
  return (
    <html lang="tr" data-preview={preview ? "true" : undefined}>
      <head>
        <meta name="color-scheme" content="light" />
        <meta name="theme-color" content="#ffffff" />
      </head>

      <body>
        <a href="#main-content" className="skip-to-content">Ana içeriğe geç</a>
        <CartProvider>
          {preview && <p role="status" className="bg-[#B91C1C] px-4 py-2 text-center text-xs font-semibold leading-5 text-white">ÖNİZLEME · Değişiklikler canlıda değildir. Formlar ve üretim/sepet WhatsApp işlemleri kapalıdır. Diğer iletişim bağlantıları gerçek adreslere gider.</p>}
          <Header categories={categories} />
          <div id="main-content" tabIndex={-1} className="main-content-target">{children}</div>
          <Footer />
        </CartProvider>
        {!preview && <Analytics />}
      </body>
    </html>
  );
}
