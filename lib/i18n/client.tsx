"use client";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import NextLink from "next/link";
import {localePath,stripLocale,LOCALE_COOKIE,type Locale} from "./locale";
import {translate} from "./dictionary";
const LocaleContext=createContext<Locale>("tr");
export function LocaleProvider({locale,children}:{locale:Locale,children:React.ReactNode}){return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>}
export function useLocale(){return useContext(LocaleContext);}
export function useT(){const locale=useLocale();return (value:string|null|undefined)=>typeof value==="string"?translate(locale,value):""}
export function Text({children}:{children:string|number|null|undefined}){const t=useT();return <>{typeof children==="string"?t(children):children}</>}
export default function Link(props:React.ComponentProps<typeof NextLink>){const locale=useLocale();return <NextLink {...props} href={typeof props.href==="string"?localePath(props.href,locale):props.href}/>}
const languages = [
  { value: "tr", code: "TR", name: "Türkçe" },
  { value: "en", code: "EN", name: "English" },
  { value: "de", code: "DE", name: "Deutsch" },
] as const;

function changeLanguage(chosen: Locale) {
  document.cookie = LOCALE_COOKIE + "=" + chosen + "; Path=/; Max-Age=31536000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
  location.assign(localePath(stripLocale(location.pathname) + location.search + location.hash, chosen));
}

function LanguageFlag({ locale }: { locale: Locale }) {
  // SVGs are local and decorative; every control also has a textual language label.
  const common = { className: "mobile-language-flag", "aria-hidden": true as const, focusable: false as const, viewBox: "0 0 30 20", preserveAspectRatio: "none" };
  if (locale === "tr") return <svg {...common}>
    <path fill="#E30A17" d="M0 0h30v20H0z" />
    <circle cx="10.2" cy="10" r="5.4" fill="#fff" /><circle cx="11.6" cy="10" r="4.3" fill="#E30A17" />
    <path fill="#fff" d="M18.1 6.9l.92 2.12 2.3.19-1.74 1.5.53 2.25-2.01-1.2-1.99 1.2.52-2.25-1.74-1.5 2.3-.19z" />
  </svg>;
  if (locale === "de") return <svg {...common}>
    <path fill="#161616" d="M0 0h30v6.67H0z" /><path fill="#DD0000" d="M0 6.67h30v6.66H0z" /><path fill="#FFCE00" d="M0 13.33h30V20H0z" />
  </svg>;
  return <svg {...common}>
    <path fill="#012169" d="M0 0h30v20H0z" />
    <path stroke="#fff" strokeWidth="4" d="M0 0l30 20M30 0L0 20" />
    <path stroke="#C8102E" strokeWidth="1.6" d="M0 0l15 10 15 10M30 0L15 10 0 20" />
    <path stroke="#fff" strokeWidth="6" d="M15 0v20M0 10h30" />
    <path stroke="#C8102E" strokeWidth="3.6" d="M15 0v20M0 10h30" />
  </svg>;
}

export function LanguageSelector() {
  const locale = useLocale();
  const t = useT();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const firstFocus = useRef(0);
  const menuId = useId();
  const currentIndex = languages.findIndex(language => language.value === locale);
  const current = languages[currentIndex] ?? languages[0];

  const focusItem = (index: number) => {
    const items = menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]');
    if (items?.length) items[(index + items.length) % items.length]?.focus({ preventScroll: true });
  };
  const show = (index = currentIndex) => {
    firstFocus.current = Math.max(0, index);
    if (open) focusItem(firstFocus.current);
    else setOpen(true);
  };
  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    const items = menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]');
    items?.[firstFocus.current]?.focus({ preventScroll: true });

    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const resized = () => { if (desktop.matches) setOpen(false); };
    const startY = window.scrollY;
    const scrolled = () => { if (Math.abs(window.scrollY - startY) > 20) setOpen(false); };

    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", scrolled, { passive: true });
    desktop.addEventListener("change", resized);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", scrolled);
      desktop.removeEventListener("change", resized);
    };
  }, [open]);

  return <>
    <select aria-label={t("Dil seçin")} value={locale} onChange={event => changeLanguage(event.currentTarget.value as Locale)} className="language-selector hidden min-h-11 min-w-12 rounded border border-current/25 bg-transparent px-2 text-xs font-bold xl:block">
      {languages.map(language => <option key={language.value} value={language.value} lang={language.value}>{language.code}</option>)}
    </select>
    <div ref={root} className="mobile-language relative shrink-0 xl:hidden" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
    }}>
      <button ref={trigger} type="button" className="mobile-language-trigger" aria-label={t("Dil seçin") + ": " + current.name} aria-haspopup="menu" aria-expanded={open} aria-controls={menuId}
        onClick={() => open ? close(true) : show()}
        onKeyDown={event => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            show(event.key === "ArrowDown" ? 0 : languages.length - 1);
          }
        }}>
        <LanguageFlag locale={locale} />
        <span>{current.code}</span>
        <ChevronDown className="mobile-language-chevron" aria-hidden="true" />
      </button>
      <div ref={menu} id={menuId} role="menu" aria-label={t("Dil seçin")} hidden={!open} className="mobile-language-panel"
        onKeyDown={event => {
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]'));
          const activeIndex = items.indexOf(document.activeElement as HTMLButtonElement);
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            close(true);
          } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
            event.preventDefault();
            focusItem(event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : activeIndex + (event.key === "ArrowDown" ? 1 : -1));
          } else if (event.key === "Tab") {
            // Let the browser move focus in its normal tab order before closing.
            window.setTimeout(() => setOpen(false), 0);
          }
        }}>
        {languages.map(language => <button key={language.value} type="button" role="menuitemradio" aria-checked={locale === language.value} tabIndex={-1} lang={language.value} className="mobile-language-option"
          onClick={() => { if (language.value === locale) close(true); else changeLanguage(language.value); }}>
          <LanguageFlag locale={language.value} />
          <span className="mobile-language-name">{language.name}</span>
          {locale === language.value ? <Check aria-hidden="true" className="mobile-language-check" /> : <span className="mobile-language-option-code">{language.code}</span>}
        </button>)}
      </div>
    </div>
  </>;
}
