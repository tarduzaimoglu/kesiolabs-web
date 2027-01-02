import { getMediaUrl, type StrapiPost } from "@/lib/strapi";
import type { Locale } from "./i18n/locale";
import articleEn from "./i18n/articles-en.json";
import articleDe from "./i18n/articles-de.json";
import editorial from "./article-editorial.json";

// Display-only editorial covers for explicitly verified published posts.
// Match both slug and original source filename so future CMS changes win.
const coverOverrides: Record<string, { original: string; replacement: string }> = {
  "istanbulda-3d-baski-hizmetinde-uretilebilirlik-ve-teslim-sureci": { original: "20260720_istanbulda_3d_baski_hizmetinde_uretilebilirlik_ve_teslim_sureci_final_upscaled_60f9ceab99.jpg", replacement: "/editorial/articles/print-removal.webp" },
  "istanbul-odakli-3d-baski-hizmeti-prototipten-uretime-teknik-yaklasim": { original: "20260714_istanbul_odakli_3d_baski_hizmeti_prototipten_uretime_teknik_yaklasim_final_upscaled_3d66bca64c.jpg", replacement: "/editorial/articles/assembly.webp" },
  "cnc-isleme-merkezine-uygun-parca-tasarimi-uretilebilirlik-ve-prototip-eslemesi": {
    original: "20260718_cnc_isleme_merkezine_uygun_parca_tasarimi_uretilebilirlik_ve_prototip_eslemesi_final_upscaled_a3e1982ce6.jpg",
    replacement: "/editorial/articles/cnc-machining.webp",
  },
  "3d-baski-plastik-secimi-performans-uretilebilirlik-risk-yonetimi": {
    original: "20260714_3d_baski_plastik_secimi_performans_uretilebilirlik_risk_yonetimi_final_upscaled_38db2e256a.jpg",
    replacement: "/editorial/articles/filament-materials.webp",
  },
  "3d-modelleme-uretime-hazirlik-dosya-tolerans-baski-stratejisi": {
    original: "20260714_3d_modelleme_uretime_hazirlik_dosya_tolerans_baski_stratejisi_final_upscaled_c57858b783.jpg",
    replacement: "/editorial/articles/cad-modeling.webp",
  },
  "tersine-muhendislik-uygulamalari-teknik-kontrol": {
    original: "tasarim_final_upscaled_444f191df8.jpg",
    replacement: "/editorial/articles/reverse-engineering.webp",
  },
  "istanbul-merkezli-3d-baski-hizmeti-prototipten-uretime-gecis": {
    original: "20260716_istanbul_merkezli_3d_baski_hizmeti_prototipten_uretime_gecis_final_upscaled_f561ef9068.jpg",
    replacement: "/editorial/articles/prototype-batch.webp",
  },
  "3d-baski-makineleri-yontemleri-teknik-degerlendirme-sureci": {
    original: "20260712_3d_baski_makineleri_yontemleri_teknik_degerlendirme_sureci_final_upscaled_cfb95ee392.jpg",
    replacement: "/editorial/articles/printer-machinery.webp",
  },
  "3d-baski-ile-seri-uretim-oncesi-prototip-dogrulama": {
    original: "ueretim_final_upscaled_664b936b93.jpg",
    replacement: "/editorial/articles/functional-prototype.webp",
  },
};

export function getArticleCover(post: StrapiPost, locale:Locale="tr") {
  const src = getMediaUrl(post.coverImage);
  const filename = src?.split("?")[0].split("/").pop();
  const override = coverOverrides[post.slug];
  if (override && filename === override.original) {
    return { src: override.replacement, alt: (locale==="en"?"Illustrative image: ":locale==="de"?"Beispielbild: ":"Temsili görsel: ") + post.title, illustrative: true };
  }
  // Match scientific captions to the displayed asset, never to another article.
  const scientificCoverAlt: Record<string, Record<Locale, string>> = {
    "duplex-cast-microstructure.webp": { tr: "Dupleks çelikte östenit-ferrit mikroyapısı ve faz görüntü analizi", en: "Duplex cast steel austenite-ferrite microstructure and phase image analysis", de: "Austenit-Ferrit-Gefüge von Duplexstahlguss mit Phasenbildanalyse" },
    "modular-design-cover.webp": {
      tr: "Beş senaryoya göre ortak ürün mimarisi ve değişebilir modüllerin karşılaştırması",
      en: "Comparison of common product architecture and exchangeable modules across five scenarios",
      de: "Vergleich der gemeinsamen Produktarchitektur und austauschbarer Module in fünf Szenarien",
    },
    "fdm-raster-cover.webp": {
      tr: "Çekme numunesinin geometrisi ve 0°, 30°, 60°, 90° filament yönü çizimleri",
      en: "Tensile specimen geometry and diagrams of 0°, 30°, 60° and 90° filament directions",
      de: "Geometrie der Zugprobe und Skizzen der Filamentrichtungen bei 0°, 30°, 60° und 90°",
    },
    "inconel-vickers-cover.webp": {
      tr: "Araştırmada kullanılan kaplamalı ve kaplamasız Inconel 718 numuneleri",
      en: "Coated and uncoated Inconel 718 specimens used in the study",
      de: "Beschichtete und unbeschichtete Inconel-718-Proben aus der Studie",
    },
    "fdm-cylinder-cover.webp": {
      tr: "Araştırmada PLA silindirin optik taranması ve kullanılan FDM yazıcısı",
      en: "Optical scanning of the PLA cylinder and the FDM printer used in the study",
      de: "Optische Erfassung des PLA-Zylinders und der verwendete FDM-Drucker",
    },
    "silica-glass-news.webp": {
      tr: "Araştırmada kullanılan silika mikrosütunlarının elektron mikroskobu görüntüleri",
      en: "Electron micrographs of the silica micropillars from the study",
      de: "Elektronenmikroskopische Bilder der Siliciumdioxid-Mikrosäulen aus der Studie",
    },
    "ductile-iron-wear-cover.webp": {
      tr: "Sfero dökümde 2126 µm ve 1272 µm aşınma izi genişliklerini karşılaştıran iki elektron mikrografı",
      en: "Two electron micrographs comparing ductile iron wear-track widths of 2126 µm and 1272 µm",
      de: "Zwei Elektronenmikrogramme im Vergleich: Verschleißspurbreiten von 2126 µm und 1272 µm bei Kugelgraphitguss",
    },
  };
  if (filename === "y-zipper-concept.webp") return { src, alt: locale==="en"?"Illustrative concept of flexible strips and a triangular structure":locale==="de"?"Schematische Darstellung flexibler Streifen und einer dreieckigen Struktur":"Esnek şeritler ve üçgen yapıya ait temsili çizim", illustrative: true };
  if (filename === "optical-inspection.webp") return { src, alt: locale==="en"?"Illustrative microscope photograph":locale==="de"?"Beispielfoto eines Mikroskops":"Temsili mikroskop fotoğrafı", illustrative: true };
  if (filename === "reflected-bf-df-schematic.webp") return { src, alt: locale === "tr" ? "Aydınlık ve karanlık alan yansımalı ışık yolları için temsili şema" : locale === "de" ? "Schematische Lichtwege für Auflicht-Hellfeld und Dunkelfeld" : "Illustrative reflected brightfield and darkfield light paths", illustrative: true };
  if (filename === "wc-coni-mechanical-properties.webp") return { src, alt: locale === "tr" ? "WC-CoNi sert metal Vickers sertliği ve kırılma tokluğu grafikleri" : locale === "de" ? "Vickershärte und Bruchzähigkeit von WC-CoNi-Hartmetallen" : "WC-CoNi cemented carbide hardness and fracture toughness plots", illustrative: false };
  if (filename === "ultrasonic-dry-wheel-concept.webp") return { src, alt: locale === "tr" ? "Çelik levha üzerinde kuru temaslı tekerlekli ultrasonik probun temsili şeması" : locale === "de" ? "Schematische Darstellung einer trocken gekoppelten Rolle auf Stahl" : "Illustrative dry-coupled ultrasonic wheel on steel", illustrative: true };
  if (filename === "ultrasonic-thickness-pulse-echo.webp") return { src, alt: locale === "tr" ? "Çelik levhada ultrasonik darbe-yankı yolunun temsili şeması" : locale === "de" ? "Schematische Darstellung des Impuls-Echo-Schallwegs in einer Stahlplatte" : "Illustrative ultrasonic pulse-echo path in steel", illustrative: true };
  const scientificAlt = filename && scientificCoverAlt[filename];
  if (scientificAlt) return { src, alt: scientificAlt[locale], illustrative: false };
  return { src, alt: post.title, illustrative: false };
}

export function getEditorialPost(post: StrapiPost, locale:Locale="tr"): StrapiPost {
  const filename = getMediaUrl(post.coverImage)?.split("?")[0].split("/").pop();
  const revision = editorial.find(item => item.slug === post.slug && item.originalCover === filename);
  const localized = locale !== "tr" && (revision || post.localEditorial || post.previewDraft) ? (locale === "en" ? articleEn : articleDe).find(item => item.slug === post.slug) : undefined;
  if(localized){
    let body=localized.body;
    if(post.slug === "metal-3d-baskida-ic-yapinin-tasarimi" && (post.localEditorial || post.previewDraft)){
      if(locale==="en"){
        body=body.replace("## Why does this matter for materials design?","![NIST microstructure of metal melted and resolidified by laser](/editorial/articles/metal-am-microstructure.webp)\n\n*Separate NIST microstructure example, not a specimen from the Nature study. Source: NIST.*\n\n## Why does this matter for materials design?");
        body+="\n\n## Image credits\n\n- Cover: [Oak Ridge National Laboratory](https://commons.wikimedia.org/wiki/File:Additive_manufacturing_(9067742195).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), resized. Electron-beam manufactured titanium examples; not specimens from the Nature study.\n- Microstructure: [NIST – Metal melted with laser](https://www.nist.gov/image/metal-melted-laser), [NIST use conditions](https://www.nist.gov/copyrights-disclaimers), converted to WebP.";
      }else{
        body=body.replace("## Warum ist das für die Materialentwicklung relevant?","![NIST-Mikrostruktur eines per Laser aufgeschmolzenen und wieder erstarrten Metalls](/editorial/articles/metal-am-microstructure.webp)\n\n*Separates NIST-Beispiel, keine Probe aus der Nature-Studie. Quelle: NIST.*\n\n## Warum ist das für die Materialentwicklung relevant?");
        body+="\n\n## Bildnachweise\n\n- Titelbild: [Oak Ridge National Laboratory](https://commons.wikimedia.org/wiki/File:Additive_manufacturing_(9067742195).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), skaliert. Mit Elektronenstrahl gefertigte Titanbeispiele; keine Proben aus der Nature-Studie.\n- Mikrostruktur: [NIST – Metal melted with laser](https://www.nist.gov/image/metal-melted-laser), [NIST-Nutzungsbedingungen](https://www.nist.gov/copyrights-disclaimers), in WebP konvertiert.";
      }
    }
    return {...post,title:localized.title,excerpt:localized.excerpt,contentBlocks:body};
  }
  return revision ? { ...post, title: revision.title, excerpt: revision.excerpt, contentBlocks: revision.body } : post;
}
