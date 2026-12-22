"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import type { CatalogCategory } from "@/lib/strapi";

type MenuName = "products" | "solutions" | "articles" | null;
const solutionLinks = [
  { label: "Teknik ekipman", href: "/products" },
  { label: "Endüstriyel tasarım", href: "/3d-uretim?mode=design" },
  { label: "3D baskı ve prototipleme", href: "/3d-uretim" },
  { label: "Projeye özel üretim", href: "/custom-products" },
];
const articleLinks = [
  { label: "Tüm Makaleler", href: "/makaleler" },
  { label: "Haberler", href: "/makaleler/haberler" },
  { label: "Uygulama Notları", href: "/makaleler/uygulama-notlari" },
];

export default function Header({ categories = [] }: { categories?: CatalogCategory[] }) {
  const pathname = usePathname();
  const [desktopMenu, setDesktopMenu] = useState<MenuName>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuName>(null);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setDesktopMenu(null);
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setDesktopMenu(null); setMobileOpen(false); }
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => { document.removeEventListener("mousedown", closeOutside); document.removeEventListener("keydown", closeEscape); };
  }, []);

  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const linkClass = (href: string) => `px-1 py-3 text-sm font-semibold tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA291C] focus-visible:ring-offset-4 ${active(href) ? "text-[#DA291C]" : "text-black hover:text-[#DA291C]"}`;

  return (
    <header ref={rootRef} onClick={(event) => { if ((event.target as Element).closest("a")) { setDesktopMenu(null); setMobileOpen(false); } }} className="sticky top-0 z-[100] border-b border-[#E1E4E7] bg-white text-[#151A20] shadow-sm">
      <div className="hidden border-b border-white/10 bg-[#151A20] text-white/80 xl:block"><div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs"><span>Endüstriyel teknoloji · Tasarım · Üretim</span><div className="flex items-center gap-6"><a href="tel:+905465868005" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-3.5 w-3.5 text-[#EF756C]"/>0546 586 80 05</a><a href="mailto:info@kesiolabs.com" className="inline-flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5 text-[#EF756C]"/>info@kesiolabs.com</a></div></div></div>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex h-[76px] shrink-0 items-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA291C]" aria-label="Kesiolabs ana sayfa">
          <Image src="/kesiolabs-official-logo.png" alt="Kesiolabs" width={2172} height={724} priority className="h-auto w-[164px] object-contain sm:w-[190px] xl:w-[205px]" />
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Ana navigasyon">
          <Link className={linkClass("/")} href="/">Anasayfa</Link>
          <Link className={linkClass("/about")} href="/about">Hakkımızda</Link>
          <div className="relative">
            <button type="button" className={`${linkClass("/products")} inline-flex items-center gap-1.5`} aria-expanded={desktopMenu === "products"} aria-controls="products-menu" onClick={() => setDesktopMenu(desktopMenu === "products" ? null : "products")}>Ürünler <ChevronDown className={`h-4 w-4 transition-transform ${desktopMenu === "products" ? "rotate-180" : ""}`} /></button>
            {desktopMenu === "products" && (
              <div id="products-menu" className="absolute left-1/2 top-full mt-3 w-[min(760px,80vw)] -translate-x-1/2 rounded-2xl border border-black/10 bg-white p-3 shadow-[0_24px_70px_rgba(0,0,0,0.16)]">
                <div className="flex items-center justify-between border-b border-black/10 px-3 pb-3">
                  <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">Ürün kataloğu</p><p className="mt-1 text-sm text-black/60">Kategorilere göre üretim çözümlerini inceleyin.</p></div>
                  <Link href="/products" className="rounded-lg bg-[#DA291C] px-4 py-2 text-sm font-bold text-white hover:bg-black">Tüm ürünler</Link>
                </div>
                {categories.length ? <div className="grid grid-cols-2 gap-1 pt-3">{categories.map((category) => <Link key={category.key} href={`/products?category=${encodeURIComponent(category.key)}`} className="rounded-xl p-3 hover:bg-black/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA291C]"><span className="block text-sm font-bold">{category.label}</span>{category.description && <span className="mt-1 block line-clamp-2 text-xs leading-5 text-black/55">{category.description}</span>}</Link>)}</div> : <Link href="/products" className="mt-3 block rounded-xl bg-black/[0.03] p-4 text-sm font-semibold">Ürünler sayfasına git</Link>}
              </div>
            )}
          </div>
          <div className="relative">
            <button type="button" className={linkClass(pathname === "/custom-products" ? "/custom-products" : "/3d-uretim") + " inline-flex items-center gap-1.5"} aria-expanded={desktopMenu === "solutions"} aria-controls="solutions-menu" onClick={() => setDesktopMenu(desktopMenu === "solutions" ? null : "solutions")}>Çözümler <ChevronDown className="h-4 w-4" /></button>
            {desktopMenu === "solutions" && <div id="solutions-menu" className="absolute left-0 top-full mt-2 w-72 border border-[#E1E4E7] bg-white p-2 shadow-xl">{solutionLinks.map(item => <Link key={item.href} href={item.href} className="flex items-center justify-between border-b border-[#E1E4E7] px-4 py-3 text-sm font-semibold last:border-b-0 hover:bg-[#F3F4F5] hover:text-[#DA291C]">{item.label}<ArrowUpRight className="h-4 w-4 text-[#DA291C]" /></Link>)}</div>}
          </div>
          <Link className={linkClass("/#uygulamalar")} href="/#uygulamalar">Uygulamalar</Link>
          <Link className={linkClass("/temsilcilikler")} href="/temsilcilikler">İş Ortaklarımız</Link>
          <div className="relative">
            <button type="button" className={`${linkClass("/makaleler")} inline-flex items-center gap-1.5`} aria-expanded={desktopMenu === "articles"} aria-controls="articles-menu" onClick={() => setDesktopMenu(desktopMenu === "articles" ? null : "articles")}>Bilgi Merkezi <ChevronDown className={`h-4 w-4 transition-transform ${desktopMenu === "articles" ? "rotate-180" : ""}`} /></button>
            {desktopMenu === "articles" && <div id="articles-menu" className="absolute right-0 top-full mt-3 w-64 rounded-2xl border border-black/10 bg-white p-2 shadow-[0_24px_70px_rgba(0,0,0,0.16)]">{articleLinks.map((item) => <Link key={item.href} href={item.href} className="block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-black/[0.04] hover:text-[#DA291C]">{item.label}</Link>)}</div>}
          </div>
          <Link className="inline-flex items-center gap-2 bg-[#DA291C] px-4 py-3 text-sm font-bold text-white hover:bg-[#B62418]" href="/contact">Teklif iste <ArrowUpRight className="h-4 w-4" /></Link>
        </nav>
        <button type="button" className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-black/15 xl:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}>{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-black/10 bg-white px-5 py-5 xl:hidden" aria-label="Mobil navigasyon">
          <div className="mx-auto flex max-w-xl flex-col">
            <Link href="/" className="border-b border-black/10 py-4 font-semibold">Anasayfa</Link><Link href="/about" className="border-b border-black/10 py-4 font-semibold">Hakkımızda</Link>
            <button type="button" onClick={() => setMobileSection(mobileSection === "products" ? null : "products")} className="flex items-center justify-between border-b border-black/10 py-4 text-left font-semibold" aria-expanded={mobileSection === "products"}>Ürünler <ChevronDown className={`h-4 w-4 ${mobileSection === "products" ? "rotate-180" : ""}`} /></button>
            {mobileSection === "products" && <div className="border-b border-black/10 bg-black/[0.025] px-4 py-2"><Link href="/products" className="block py-3 font-bold text-[#DA291C]">Tüm ürünler</Link>{categories.map((category) => <Link key={category.key} href={`/products?category=${encodeURIComponent(category.key)}`} className="block py-3 text-sm font-medium">{category.label}</Link>)}</div>}
            <button type="button" onClick={() => setMobileSection(mobileSection === "solutions" ? null : "solutions")} className="flex items-center justify-between border-b border-black/10 py-4 text-left font-semibold" aria-expanded={mobileSection === "solutions"}>Çözümler <ChevronDown className="h-4 w-4" /></button>
            {mobileSection === "solutions" && <div className="border-b border-black/10 bg-[#F3F4F5] px-4 py-2">{solutionLinks.map(item => <Link key={item.href} href={item.href} className="block py-3 text-sm font-semibold">{item.label}</Link>)}</div>}
            <Link href="/#uygulamalar" className="border-b border-black/10 py-4 font-semibold">Uygulamalar</Link>
            <Link href="/temsilcilikler" className="border-b border-black/10 py-4 font-semibold">İş Ortaklarımız</Link>
            <button type="button" onClick={() => setMobileSection(mobileSection === "articles" ? null : "articles")} className="flex items-center justify-between border-b border-black/10 py-4 text-left font-semibold" aria-expanded={mobileSection === "articles"}>Bilgi Merkezi <ChevronDown className={`h-4 w-4 ${mobileSection === "articles" ? "rotate-180" : ""}`} /></button>
            {mobileSection === "articles" && <div className="border-b border-black/10 bg-black/[0.025] px-4 py-2">{articleLinks.map((item) => <Link key={item.href} href={item.href} className="block py-3 text-sm font-medium">{item.label}</Link>)}</div>}
            <Link href="/contact" className="mt-4 inline-flex items-center justify-between bg-[#DA291C] px-4 py-4 font-semibold text-white">İletişim / Teklif iste <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
