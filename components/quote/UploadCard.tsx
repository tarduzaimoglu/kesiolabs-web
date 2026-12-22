"use client";
import { useT } from "@/lib/i18n/client";

import { useCallback, useRef, useState } from "react";
import { MAX_FILE_BYTES } from "@/lib/quote/constants";
import { UploadCloud, FileBox, X } from "lucide-react";

type Props = {
  onFileAccepted: (file: File) => void;
  onClear: () => void;
  fileName: string | null;
  errorCode: string | null;
  setErrorCode: (c: string | null) => void;
  onPickStart?: () => void;
  onPickEnd?: () => void;
};

export default function UploadCard({
  onFileAccepted,
  onClear,
  fileName,
  setErrorCode,
  onPickStart,
  onPickEnd,
}: Props) {
  const t = useT();

  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const validate = useCallback((file: File) => {
    const name = file.name.toLowerCase();
    if (!name.endsWith(".stl")) return "UNSUPPORTED_FORMAT";
    if (file.size > MAX_FILE_BYTES) return "FILE_TOO_LARGE";
    return null;
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      const err = validate(file);
      if (err) {
        setErrorCode(err);
        return;
      }
      setErrorCode(null);
      onFileAccepted(file);
    },
    [onFileAccepted, setErrorCode, validate]
  );

  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-[#151A20]">{t("STL Yükleme")}</h2>
          <p className="text-xs text-[#69717A] mt-1">{t("Sadece")}{" "}<strong className="text-[#151A20]">.STL</strong>{" "}{t("formatı · Maksimum 50 MB")}</p>
        </div>
        <div className="w-9 h-9 shrink-0 bg-[#F3F4F5] flex items-center justify-center border border-[#E1E4E7]">
          <FileBox className="w-5 h-5 text-[#DA291C]" />
        </div>
      </div>

      <div
        className={`border border-dashed p-4 sm:p-5 transition-all duration-300 flex flex-col items-center justify-center text-center
          ${isDragging ? "border-[#DA291C] bg-[#DA291C]/5" : "border-[#D9DDE0] bg-[#F3F4F5] hover:border-[#DA291C]"}
        `}
        onDragEnter={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
      >
        <UploadCloud className={`w-7 h-7 mb-2 transition-colors ${isDragging ? "text-[#DA291C]" : "text-[#69717A]"}`} />
        
        <p className="text-sm font-semibold text-[#151A20] mb-1">{t("STL dosyanızı buraya sürükleyin")}</p>
        <p className="text-xs text-[#69717A] mb-3">{t("veya bilgisayarınızdan seçin")}</p>

        <button
          type="button"
          className="min-h-11 bg-[#DA291C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B62418] transition-colors"
          onPointerDown={() => onPickStart?.()}
          onClick={() => inputRef.current?.click()}
        >{t("Dosya Seç")}</button>

        <input
          ref={inputRef}
          type="file"
          accept=".stl"
          className="hidden"
          onChange={(e) => {
            const f = e.currentTarget.files?.[0];
            e.currentTarget.value = "";
            onPickEnd?.();
            if (f) handleFile(f);
          }}
        />

        {fileName && (
          <div className="mt-6 w-full bg-white border border-[#E1E4E7] px-4 py-3 text-left text-sm flex items-center justify-between gap-3 animate-in fade-in zoom-in duration-300">
            <span className="truncate font-medium text-[#151A20]">{fileName}</span>
            <button
              type="button"
              className="min-h-11 min-w-11 flex items-center justify-center bg-[#DA291C]/5 text-[#DA291C] hover:bg-[#DA291C]/10 transition-colors shrink-0"
              onClick={() => { onClear(); setErrorCode(null); }}
              title={t("Kaldır")}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
