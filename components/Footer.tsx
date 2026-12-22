import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const address = "Acıbadem Mahallesi, Akçaağaç Sokak No: 8 Üsküdar, İstanbul";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#10151A] text-white">
      <div className="mx-auto grid max-w-7xl gap-7 px-5 py-10 min-[390px]:grid-cols-2 sm:px-8 md:gap-9 md:py-12 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-2xl font-black italic tracking-[-0.045em]">KESIO<span className="text-[#DA291C]">LABS</span></Link>
          <p className="mt-5 text-sm leading-7 text-[#B7B7B7]">Endüstriyel ekipman, ürün geliştirme, dijital üretim ve projeye özel çözümler.</p>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">İletişim</h2>
          <div className="mt-5 space-y-4 text-sm text-[#B7B7B7]">
            <a className="flex gap-3 hover:text-white" href="tel:+905465868005"><Phone className="h-4 w-4 text-[#DA291C]" />0546 586 80 05</a>
            <a className="flex gap-3 hover:text-white" href="mailto:info@kesiolabs.com"><Mail className="h-4 w-4 shrink-0 text-[#DA291C]" /><span className="min-w-0 break-all">info@kesiolabs.com</span></a>
            <a className="flex gap-3 leading-6 hover:text-white" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#DA291C]" />{address}</a>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Çözümler</h2>
          <div className="mt-5 grid gap-3 text-sm text-[#B7B7B7]">
            <Link href="/products" className="hover:text-white">Teknik ekipman</Link><Link href="/3d-uretim?mode=design" className="hover:text-white">Endüstriyel tasarım</Link><Link href="/3d-uretim" className="hover:text-white">3D baskı ve prototipleme</Link><Link href="/custom-products" className="hover:text-white">Projeye özel üretim</Link><Link href="/#uygulamalar" className="hover:text-white">Uygulama alanları</Link>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Kurumsal</h2>
          <div className="mt-5 grid gap-3 text-sm text-[#B7B7B7]">
            <Link href="/about" className="hover:text-white">Hakkımızda</Link><Link href="/temsilcilikler" className="hover:text-white">İş Ortaklarımız</Link><Link href="/makaleler" className="hover:text-white">Bilgi merkezi</Link><Link href="/privacy-policy" className="hover:text-white">Gizlilik Politikası</Link><Link href="/delivery-returns" className="hover:text-white">Teslimat ve İade</Link><Link href="/faq" className="hover:text-white">Sık Sorulan Sorular</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 px-6 py-5 text-center text-xs text-[#B7B7B7]">© 2026 Kesiolabs. Tüm hakları saklıdır.</div>
    </footer>
  );
}
