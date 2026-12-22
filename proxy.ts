import {NextRequest,NextResponse} from "next/server";
import {chooseLocale,isLocale,LOCALE_COOKIE,localePath,stripLocale} from "@/lib/i18n/locale";
export function proxy(request: NextRequest){
  const {pathname}=request.nextUrl;
  const prefix=pathname.split("/")[1];
  const locale=isLocale(prefix)?prefix:"tr";
  const headers=new Headers(request.headers);
  headers.set("x-kesio-locale",locale);
  // Explicit and shared deep URLs always resolve in their requested language.
  if(isLocale(prefix)){
    if(prefix==="tr") {const to=request.nextUrl.clone();to.pathname=stripLocale(pathname);const response=NextResponse.redirect(to,307);response.cookies.set(LOCALE_COOKIE,"tr",{path:"/",sameSite:"lax",maxAge:31536000,secure:request.nextUrl.protocol==="https:"});response.headers.set("Cache-Control","private, no-store");return response;}
    return NextResponse.next({request:{headers}});
  }
  // Only a human's initial root document navigation may auto-select language.
  const agent=request.headers.get("user-agent")||"";
  const documentRequest=request.method==="GET" && (request.headers.get("accept")||"").includes("text/html") && !request.headers.has("next-router-prefetch") && !request.headers.has("rsc") && !/prefetch/i.test((request.headers.get("purpose")||"")+" "+(request.headers.get("sec-purpose")||"")) && !/bot|crawl|spider|slurp|headless/i.test(agent);
  if(pathname==="/" && documentRequest){
    const chosen=request.cookies.get(LOCALE_COOKIE)?.value;
    const country=process.env.VERCEL==="1"?request.headers.get("x-vercel-ip-country"):null;
    const preferred=isLocale(chosen)?chosen:chooseLocale(request.headers.get("accept-language")||"",country);
    if(preferred!=="tr"){const to=request.nextUrl.clone();to.pathname=localePath("/",preferred);const response=NextResponse.redirect(to,307);response.headers.set("Cache-Control","private, no-store");return response;}
  }
  return NextResponse.next({request:{headers}});
}
export const config={matcher:["/((?!api|backend|_next|.*\\..*).*)"]};
