"use client";
import { useT } from "@/lib/i18n/client";

import React, { useMemo, useState } from "react";
import Link from "@/lib/i18n/client";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

type CustomType = {
  id: string;
  title?: string;
  label?: string;
  imageUrl: string;
};

export function QuoteForm({
  selectedTypes,
  logoFile,
}: {
  selectedTypes: CustomType[];
  logoFile: File | null;
}) {
  const t = useT();

  const [accepted, setAccepted] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const selectedLabelText = useMemo(() => {
    if (!selectedTypes?.length) return t("Henüz ürün seçilmedi");
    return selectedTypes
      .map((x) => (x.title ?? x.label ?? "").trim())
      .filter(Boolean)
      .join(", ");
  }, [selectedTypes]);

  const canSend = accepted && selectedTypes.length > 0 && name.trim() && company.trim() && phone.trim() && email.trim() && !isSending;

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSend) return;
    setStatusMsg(null);
    setIsSending(true);

    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("company", company);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("note", note);
      fd.append("selectedTypes", selectedLabelText);
      if (logoFile) fd.append("logo", logoFile);

      const res = await fetch("/api/custom-products/quote", {
        method: "POST",
        body: fd,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok) {
        throw new Error(data?.message || t("Mail gönderilemedi."));
      }

      setStatusMsg("SUCCESS");
    } catch (e: unknown) {
      setStatusMsg(e instanceof Error ? e.message : t("Bir hata oluştu."));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-w-0 self-start border border-[#E1E4E7] bg-white p-4 sm:p-6">

      <div className="text-xl font-semibold text-[#151A20] mb-5">{t("Teklif talebi")}</div>

      {statusMsg === "SUCCESS" ? (
        <div className="flex flex-col items-center justify-center py-10 text-center animate-in fade-in zoom-in duration-500">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-semibold text-[#151A20] mb-2">{t("Talebiniz Alındı!")}</h3>
          <p className="text-[#69717A]">{t("Üretim ekibimiz en kısa sürede sizinle iletişime geçecektir.")}</p>
        </div>
      ) : (
        <>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#5B626A] block mb-2">{t("Seçilen Ürün Türleri")}</label>
              <div className={` border px-4 py-3 text-sm transition-colors ${selectedTypes.length > 0 ? "border-[#DA291C]/20 bg-[#DA291C]/5 text-[#151A20]" : "border-[#D9DDE0] bg-[#F3F4F5] text-[#69717A]"}`}>
                {selectedLabelText}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="quote-name" className="text-sm font-semibold block mb-2 text-[#151A20]">{t("Adınız Soyadınız")}</label>
                <input required id="quote-name" type="text" autoComplete="name"
                  className="h-12 w-full  border border-[#D9DDE0] bg-[#F3F4F5] px-4 text-sm text-[#151A20] placeholder:text-[#69717A] focus:border-[#DA291C] focus:ring-1 focus:ring-[#DA291C] outline-none transition-all"
                  placeholder={t("Örn: Ahmet Yılmaz")}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="quote-company" className="text-sm font-semibold block mb-2 text-[#151A20]">{t("Firma Adı")}</label>
                <input required id="quote-company" type="text" autoComplete="organization"
                  className="h-12 w-full  border border-[#D9DDE0] bg-[#F3F4F5] px-4 text-sm text-[#151A20] placeholder:text-[#69717A] focus:border-[#DA291C] focus:ring-1 focus:ring-[#DA291C] outline-none transition-all"
                  placeholder={t("Örn: KesioLabs")}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="quote-phone" className="text-sm font-semibold block mb-2 text-[#151A20]">{t("Telefon Numarası")}</label>
                <input required id="quote-phone" type="tel" autoComplete="tel"
                  className="h-12 w-full  border border-[#D9DDE0] bg-[#F3F4F5] px-4 text-sm text-[#151A20] placeholder:text-[#69717A] focus:border-[#DA291C] focus:ring-1 focus:ring-[#DA291C] outline-none transition-all"
                  placeholder="05XX XXX XX XX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="quote-email" className="text-sm font-semibold block mb-2 text-[#151A20]">{t("E-Posta Adresi")}</label>
                <input required id="quote-email" type="email" autoComplete="email"
                  className="h-12 w-full  border border-[#D9DDE0] bg-[#F3F4F5] px-4 text-sm text-[#151A20] placeholder:text-[#69717A] focus:border-[#DA291C] focus:ring-1 focus:ring-[#DA291C] outline-none transition-all"
                  placeholder="ornek@firma.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-[#69717A] block mb-2 uppercase tracking-wider">{t("Ek Notlarınız (Opsiyonel)")}</label>
              <textarea
                className="min-h-20 w-full  border border-[#D9DDE0] bg-[#F3F4F5] px-4 py-3 text-sm text-[#151A20] placeholder:text-[#69717A] focus:border-[#DA291C] focus:ring-1 focus:ring-[#DA291C] outline-none transition-all resize-y"
                placeholder={t("Özel isteklerinizi veya projeniz hakkındaki detayları buraya yazabilirsiniz...")}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <label className="flex items-start gap-3 text-sm text-[#69717A] cursor-pointer group">
              <div className="relative flex items-center justify-center mt-0.5">
                <input
                  type="checkbox"
                  required
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="peer appearance-none w-5 h-5 border border-[#D9DDE0] bg-white checked:bg-[#DA291C] checked:border-[#DA291C] transition-all cursor-pointer"
                />
                <CheckCircle2 className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
              </div>
              <span className="group-hover:text-[#5B626A] transition-colors">
                {t("Paylaştığım bilgilerin,")}{" "}<Link href="/privacy-policy" className="underline text-[#DA291C]">{t("Gizlilik Politikası")}</Link>{" "}{t("kapsamında fiyat teklifi oluşturulması amacıyla işlenmesini kabul ediyorum.").trim()}
              </span>
            </label>

            {statusMsg && statusMsg !== "SUCCESS" && (
              <div className="flex items-center gap-2 text-sm text-[#DA291C] bg-[#DA291C]/5 border border-[#DA291C]/20 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {t(statusMsg)}
              </div>
            )}

            <button
              type="submit"
              disabled={!canSend}
              className={`w-full md:w-auto mt-4 h-14  px-8 text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300
                ${canSend
                  ? "bg-[#DA291C] text-white hover:bg-[#B62418]"
                  : "bg-[#F3F4F5] text-[#69717A] border border-[#D9DDE0] cursor-not-allowed"}
              `}
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{t("Gönderiliyor...")}</>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {t("Teklif İsteyin")}
                </>
              )}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
