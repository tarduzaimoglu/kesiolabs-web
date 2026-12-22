"use client";
import { useT } from "@/lib/i18n/client";

import Link, { LanguageSelector } from "@/lib/i18n/client";
import { stripLocale } from "@/lib/i18n/locale";
import Image from "next/image";
import { COMPANY_INSTAGRAM, COMPANY_LINKEDIN } from "@/lib/social";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Instagram, Linkedin, Mail, Phone } from "lucide-react";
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
  const t = useT();

  const pathname = stripLocale(usePathname());
  const [compact, setCompact] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const home = pathname === "/";
  const overHero = home && !compact;
  const [desktopMenu, setDesktopMenu] = useState<MenuName>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuName>(null);
  const rootRef = useRef<HTMLElement>(null);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    let acceptedY = Math.max(0, window.scrollY);
    setCompact(acceptedY > 50);
    setHeaderHidden(false);
    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      setCompact(y > 50);
      if (y <= 100) {
        acceptedY = y;
        setHeaderHidden(false);
        return;
      }
      if (Math.abs(y - acceptedY) < 10) return;
      const goingDown = y > acceptedY;
      acceptedY = y;
      const keyboardFocus = rootRef.current?.querySelector(":focus-visible");
      if (!goingDown || mobileDialogRef.current?.open || keyboardFocus) {
        setHeaderHidden(false);
        return;
      }
      setDesktopMenu(null);
      setHeaderHidden(true);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pathname]);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (!mobileOpen) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = () => { if (desktop.matches) setMobileOpen(false); };
    const closeOnHistory = () => setMobileOpen(false);
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("popstate", closeOnHistory);
    window.addEventListener("hashchange", closeOnHistory);
    return () => {
      document.body.style.overflow = oldOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("popstate", closeOnHistory);
      window.removeEventListener("hashchange", closeOnHistory);
      if (dialog.open) dialog.close();
    };
  }, [mobileOpen]);

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setDesktopMenu(null);
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const trigger = rootRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"][aria-controls$="-menu"]');
        if (trigger) {
          event.preventDefault();
          setDesktopMenu(null);
          trigger.focus({ preventScroll: true });
        }
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => { document.removeEventListener("mousedown", closeOutside); document.removeEventListener("keydown", closeEscape); };
  }, []);

  const closeDropdownOnBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDesktopMenu(null);
  };

  const active = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  const linkClass = (href: string) => `nav-link relative whitespace-nowrap px-1 py-3 text-sm font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA291C] focus-visible:ring-offset-4 ${active(href) ? "nav-link-active" : ""}`;

  return (
    <header ref={rootRef} onFocusCapture={() => setHeaderHidden(false)} onClick={(event) => { if ((event.target as Element).closest("a")) { setDesktopMenu(null); setMobileOpen(false); } }} data-hidden={headerHidden && !mobileOpen ? "true" : "false"} data-home={home ? "true" : "false"} data-compact={compact ? "true" : "false"} data-over-hero={overHero ? "true" : "false"} className="site-header sticky top-0 z-[100]">
      <div className="site-header-shell">
      <div className="site-header-utility hidden xl:block" inert={compact} aria-hidden={compact || undefined}><div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 text-xs"><span>{t("Endüstriyel teknoloji · Tasarım · Üretim")}</span><div className="flex items-center gap-6"><a href="tel:+905465868005" className="inline-flex items-center gap-2 hover:underline"><Phone className="h-3.5 w-3.5 text-[#EF756C]"/>0546 586 80 05</a><a href="mailto:info@kesiolabs.com" className="inline-flex items-center gap-2 hover:underline"><Mail className="h-3.5 w-3.5 text-[#EF756C]"/>info@kesiolabs.com</a><a href={COMPANY_LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="KesioLabs LinkedIn" className="inline-flex h-9 w-9 items-center justify-center hover:opacity-75"><Linkedin className="h-4 w-4"/></a><a href={COMPANY_INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="KesioLabs Instagram" className="inline-flex h-9 w-9 items-center justify-center hover:opacity-75"><Instagram className="h-4 w-4"/></a></div></div></div>
      <div className="site-header-nav mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="site-brand relative block shrink-0" aria-label={t("KesioLabs ana sayfa")}>
          <Image src="/kesiolabs-official-logo.png" alt="KesioLabs" width={2172} height={724} sizes="(min-width:1280px) 220px,(min-width:640px) 190px,164px" priority className="site-logo-light absolute inset-0 h-full w-full object-contain" />
          <Image src="/kesiolabs-official-logo-dark.png" alt="" aria-hidden="true" width={2098} height={310} sizes="(min-width:1280px) 214px,(min-width:640px) 184px,158px" priority className="site-logo-dark absolute inset-0 m-auto h-full w-[96.6%] object-contain" />
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label={t("Ana navigasyon")}>
          <Link className={linkClass("/")} href="/" aria-current={active("/") ? "page" : undefined}>{t("Anasayfa")}</Link>
          <Link className={linkClass("/about")} href="/about" aria-current={active("/about") ? "page" : undefined}>{t("Hakkımızda")}</Link>
          <div className="relative" onBlur={closeDropdownOnBlur}>
            <button type="button" className={`${linkClass("/products")} inline-flex items-center gap-1.5`} aria-expanded={desktopMenu === "products"} aria-controls="products-menu" onClick={() => setDesktopMenu(desktopMenu === "products" ? null : "products")}>{t("Ürünler")}<ChevronDown className={`h-4 w-4 transition-transform ${desktopMenu === "products" ? "rotate-180" : ""}`} /></button>
            {desktopMenu === "products" && (
              <div id="products-menu" className="absolute left-1/2 top-full mt-3 w-[min(760px,80vw)] -translate-x-1/2 nav-panel text-[#151A20] rounded-md border border-[#E1E4E7] bg-white p-3 shadow-[0_18px_40px_rgba(21,26,32,0.12)]">
                <div className="flex items-center justify-between border-b border-black/10 px-3 pb-3">
                  <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#DA291C]">{t("Ürün kataloğu")}</p><p className="mt-1 text-sm text-black/60">{t("Kategorilere göre üretim çözümlerini inceleyin.")}</p></div>
                  <Link href="/products" className="rounded-lg bg-[#DA291C] px-4 py-2 text-sm font-bold text-white hover:bg-black">{t("Tüm ürünler")}</Link>
                </div>
                {categories.length ? <div className="grid grid-cols-2 gap-1 pt-3">{categories.map((category) => <Link key={category.key} href={`/products?category=${encodeURIComponent(category.key)}`} className="rounded-xl p-3 hover:bg-black/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DA291C]"><span className="block text-sm font-bold">{category.label}</span>{category.description && <span className="mt-1 block line-clamp-2 text-xs leading-5 text-black/55">{category.description}</span>}</Link>)}</div> : <Link href="/products" className="mt-3 block rounded-xl bg-black/[0.03] p-4 text-sm font-semibold">{t("Ürünler sayfasına git")}</Link>}
              </div>
            )}
          </div>
          <div className="relative" onBlur={closeDropdownOnBlur}>
            <button type="button" className={linkClass(pathname === "/custom-products" ? "/custom-products" : "/3d-uretim") + " inline-flex items-center gap-1.5"} aria-expanded={desktopMenu === "solutions"} aria-controls="solutions-menu" onClick={() => setDesktopMenu(desktopMenu === "solutions" ? null : "solutions")}>{t("Çözümler")}<ChevronDown className="h-4 w-4" /></button>
            {desktopMenu === "solutions" && <div id="solutions-menu" className="absolute left-0 top-full mt-2 nav-panel text-[#151A20] w-72 rounded-md border border-[#E1E4E7] bg-white p-2 shadow-[0_18px_40px_rgba(21,26,32,0.12)]">{solutionLinks.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="flex items-center justify-between border-b border-[#E1E4E7] px-4 py-3 text-sm font-semibold last:border-b-0 hover:bg-[#F3F4F5] hover:text-[#DA291C]">{t(item.label)}<ArrowUpRight className="h-4 w-4 text-[#DA291C]" /></Link>)}</div>}
          </div>
          <Link className={linkClass("/#uygulamalar")} href="/#uygulamalar">{t("Uygulamalar")}</Link>
          <Link className={linkClass("/temsilcilikler")} href="/temsilcilikler" aria-current={active("/temsilcilikler") ? "page" : undefined}>{t("İş Ortaklarımız")}</Link>
          <div className="relative" onBlur={closeDropdownOnBlur}>
            <button type="button" className={`${linkClass("/makaleler")} inline-flex items-center gap-1.5`} aria-expanded={desktopMenu === "articles"} aria-controls="articles-menu" onClick={() => setDesktopMenu(desktopMenu === "articles" ? null : "articles")}>{t("Bilgi Merkezi")}<ChevronDown className={`h-4 w-4 transition-transform ${desktopMenu === "articles" ? "rotate-180" : ""}`} /></button>
            {desktopMenu === "articles" && <div id="articles-menu" className="absolute right-0 top-full mt-3 nav-panel text-[#151A20] w-64 rounded-md border border-[#E1E4E7] bg-white p-2 shadow-[0_18px_40px_rgba(21,26,32,0.12)]">{articleLinks.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-black/[0.04] hover:text-[#DA291C]">{t(item.label)}</Link>)}</div>}
          </div>
          <Link className="inline-flex items-center gap-2 bg-[#DA291C] px-4 py-3 text-sm font-bold text-white hover:bg-[#B62418]" href="/contact">{t("Teklif iste")}<ArrowUpRight className="h-4 w-4" /></Link>
        </nav>
        <LanguageSelector />
        <button ref={mobileButtonRef} type="button" className="header-mobile-trigger mobile-toggle flex h-12 w-12 shrink-0 items-center justify-center rounded-full xl:hidden" onClick={() => { setDesktopMenu(null); setMobileSection(null); setMobileOpen(true); }} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" aria-label={t("Menüyü aç")}>
          <span className={"menu-mark " + (mobileOpen ? "is-open" : "")} aria-hidden="true"><span/><span/></span>
        </button>
      </div>
      </div>
      <dialog ref={mobileDialogRef} id="mobile-navigation" aria-labelledby="mobile-menu-title" onCancel={(event) => { event.preventDefault(); setMobileOpen(false); }} onClick={(event) => { if (event.target === event.currentTarget) setMobileOpen(false); }} className="mobile-menu-sheet fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[430px] overflow-hidden border-0 bg-white text-[#151A20] backdrop:bg-[#10151A]/50 xl:hidden">
        <div className="flex h-full min-h-0 flex-col">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E1E4E7] px-5 py-3">
            <Link href="/" className="flex min-w-0 items-center" aria-label={t("KesioLabs ana sayfa")}><Image src="/kesiolabs-official-logo.png" alt="KesioLabs" width={2172} height={724} sizes="156px" className="h-auto w-[156px] object-contain" /></Link>
            <button ref={closeButtonRef} type="button" onClick={() => {setMobileOpen(false);requestAnimationFrame(() => mobileButtonRef.current?.focus({preventScroll:true}));}} className="mobile-toggle flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3F4F5]" aria-label={t("Menüyü kapat")}><span className="menu-mark is-open" aria-hidden="true"><span/><span/></span></button>
          </div>
          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5" aria-label={t("Mobil navigasyon")}>
            <p id="mobile-menu-title" className="sr-only">{t("Menü")}</p>
            <div className="space-y-1">
              <Link href="/" aria-current={active("/") ? "page" : undefined} className={"mobile-nav-row " + (active("/") ? "mobile-nav-active" : "")}>{t("Ana sayfa")}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>
              <Link href="/about" aria-current={active("/about") ? "page" : undefined} className={"mobile-nav-row " + (active("/about") ? "mobile-nav-active" : "")}>{t("Hakkımızda")}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>
              <button type="button" onClick={() => setMobileSection(mobileSection === "products" ? null : "products")} className="mobile-nav-row w-full text-left" aria-controls="mobile-products" aria-expanded={mobileSection === "products"}>{t("Ürünler")}<ChevronDown className={"h-5 w-5 shrink-0 transition-transform " + (mobileSection === "products" ? "rotate-180 text-[#DA291C]" : "")}/></button>
              {mobileSection === "products" && <div id="mobile-products" className="mobile-subnav"><Link href="/products" className="mobile-subnav-link font-semibold text-[#DA291C]">{t("Tüm ürünler")}<ArrowUpRight className="h-4 w-4"/></Link>{categories.map(category => <Link key={category.key} href={"/products?category=" + encodeURIComponent(category.key)} className="mobile-subnav-link">{category.label}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>)}</div>}
              <button type="button" onClick={() => setMobileSection(mobileSection === "solutions" ? null : "solutions")} className="mobile-nav-row w-full text-left" aria-controls="mobile-solutions" aria-expanded={mobileSection === "solutions"}>{t("Çözümler")}<ChevronDown className={"h-5 w-5 shrink-0 transition-transform " + (mobileSection === "solutions" ? "rotate-180 text-[#DA291C]" : "")}/></button>
              {mobileSection === "solutions" && <div id="mobile-solutions" className="mobile-subnav">{solutionLinks.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="mobile-subnav-link">{t(item.label)}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>)}</div>}
              <Link href="/#uygulamalar" className="mobile-nav-row">{t("Uygulamalar")}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>
              <Link href="/temsilcilikler" aria-current={active("/temsilcilikler") ? "page" : undefined} className={"mobile-nav-row " + (active("/temsilcilikler") ? "mobile-nav-active" : "")}>{t("İş ortaklarımız")}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>
              <button type="button" onClick={() => setMobileSection(mobileSection === "articles" ? null : "articles")} className="mobile-nav-row w-full text-left" aria-controls="mobile-articles" aria-expanded={mobileSection === "articles"}>{t("Bilgi merkezi")}<ChevronDown className={"h-5 w-5 shrink-0 transition-transform " + (mobileSection === "articles" ? "rotate-180 text-[#DA291C]" : "")}/></button>
              {mobileSection === "articles" && <div id="mobile-articles" className="mobile-subnav">{articleLinks.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="mobile-subnav-link">{t(item.label)}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>)}</div>}
            </div>
          </nav>
          <div className="shrink-0 border-t border-[#E1E4E7] bg-[#F3F4F5] px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Link href="/contact" className="editorial-action flex min-h-12 items-center justify-between gap-3 bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B62418]">{t("İletişim / Teklif iste")}<ArrowUpRight className="h-4 w-4 shrink-0"/></Link>
            <a href="mailto:info@kesiolabs.com" className="mt-2 flex min-h-11 items-center justify-center gap-2 break-all text-xs text-[#5B626A]"><Mail className="h-4 w-4 shrink-0"/>info@kesiolabs.com</a><a href={COMPANY_LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 text-xs font-semibold" aria-label="KesioLabs LinkedIn"><Linkedin className="h-4 w-4"/>LinkedIn</a><a href={COMPANY_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 text-xs font-semibold" aria-label="KesioLabs Instagram"><Instagram className="h-4 w-4"/>Instagram</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
