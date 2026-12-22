import Link from "@/lib/i18n/client";
import {getT} from "@/lib/i18n/server";
export default async function NotFound(){const t=await getT();return <main className="mx-auto max-w-7xl px-5 py-20"><h1 className="text-4xl font-semibold">{t("Sayfa bulunamadı")}</h1><Link href="/" className="mt-6 inline-flex min-h-12 items-center bg-[#DA291C] px-5 py-3 font-bold text-white">{t("Anasayfaya dön")}</Link></main>}
