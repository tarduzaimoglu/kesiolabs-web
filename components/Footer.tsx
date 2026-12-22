import { getT } from "@/lib/i18n/server";
import Link from "@/lib/i18n/client";
import Image from "next/image";
import { COMPANY_INSTAGRAM, COMPANY_LINKEDIN } from "@/lib/social";
import { ArrowUpRight, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const address = "Acıbadem Mahallesi, Akçaağaç Sokak No: 8 Üsküdar, İstanbul";
const solutions = [
  ["Teknik ekipman", "/products"],
  ["Endüstriyel tasarım", "/3d-uretim?mode=design"],
  ["3D baskı ve prototipleme", "/3d-uretim"],
  ["Projeye özel üretim", "/custom-products"],
  ["Uygulama alanları", "/#uygulamalar"],
] as const;
const corporate = [
  ["Hakkımızda", "/about"],
  ["İş ortaklarımız", "/temsilcilikler"],
  ["Bilgi merkezi", "/makaleler"],
  ["Sık sorulan sorular", "/faq"],
] as const;

export default async function Footer() {
  const t = await getT();

  return (
    <footer className="bg-[#10151A] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-9 sm:px-8 sm:pt-14">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-[1.2fr_.9fr_.9fr_1.2fr] md:gap-x-7 lg:gap-x-10">
          <div className="col-span-2 min-w-0 md:col-span-1">
            <Link href="/" aria-label={t("KesioLabs ana sayfa")} className="inline-flex max-w-full items-center">
              <Image src="/kesiolabs-official-logo-dark.png" alt="KesioLabs" width={2098} height={310} sizes="(min-width:640px) 218px, 192px" className="h-auto w-[192px] max-w-full object-contain sm:w-[218px]" />
            </Link>
            <p className="mt-4 max-w-[38ch] text-sm leading-7 text-white/70">{t("Endüstriyel ekipman, ürün geliştirme, dijital üretim ve projeye özel çözümler.")}</p>
            <Link href="/contact" className="editorial-action mt-4 inline-flex min-h-11 items-center gap-2 border-b border-[#DA291C] text-sm font-semibold text-white hover:text-[#EF756C]">{t("Bizimle iletişime geçin")}<ArrowUpRight className="h-4 w-4 text-[#EF756C]"/></Link>
          </div>
          <nav className="min-w-0" aria-label={t("Alt menü çözümler")}>
            <h2 className="text-sm font-semibold tracking-tight text-white">{t("Çözümler")}</h2>
            <div className="mt-3 grid gap-1">
              {solutions.map(([name, href]) => <Link key={href} href={href} className="inline-flex min-h-11 md:min-h-9 items-center break-words py-1.5 text-sm leading-5 text-white/70 hover:text-white">{t(name)}</Link>)}
            </div>
          </nav>
          <nav className="min-w-0" aria-label={t("Alt menü kurumsal")}>
            <h2 className="text-sm font-semibold tracking-tight text-white">{t("Kurumsal")}</h2>
            <div className="mt-3 grid gap-1">
              {corporate.map(([name, href]) => <Link key={href} href={href} className="inline-flex min-h-11 md:min-h-9 items-center break-words py-1.5 text-sm leading-5 text-white/70 hover:text-white">{t(name)}</Link>)}
            </div>
          </nav>
          <div className="col-span-2 min-w-0 border-t border-white/12 pt-5 md:col-span-1 md:border-0 md:pt-0">
            <h2 className="text-sm font-semibold tracking-tight text-white">{t("İletişim")}</h2>
            <address className="mt-3 grid gap-2 not-italic text-sm leading-6 text-white/75">
              <a className="flex min-h-11 items-center gap-3 hover:text-white" href="tel:+905465868005"><Phone className="h-4 w-4 shrink-0 text-[#EF756C]"/>0546 586 80 05</a>
              <a className="flex min-h-11 items-center gap-3 hover:text-white" href="mailto:info@kesiolabs.com"><Mail className="h-4 w-4 shrink-0 text-[#EF756C]"/><span className="min-w-0 break-all">info@kesiolabs.com</span></a>
              <a className="flex min-h-11 items-start gap-3 py-2 hover:text-white" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address)} target="_blank" rel="noreferrer"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EF756C]"/><span className="min-w-0">{address}</span></a>
              <a className="flex min-h-11 items-center gap-3 hover:text-white" href={COMPANY_LINKEDIN} target="_blank" rel="noopener noreferrer"><Linkedin className="h-4 w-4 shrink-0 text-[#EF756C]"/>LinkedIn</a><a className="flex min-h-11 items-center gap-3 hover:text-white" href={COMPANY_INSTAGRAM} target="_blank" rel="noopener noreferrer"><Instagram className="h-4 w-4 shrink-0 text-[#EF756C]"/>Instagram</a>
            </address>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/12 py-5 text-xs leading-5 text-white/65 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("© 2026 KesioLabs. Tüm hakları saklıdır.")}</p>
          <nav aria-label={t("Yasal bilgiler")} className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center py-1 hover:text-white">{t("Gizlilik Politikası")}</Link>
            <Link href="/delivery-returns" className="inline-flex min-h-11 items-center py-1 hover:text-white">{t("Teslimat ve İade")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
