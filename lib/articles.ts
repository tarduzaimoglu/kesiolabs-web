import { getMediaUrl, type StrapiPost } from "@/lib/strapi";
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

export function getArticleCover(post: StrapiPost) {
  const src = getMediaUrl(post.coverImage);
  const filename = src?.split("?")[0].split("/").pop();
  const override = coverOverrides[post.slug];
  if (override && filename === override.original) {
    return { src: override.replacement, alt: "Temsili görsel: " + post.title, illustrative: true };
  }
  return { src, alt: post.title, illustrative: false };
}

export function getEditorialPost(post: StrapiPost): StrapiPost {
  const filename = getMediaUrl(post.coverImage)?.split("?")[0].split("/").pop();
  const revision = editorial.find(item => item.slug === post.slug && item.originalCover === filename);
  return revision ? { ...post, title: revision.title, excerpt: revision.excerpt, contentBlocks: revision.body } : post;
}
