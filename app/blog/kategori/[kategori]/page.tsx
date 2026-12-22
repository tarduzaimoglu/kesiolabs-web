import {getLocale} from "@/lib/i18n/server";
import {localePath} from "@/lib/i18n/locale";
import { permanentRedirect } from "next/navigation";
export default async function BlogCategoryRedirect({ params }: { params: Promise<{ kategori: string }> }) { const { kategori } = await params; permanentRedirect(localePath(`/makaleler?kategori=${encodeURIComponent(kategori)}`,await getLocale())); }
