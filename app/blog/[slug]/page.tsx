import {getLocale} from "@/lib/i18n/server";
import {localePath} from "@/lib/i18n/locale";
import { permanentRedirect } from "next/navigation";
export default async function BlogArticleRedirect({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; permanentRedirect(localePath(`/makaleler/${encodeURIComponent(slug)}`,await getLocale())); }
