import {getLocale} from "@/lib/i18n/server";
import {localePath} from "@/lib/i18n/locale";
import { permanentRedirect } from "next/navigation";
export default async function BlogRedirect() { permanentRedirect(localePath("/makaleler",await getLocale())); }
