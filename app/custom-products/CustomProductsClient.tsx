"use client";
import { useT } from "@/lib/i18n/client";

import Link from "@/lib/i18n/client";
import React, { useMemo, useRef, useState } from "react";
import { QuoteForm } from "@/components/custom-products/QuoteForm";
import { ProductTypeGrid } from "@/components/custom-products/ProductTypeGrid";
import type { CustomProductType } from "@/lib/custom-products/types";
import Logo3DPreview from "@/components/custom-products/Logo3DPreview";
import { UploadCloud, FileImage, X } from "lucide-react";

function formatBytes(bytes: number) {
  if (!bytes) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  const val = bytes / Math.pow(k, i);
  return `${val.toFixed(val >= 10 || i === 0 ? 0 : 1)} ${sizes[i]}`;
}

function fileExt(name: string) {
  const idx = name.lastIndexOf(".");
  return idx >= 0 ? name.slice(idx + 1).toUpperCase() : "";
}

export default function CustomProductsClient({ types }: { types: CustomProductType[] }) {
  const t = useT();

  const fileInput = useRef<HTMLInputElement>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedTypeIds, setSelectedTypeIds] = useState<string[]>([]);

  const selectedTypes = useMemo(() => {
    const set = new Set(selectedTypeIds);
    return types.filter((t) => set.has(t.id));
  }, [selectedTypeIds, types]);

  const toggleType = (id: string) => {
    setSelectedTypeIds((prev) => {
      const set = new Set(prev);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      return Array.from(set);
    });
  };

  const acceptFile = (f: File | null | undefined) => {
    if (!f) return;

    const okTypes = ["image/png", "image/jpeg", "application/pdf"];
    if (!okTypes.includes(f.type)) {
      alert(t("Lütfen PNG, JPG veya PDF yükleyin."));
      return;
    }

    const maxMb = 4;
    if (f.size > maxMb * 1024 * 1024) {
      alert(`Dosya çok büyük. Lütfen ${maxMb}MB altı yükleyin.`);
      return;
    }

    setLogoFile(f);
  };

  return (
    <main className="bg-[#F3F4F5] text-[#151A20]">
      <section className="bg-[#151A20] px-5 py-10 text-white sm:px-8 md:py-14"><div className="mx-auto max-w-6xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EF756C]">{t("Projeye özel üretim")}</p><h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">{t("Markanıza özel ürünler geliştirelim.")}</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">{t("Kurumsal ihtiyaçlarınıza göre özel ürün ve üretim seçeneklerini değerlendirelim.")}</p></div></section>
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-8 md:py-10">
        {types.length === 0 ? (
          <section className="grid gap-5 border border-[#E1E4E7] bg-white p-5 sm:p-7 md:grid-cols-[1fr_.65fr] md:items-center">
            <div><h2 className="text-xl font-semibold">{t("Projenizi doğrudan paylaşın")}</h2><p className="mt-3 max-w-lg text-sm leading-7 text-[#5B626A]">{t("Hazır ürün seçenekleri şu anda yayımlanmamış. İhtiyacınız olan ürün, tasarım veya üretim hakkında bize yazın; uygun seçenekleri birlikte değerlendirelim.")}</p><Link href="/contact?subject=Projeye%20%C3%B6zel%20%C3%BCretim" className="mt-5 inline-flex min-h-12 items-center bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B62418]">{t("Projenizi paylaşın")}</Link></div>
            <div className="grid grid-cols-2 gap-2" aria-label={t("Örnek ürün görselleri")}><img src="/custom-products/anahtarlik.png" alt={t("Örnek anahtarlık")} className="aspect-square w-full object-contain bg-white" loading="lazy"/><img src="/custom-products/organizer.png" alt={t("Örnek düzenleyici")} className="aspect-square w-full object-contain bg-white" loading="lazy"/></div>
          </section>
        ) : <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div className="min-w-0 self-start border border-[#E1E4E7] bg-white p-4 sm:p-6">
            <h2 className="text-xl font-semibold">{t("Ürün seçin")}</h2><p className="mt-2 text-sm leading-6 text-[#5B626A]">{t("Bir veya birden fazla seçenek belirleyin.")}</p>
            <div className="mt-4"><ProductTypeGrid types={types} selectedIds={selectedTypeIds} onToggle={toggleType}/></div>
            <details className="mt-5 border border-[#E1E4E7]"><summary className="min-h-12 cursor-pointer px-4 py-3 text-sm font-semibold">{t("Logo ekle (isteğe bağlı)")}</summary><div className="border-t border-[#E1E4E7] p-4">
              <div className={"flex flex-col items-center justify-center border border-dashed p-4 text-center " + (isDragging ? "border-[#DA291C] bg-[#DA291C]/5" : "border-[#D9DDE0] bg-[#F3F4F5]")} onDragEnter={e => {e.preventDefault();setIsDragging(true);}} onDragOver={e => {e.preventDefault();setIsDragging(true);}} onDragLeave={e => {e.preventDefault();setIsDragging(false);}} onDrop={e => {e.preventDefault();setIsDragging(false);acceptFile(e.dataTransfer.files?.[0]);}}>
                <UploadCloud className="h-7 w-7 text-[#DA291C]"/><p className="mt-2 text-sm font-semibold">{t("PNG, JPG veya PDF")}</p><p className="mt-1 text-xs leading-5 text-[#69717A]">{t("En fazla 4 MB. Şeffaf PNG önerilir.")}</p><button type="button" onClick={() => fileInput.current?.click()} className="mt-3 flex min-h-11 items-center bg-[#DA291C] px-4 py-2.5 text-sm font-semibold text-white">{t("Dosya seç")}</button><input ref={fileInput} type="file" accept=".png,.jpg,.jpeg,.pdf" className="hidden" onChange={event => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ""; acceptFile(file); }}/>
              </div>
              {logoFile && <div className="mt-4"><div className="flex items-center gap-3 border border-[#E1E4E7] p-3"><FileImage className="h-5 w-5 shrink-0 text-[#DA291C]"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{logoFile.name}</p><p className="text-xs text-[#69717A]">{fileExt(logoFile.name)} · {formatBytes(logoFile.size)}</p></div><button type="button" onClick={() => setLogoFile(null)} aria-label={t("Logoyu kaldır")} className="flex h-11 w-11 shrink-0 items-center justify-center text-[#DA291C]"><X className="h-5 w-5"/></button></div>{logoFile.type !== "application/pdf" ? <div className="mt-3 aspect-[4/3] overflow-hidden border border-[#E1E4E7] bg-[#F3F4F5]"><Logo3DPreview file={logoFile}/></div> : <p className="mt-3 text-xs text-[#5B626A]">{t("PDF talebinizle birlikte iletilir. PDF için 3D önizleme bulunmaz.")}</p>}</div>}
            </div></details>
          </div>
          <QuoteForm selectedTypes={selectedTypes} logoFile={logoFile}/>
        </div>}
      </div>
    </main>
  );
}
