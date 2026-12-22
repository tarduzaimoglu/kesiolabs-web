"use client";

import dynamic from "next/dynamic";
import { FormEvent, useCallback, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, DraftingCompass, Loader2, MessageCircle, Package, Send } from "lucide-react";
import UploadCard from "./UploadCard";
import { UploadErrors } from "./errors";
import { MATERIALS, type MaterialKey } from "@/lib/quote/constants";
import { buildWhatsAppUrl } from "@/lib/quote/whatsapp";

const StlScene = dynamic(() => import("./stl/StlScene"), { ssr: false });

const COLORS = ["#000000", "#ffffff", "#ef4444", "#f59e0b", "#2563eb", "#7c3aed", "#14b8a6", "#ec4899", "#22c55e", "#a3a3a3"];
const inputClass = "w-full border border-[#D9DDE0] bg-white px-4 py-3 text-sm text-[#151A20] outline-none placeholder:text-[#69717A] focus:border-[#DA291C] disabled:opacity-50";

type Mode = "model" | "design";
type Analysis = {
  metrics: { volumeMM3: number; saMM2: number; sahMM2: number };
  bounds: { width: number; height: number; depth: number };
};

function colorName(value: string) {
  if (value === "#000000") return "Siyah";
  if (value === "#ffffff") return "Beyaz";
  return value.toUpperCase();
}

export default function UretimTalebiClient({ initialMode = "model", preview = false }: { initialMode?: Mode; preview?: boolean }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [material, setMaterial] = useState<MaterialKey>("PLA");
  const [colorHex, setColorHex] = useState("#000000");
  const [infillPct, setInfillPct] = useState(20);
  const [qty, setQty] = useState(1);
  const [projectType, setProjectType] = useState("Yeni ürün / parça tasarımı");
  const [projectDescription, setProjectDescription] = useState("");
  const [approximateDimensions, setApproximateDimensions] = useState("");
  const [materialExpectation, setMaterialExpectation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error" | "preview">("idle");

  const clearFile = useCallback(() => {
    setFileUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    setFileName(null);
    setAnalysis(null);
  }, []);

  const handleAnalysis = useCallback((result: Analysis) => {
    setErrorCode(null);
    setAnalysis(result);
  }, []);

  const solidWeight = analysis ? (analysis.metrics.volumeMM3 / 1000) * MATERIALS[material].density : null;
  const dimensions = analysis
    ? `${analysis.bounds.width.toFixed(1)} × ${analysis.bounds.depth.toFixed(1)} × ${analysis.bounds.height.toFixed(1)} mm`
    : null;

  const technicalSummary = useMemo(() => {
    if (mode === "design") {
      return [
        "Kesiolabs 3D üretim tasarım desteği talebi",
        `Proje türü: ${projectType}`,
        `Açıklama: ${projectDescription || "Görüşme sırasında paylaşılacak"}`,
        `Yaklaşık ölçüler: ${approximateDimensions || "Belirtilmedi"}`,
        `Adet: ${qty}`,
        `Malzeme beklentisi: ${materialExpectation || "Teknik değerlendirmeye bırakıldı"}`,
        "Üretim süresi teknik inceleme sonrasında paylaşılır.",
      ].join("\n");
    }

    return [
      "Kesiolabs 3D üretim talebi",
      `Dosya: ${fileName || "Henüz seçilmedi"}`,
      fileName ? "STL dosyası bu formla gönderilmez; dosyayı ayrıca iletmek gerekir." : "STL dosyası seçilmedi; dosya eki yok.",
      `Model ölçüleri: ${dimensions || "Analiz bekleniyor"}`,
      `Yaklaşık katı model ağırlığı: ${solidWeight ? `${solidWeight.toFixed(1)} g` : "Analiz bekleniyor"}`,
      `Malzeme: ${material}`,
      `Renk: ${colorName(colorHex)}`,
      `İç doluluk: %${infillPct}`,
      `Adet: ${qty}`,
      `Proje notu: ${projectDescription || "Belirtilmedi"}`,
      "Üretim süresi teknik inceleme sonrasında paylaşılır.",
    ].join("\n");
  }, [approximateDimensions, colorHex, dimensions, fileName, infillPct, material, materialExpectation, mode, projectDescription, projectType, qty, solidWeight]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(`Merhaba,\n\n${technicalSummary}`), [technicalSummary]);

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    setFormStatus("idle");
    const fields = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          subject: mode === "model" ? "3D üretim talebi" : "Tasarım ve modelleme desteği talebi",
          message: `${technicalSummary}\n\nİletişim notu: ${String(fields.get("contactNote") || "Belirtilmedi")}`,
        }),
      });
      if (response.status === 403) { setFormStatus("preview"); return; }
      if (!response.ok) throw new Error("REQUEST_FAILED");
      setFormStatus("success");
      form.reset();
    } catch {
      setFormStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F3F4F5] text-[#151A20]">
      <section className="border-b border-[#E1E4E7] bg-white px-5 py-10 text-[#151A20] sm:px-8 md:py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DA291C]">Dijital üretim · Tasarım desteği</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">{mode === "model" ? "3D üretim talebinizi paylaşın." : "Tasarım ihtiyacınızı anlatın."}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#5B626A] sm:text-base">{mode === "model" ? "Modelinizi teknik açıdan inceleyip uygun üretim yöntemi, süre ve teklifi belirleyelim." : "Kullanım amacınızı paylaşın; tasarım ve üretim gereksinimlerini birlikte değerlendirelim."}</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-8 md:py-10">
        <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Üretim talebi türü">
          <button id="mode-model" type="button" aria-controls="request-panel" aria-pressed={mode === "model"} onClick={() => setMode("model")} className={mode === "model" ? "flex min-h-14 items-center justify-between gap-3 border-2 border-[#DA291C] bg-white px-4 py-3 text-left text-sm font-bold text-[#DA291C]" : "flex min-h-14 items-center justify-between gap-3 border border-[#D9DDE0] bg-white px-4 py-3 text-left text-sm font-semibold"}><span>Modelim hazır<br/><span className="text-xs font-normal text-[#69717A]">STL dosyam var</span></span><Package className="h-5 w-5 shrink-0" /></button>
          <button id="mode-design" type="button" aria-controls="request-panel" aria-pressed={mode === "design"} onClick={() => setMode("design")} className={mode === "design" ? "flex min-h-14 items-center justify-between gap-3 border-2 border-[#DA291C] bg-white px-4 py-3 text-left text-sm font-bold text-[#DA291C]" : "flex min-h-14 items-center justify-between gap-3 border border-[#D9DDE0] bg-white px-4 py-3 text-left text-sm font-semibold"}><span>Tasarım desteğine ihtiyacım var<br/><span className="text-xs font-normal text-[#69717A]">Fikrimi veya projemi anlatayım</span></span><DraftingCompass className="h-5 w-5 shrink-0" /></button>
        </div>
        <form id="request-panel" aria-labelledby={mode === "model" ? "mode-model" : "mode-design"} onSubmit={submitRequest} className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
          <div className="min-w-0 self-start border border-[#E1E4E7] bg-white p-4 sm:p-6">
            {mode === "model" ? <>
              <h2 className="text-xl font-semibold">Model ve üretim bilgileri</h2>
              <p className="mt-2 text-sm leading-6 text-[#5B626A]">Dosyanızı seçin ve varsa üretim beklentilerinizi ekleyin.</p>
              <div className="mt-5"><UploadCard onFileAccepted={(file) => { clearFile(); setFileUrl(URL.createObjectURL(file)); setFileName(file.name); }} onClear={clearFile} fileName={fileName} errorCode={errorCode} setErrorCode={setErrorCode} /></div>
              {errorCode && <div role="alert" className="mt-4 flex gap-3 border border-[#DA291C]/30 bg-[#DA291C]/5 p-3 text-sm"><AlertCircle className="h-5 w-5 shrink-0 text-[#DA291C]" /><div><p className="font-semibold">{UploadErrors[errorCode]?.title ?? UploadErrors.UNKNOWN.title}</p><p className="mt-1 text-[#5B626A]">{UploadErrors[errorCode]?.message ?? UploadErrors.UNKNOWN.message}</p></div></div>}
              {fileUrl && <div className="mt-4 border border-[#E1E4E7]"><div className="flex items-center justify-between gap-2 border-b border-[#E1E4E7] px-3 py-2"><h3 className="text-sm font-semibold">3D model önizleme</h3><span className="text-xs text-[#69717A]">Yerel analiz</span></div><div className="relative aspect-[4/3] bg-[#F3F4F5]"><StlScene fileUrl={fileUrl} colorHex={colorHex} onAnalysis={handleAnalysis} onError={setErrorCode} /></div>{analysis && <p className="px-3 py-2 text-xs leading-5 text-[#5B626A]">{dimensions} · Yaklaşık katı model ağırlığı: {solidWeight?.toFixed(1)} g</p>}</div>}
              <p className="mt-3 text-xs leading-5 text-[#5B626A]">STL dosyası tarayıcınızda kalır; talep formu ve WhatsApp yalnızca dosya adını ve teknik özeti iletir. STL dosyasını WhatsApp mesajınıza ayrıca ekleyin.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr]"><label className="text-sm font-semibold">Adet<input type="number" min={1} value={qty} onChange={(event) => setQty(Math.max(1, Number(event.target.value || 1)))} className={inputClass + " mt-2"} /></label><label className="text-sm font-semibold">Malzeme<select value={material} onChange={(event) => setMaterial(event.target.value as MaterialKey)} className={inputClass + " mt-2"}>{Object.keys(MATERIALS).map(key => <option key={key}>{key}</option>)}</select></label></div>
              <details className="mt-4 border border-[#E1E4E7]"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-semibold">İsteğe bağlı üretim detayları <ChevronDown className="h-4 w-4" /></summary><div className="space-y-4 border-t border-[#E1E4E7] p-4"><p className="text-xs text-[#5B626A]">Mevcut ayarlar: {colorName(colorHex)} · %{infillPct} doluluk</p><div><p className="text-sm font-semibold">Renk</p><div className="mt-2 flex flex-wrap gap-2">{COLORS.map(color => <button key={color} type="button" aria-label={"Renk " + colorName(color)} aria-pressed={colorHex === color} onClick={() => setColorHex(color)} className={"h-11 w-11 rounded-full border border-[#D9DDE0] " + (colorHex === color ? "ring-2 ring-[#DA291C] ring-offset-2" : "")} style={{backgroundColor: color}} />)}</div></div><label className="block text-sm font-semibold"><span className="flex justify-between">İç doluluk <span>%{infillPct}</span></span><input type="range" min={10} max={50} step={5} value={infillPct} onChange={(event) => setInfillPct(Number(event.target.value))} className="mt-3 w-full accent-[#DA291C]"/></label><label className="block text-sm font-semibold">Proje notu<textarea value={projectDescription} onChange={(event) => setProjectDescription(event.target.value)} className={inputClass + " mt-2 min-h-24 resize-y"} placeholder="Kullanım amacı veya özel beklentiler"/></label></div></details>
            </> : <>
              <h2 className="text-xl font-semibold">Projenizi anlatın</h2><p className="mt-2 text-sm leading-6 text-[#5B626A]">Hazır çizim olmasa da tasarım ihtiyacınızı anlatabilirsiniz.</p>
              <label className="mt-5 block text-sm font-semibold">Proje açıklaması<textarea required value={projectDescription} onChange={(event) => setProjectDescription(event.target.value)} className={inputClass + " mt-2 min-h-32 resize-y"} placeholder="Parçanın kullanım amacı ve beklentileriniz"/></label>
              <div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Proje türü<select value={projectType} onChange={(event) => setProjectType(event.target.value)} className={inputClass + " mt-2"}>{["Yeni ürün / parça tasarımı","Mevcut parçanın modellenmesi","Prototip geliştirme","Kalıp / model odaklı üretim","Diğer"].map(type => <option key={type}>{type}</option>)}</select></label><label className="text-sm font-semibold">Adet<input type="number" min={1} value={qty} onChange={(event) => setQty(Math.max(1, Number(event.target.value || 1)))} className={inputClass + " mt-2"} /></label></div>
              <details className="mt-4 border border-[#E1E4E7]"><summary className="flex min-h-12 list-none cursor-pointer items-center justify-between gap-2 px-4 py-3 text-sm font-semibold">İsteğe bağlı ölçü ve malzeme <ChevronDown className="h-4 w-4"/></summary><div className="grid gap-4 border-t border-[#E1E4E7] p-4"><label className="text-sm font-semibold">Yaklaşık ölçüler<input value={approximateDimensions} onChange={(event) => setApproximateDimensions(event.target.value)} className={inputClass + " mt-2"} placeholder="Örn. 120 × 80 × 30 mm"/></label><label className="text-sm font-semibold">Malzeme beklentisi<input value={materialExpectation} onChange={(event) => setMaterialExpectation(event.target.value)} className={inputClass+" mt-2"} placeholder="Bilmiyorsanız boş bırakın"/></label></div></details>
            </>}
          </div>
          <div className="min-w-0 self-start border border-[#E1E4E7] bg-white p-4 sm:p-6">
            <h2 className="text-xl font-semibold">İletişim bilgileriniz</h2><p className="mt-2 text-sm leading-6 text-[#5B626A]">Talebinizi inceleyip sizinle iletişime geçelim.</p>
            <div className="mt-5 grid gap-4"><label className="text-sm font-semibold">Ad soyad<input required name="name" autoComplete="name" className={inputClass + " mt-2"}/></label><label className="text-sm font-semibold">E-posta<input required type="email" name="email" autoComplete="email" className={inputClass + " mt-2"}/></label><label className="text-sm font-semibold">Ek iletişim notu (isteğe bağlı)<textarea name="contactNote" className={inputClass + " mt-2 min-h-20 resize-y"}/></label></div>
            <details className="mt-4 border border-[#E1E4E7]"><summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-semibold">Gönderilecek teknik özet <ChevronDown className="h-4 w-4"/></summary><pre className="whitespace-pre-wrap break-words border-t border-[#E1E4E7] p-4 text-xs leading-6 text-[#5B626A]">{technicalSummary}</pre></details>
            {formStatus === "success" && <p role="status" className="mt-4 flex items-center gap-2 text-sm"><CheckCircle2 className="h-5 w-5 text-[#DA291C]"/>Talebiniz teknik değerlendirme için iletildi.</p>}
            {formStatus === "preview" && <p role="status" className="mt-4 text-sm text-[#DA291C]">Önizleme modunda mesaj gönderilmedi.</p>}
            {formStatus === "error" && <p role="alert" className="mt-4 flex items-center gap-2 text-sm text-[#DA291C]"><AlertCircle className="h-5 w-5"/>Talep gönderilemedi. Lütfen tekrar deneyin.</p>}
            <button type="submit" disabled={submitting} className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B62418] disabled:opacity-50">{submitting ? <Loader2 className="h-4 w-4 animate-spin"/> : <Send className="h-4 w-4"/>}{submitting ? "Gönderiliyor" : "Talebi gönder"}</button>
            {preview ? <p className="mt-4 text-center text-xs text-[#69717A]">WhatsApp önizleme modunda kapalıdır.</p> : <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex min-h-12 items-center justify-center gap-2 border border-[#D9DDE0] text-sm font-semibold hover:border-[#DA291C]"><MessageCircle className="h-4 w-4"/>WhatsApp ile ilet</a>}
          </div>
        </form>
      </div>
    </main>
  );
}
