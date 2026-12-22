export const LOCALES = ["tr","en","de"] as const;
export type Locale = typeof LOCALES[number];
export const DEFAULT_LOCALE: Locale = "tr";
export const LOCALE_COOKIE = "kesio_locale";
export function isLocale(value: unknown): value is Locale {return typeof value === "string" && (LOCALES as readonly string[]).includes(value);}
export function stripLocale(path: string) {return path.replace(/^\/(?:tr|en|de)(?=\/|$)/,"") || "/";}
export function localePath(path: string, locale: Locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const match=path.match(/^([^?#]*)([\s\S]*)$/);
  const clean=stripLocale(match?.[1] || "/"), suffix=match?.[2] || "";
  if (/^\/(?:api|backend|_next|editorial|representatives|categories|fonts)(?:\/|$)/.test(clean) || /\.[a-z0-9]+$/i.test(clean)) return path;
  return (locale==="tr"?clean:("/"+locale+(clean==="/"?"":clean)))+suffix;
}
export function chooseLocale(acceptLanguage: string, country: string | null): Locale {
  const supported=acceptLanguage.split(",").map(raw=>{const [tag,...opts]=raw.trim().split(";");const q=opts.find(x=>x.trim().startsWith("q="));return {base:tag.toLowerCase().split("-")[0],q:q?Number(q.trim().slice(2)):1};}).filter(x=>x.q>0&&isLocale(x.base)).sort((a,b)=>b.q-a.q);
  if(supported.length) return supported[0].base as Locale;
  if(country==="TR")return "tr";
  if(["DE","AT","CH"].includes(country||""))return "de";
  return "en";
}

export function productCount(locale:Locale,count:number){return new Intl.NumberFormat(locale).format(count)+" "+(locale==="tr"?"ürün":locale==="en"?(count===1?"product":"products"):(count===1?"Produkt":"Produkte"));}
