"use client";
import { useT } from "@/lib/i18n/client";

import React from "react";
import type { CustomProductType } from "@/lib/custom-products/types";
import { Check, ImageIcon } from "lucide-react";

type Props = {
  types: CustomProductType[];
  selectedIds: string[];
  onToggle: (id: string) => void;
};

export function ProductTypeGrid({ types, selectedIds, onToggle }: Props) {
  const trText = useT();

  const selected = new Set(selectedIds);

  return (
    <div className="grid grid-cols-2 gap-3">
      {types.map((t) => {
        const isSelected = selected.has(t.id);

        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onToggle(t.id)}
            aria-pressed={isSelected}
            className={`group relative overflow-hidden border transition-colors
              ${isSelected
                ? "border-[#DA291C] bg-[#DA291C]/5"
                : "border-[#E1E4E7] bg-white hover:border-[#DA291C]"}
            `}
          >
            {/* Seçildi İkonu (Sağ Üst) */}
            {isSelected && (
              <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#DA291C] text-white flex items-center justify-center shadow-lg animate-in zoom-in duration-200">
                <Check className="w-5 h-5" />
              </div>
            )}

            {/* Görsel */}
            <div className="relative w-full overflow-hidden bg-white">
              <div className="aspect-[4/3] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t.imageUrl ? <img src={t.imageUrl} alt={t.title} className="h-full w-full object-contain p-[10%] bg-white" loading="lazy" draggable={false} /> : <div className="flex h-full items-center justify-center text-[#69717A]"><ImageIcon className="h-8 w-8" aria-label={trText("Görsel mevcut değil")} /></div>}
                <div className={`absolute inset-0 transition-colors duration-300 ${isSelected ? "bg-[#DA291C]/5" : "bg-transparent group-hover:bg-white/5"}`} />
              </div>
            </div>

            {/* Başlık + Buton */}
            <div className="p-4 md:p-5 flex flex-col items-center">
              <div className={`text-sm font-semibold mb-4 transition-colors ${isSelected ? "text-[#DA291C]" : "text-[#151A20]"}`}>
                {t.title}
              </div>

              <div
                className={`w-full min-h-11 py-2.5 text-center text-[13px] font-semibold transition-all duration-300
                  ${isSelected
                    ? "bg-[#DA291C] text-white "
                    : "bg-[#F3F4F5] text-[#151A20] group-hover:bg-[#DA291C]/5"}
                `}
              >
                {isSelected ? trText("Seçildi") : trText("Seç")}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
