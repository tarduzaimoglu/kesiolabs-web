import { getMediaUrl, type StrapiPost } from "@/lib/strapi";

// Display-only editorial covers for explicitly verified published posts.
// Match both slug and original source filename so future CMS changes win.
const coverOverrides: Record<string, { original: string; replacement: string }> = {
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

export function getArticleCover(post: StrapiPost) {
  const src = getMediaUrl(post.coverImage);
  const filename = src?.split("?")[0].split("/").pop();
  const override = coverOverrides[post.slug];
  if (override && filename === override.original) {
    return { src: override.replacement, alt: "Temsili görsel: " + post.title, illustrative: true };
  }
  return { src, alt: post.title, illustrative: false };
}
