// Deliberately preview-only editorial draft. Publish to Strapi separately after
// the owner approves the final article. Never use this as a production source.
import type { StrapiPost } from "@/lib/strapi";

const draft: StrapiPost = {
  id: -20261222,
  title: "Metal 3D Baskıda İç Yapının Tasarımı",
  slug: "metal-3d-baskida-ic-yapinin-tasarimi",
  excerpt: "Nature’da yayımlanan yeni bir değerlendirme, metal katmanlı imalatta parçanın dış geometrisinin yanı sıra iç malzeme yapısının da bölgesel olarak tasarlanabilmesini ele alıyor.",
  date: "2026-12-22",
  articleType: "news",
  category: { title: "Malzeme", slug: "malzeme" },
  coverImage: { url: "/editorial/articles/metal-am-news.webp", alternativeText: "Metal katmanlı imalat ve malzeme inceleme alanına ait editoryal görsel" },
  previewDraft: true,
  contentBlocks: `16 Aralık 2026 tarihinde *Nature* dergisinde yayımlanan bir perspektif makalesi, metal 3D baskının malzeme tasarımındaki rolünü yeniden gündeme taşıdı. Cambridge Üniversitesi’nden Matteo Seita ve Monash Üniversitesi’nden Christopher Hutchinson tarafından hazırlanan yayın, toz yatağında ergitme yönteminde mikro ve mezo ölçekli iç yapıların bölgesel olarak kontrol edilmesine yönelik araştırmaları değerlendiriyor. Çalışma, tek bir yeni deneysel buluşu duyurmaktan ziyade mevcut bilimsel birikimi bir araya getiriyor ve gelecekteki araştırma sorularını ortaya koyuyor.

## Toz yatağında ergitme nasıl çalışır?

Metal katmanlı imalat yöntemlerinden biri olan toz yatağında ergitmede (Powder Bed Fusion, PBF), metal tozu ince katmanlar halinde serilir ve seçilen bölgeler lazer veya elektron ışını kullanılarak ergitilir. Bu süreç, parçanın dijital geometrisine göre tekrarlanır. Ancak üretim sırasında ortaya çıkan yerel ısınma, soğuma ve katılaşma koşulları yalnızca geometrik sonucu değil, malzemenin iç yapısını da etkileyebilir.

Perspektif makalesi, üretim sürecindeki bu yerel kontrol imkanının nasıl değerlendirilebileceğine odaklanıyor.

## Mikro ve mezo yapı arasındaki fark

Mikroyapı, bir metalin tane boyutu, kristal yönelimi ve içerdiği fazlar gibi mikroskobik özelliklerini kapsar. Mezo yapı ise farklı mikroyapısal özelliklere sahip bölgelerin malzeme içerisinde daha büyük bir ölçekte nasıl bir araya getirildiğini ifade eder.

Araştırmacıların ele aldığı yaklaşımın önemi, tek bir parçanın farklı bölgelerinde farklı iç yapıların oluşturulabilmesi ihtimalidir. Bu sayede malzemenin yalnızca kimyasal bileşimi veya dış biçimi değil, iç mimarisi de tasarımın bir parçası haline gelebilir. Ancak hedeflenen özellik kombinasyonunun hangi yapı düzeniyle sağlanabileceği ve bunun üretimde nasıl gerçekleştirileceği halen araştırma konusudur.

![Lazerle eritilip yeniden katılaşan metalin kristal yapısına ait NIST mikroyapı örneği](/editorial/articles/metal-am-microstructure.webp)

*Lazerle eritilip yeniden katılaşan metalin kristal yapısına ait ayrı bir NIST örneği. Nature araştırmasının numunesi değildir. Kaynak: NIST.*

## Malzeme tasarımı için neden önemli?

Geleneksel bir mühendislik yaklaşımında parça geometrisi ve kullanılacak malzeme genellikle iki ayrı tasarım kararıdır. Bölgesel yapı kontrolü, bu iki kararı birbirine yaklaştıran yeni bir araştırma yönü sunuyor. Örneğin farklı işlevlere sahip bölgelerin özelliklerini ayrı ayrı düşünmek, gelecekte malzeme ve ürün tasarımını daha bütünleşik bir sürece dönüştürebilir.

Bu potansiyel, her metal ya da üretim sistemi için aynı sonuçların elde edilebildiği anlamına gelmez. Uygulama öncesinde malzemeye, üretim sürecine ve parçanın çalışma koşullarına özgü doğrulama gerekir.

## Karakterizasyon ve kalite kontrolün rolü

İç yapısının tasarlandığı bir parçanın değerlendirilmesinde yalnızca dış ölçülerin kontrol edilmesi yeterli olmayabilir. Tane yapısı, faz dağılımı veya gözeneklilik gibi özelliklerin de uygun yöntemlerle incelenmesi gerekir.

NIST’in katmanlı imalat araştırmaları, metal numunelerin karakterizasyonunda optik ve elektron mikroskopisi, X-ışını kırınımı ve sertlik ölçümleri gibi yöntemlerin birlikte değerlendirilebildiğini gösteriyor. Bu nedenle malzeme tasarımıyla birlikte güvenilir ölçüm, karakterizasyon ve kalite kontrol süreçlerinin önemi de artıyor.

Metal katmanlı imalatın geleceğinde yalnızca neyin üretilebildiği değil, ortaya çıkan malzeme yapısının ne kadar güvenilir biçimde tanımlanabildiği de belirleyici olacak.

Malzeme inceleme ve teknik ölçüm ihtiyaçları için [teknik ürün gruplarımızı inceleyebilirsiniz](/products).

## Kaynaklar

- [Nature – Site-specific micro- and mesostructure control in metal 3D printing](https://www.nature.com/articles/s41586-026-11378-7), 16 Aralık 2026. DOI: 10.1038/s41586-026-11378-7.
- [University of Cambridge, AddME Lab – Yayınlar](https://addme.eng.cam.ac.uk/publications).
- [NIST – Metal katmanlı imalatta mikroyapı ve mekanik karakterizasyon](https://www.nist.gov/publications/demonstration-laser-powder-bed-fusion-combinatorial-sample-high-throughput).

## Görsel kaynakları

- Kapak: [Oak Ridge National Laboratory](https://commons.wikimedia.org/wiki/File:Additive_manufacturing_(9067742195).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), ölçeklendirilmiştir. Elektron ışınıyla üretilmiş titanyum örnekleri; araştırmanın kendi numuneleri değildir.
- Mikroyapı görseli: [NIST – Metal melted with laser](https://www.nist.gov/image/metal-melted-laser), [NIST kullanım koşulları](https://www.nist.gov/copyrights-disclaimers). Görsel WebP biçimine dönüştürülmüştür.`,
};

export function previewNewsDraft(): StrapiPost | null {
  // Vercel's production environment always wins, even if a local flag is set.
  if (process.env.VERCEL_ENV === "production") return null;
  return process.env.VERCEL_ENV === "preview" || process.env.KESIO_PREVIEW === "1" ? draft : null;
}
