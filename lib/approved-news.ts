// Owner-approved editorial article released on 2026-12-22. Source-controlled
// until a corresponding Strapi record is published; CMS then takes precedence.
import type { StrapiPost } from "@/lib/strapi";

const article: StrapiPost = {
  id: -20261222,
  title: "Metal 3D Baskıda İç Yapının Tasarımı",
  slug: "metal-3d-baskida-ic-yapinin-tasarimi",
  excerpt: "Nature’da yayımlanan yeni bir değerlendirme, metal katmanlı imalatta parçanın dış geometrisinin yanı sıra iç malzeme yapısının da bölgesel olarak tasarlanabilmesini ele alıyor.",
  date: "2026-12-22",
  articleType: "news",
  category: { title: "Malzeme", slug: "malzeme" },
  coverImage: { url: "/editorial/articles/metal-am-news.webp", alternativeText: "Metal katmanlı imalat ve malzeme inceleme alanına ait editoryal görsel" },
  localEditorial: true,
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

const silicaGlassNews: StrapiPost = {
  "id": -20261223,
  "title": "3D Baskıda Silika Camın Kırılma Tokluğu",
  "slug": "3d-baski-silika-cam-kirilma-toklugu",
  "excerpt": "Aralık 2026 tarihli bir araştırmada, nano ölçekte 3D baskıyla üretilen silika camın kırılma tokluğu geleneksel silika camla karşılaştırıldı.",
  "date": "2026-12-23",
  "articleType": "news",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/silica-glass-news.webp",
    "alternativeText": "Araştırmada kullanılan 2PP silika mikrosütunlarının elektron mikroskobu görüntüsü"
  },
  "localEditorial": true,
  "contentBlocks": "Mikro optik ve fotonik bileşenlerde imalat çözünürlüğü tek başına yeterli değil. Üretilen en küçük yapıların kullanım ve elleçleme sırasında kırılmaya karşı davranışının da ölçülmesi gerekiyor. Karlsruhe Teknoloji Enstitüsü ve Roma Tre Üniversitesi araştırmacılarının 7 Aralık 2026'da çevrimiçi yayımlanan, 16 Aralık'ta KIT arşivine eklenen çalışması bu soruna odaklanıyor.\n\n## Nano ölçekte cam üretimi\n\nİki fotonlu polimerizasyon (2PP), ışıkla sertleşen bir öncül malzemeyi son derece küçük bölgelerde şekillendirebilen bir katmanlı imalat yöntemidir. Araştırmada kullanılan özel öncülün ısıl dönüşümüyle amorf silika (SiO₂) elde edildi. Bu yöntem, mikrometre ölçeğinde serbest biçimli cam yapıların üretilmesi açısından ilgi çekici. Çalışmanın konusu yöntemin tek başına üretim kabiliyeti değil, sonrasında ortaya çıkan camın mekanik özellikleri.\n\n## Kırılma tokluğu nasıl karşılaştırıldı?\n\nAraştırmacılar, 2PP yöntemiyle üretilen silika mikrosütunları geleneksel yöntemlerle hazırlanmış silika referans numuneleriyle karşılaştırdı. Nanoindentasyon ile elastik modül ve sertlik değerlendirildi; mikrosütunların kontrollü biçimde kırılmasıyla da kırılma tokluğu ölçüldü.\n\n700 °C'de ısıl dönüşüm görmüş basılı camın kırılma tokluğu 0,599 ± 0,063 MPa·m½; aynı deney dizisindeki litografiyle hazırlanmış referans camın değeri ise 0,629 ± 0,017 MPa·m½ olarak bildirildi. Ölçülen fark, deneysel saçılım dikkate alındığında kesin bir ayrım ortaya koymuyor. Çalışmada elastik modül 72–75 GPa, sertlik de 9–10 GPa aralığında raporlandı.\n\n![Farklı ısıl dönüşüm sıcaklıklarında üretilmiş silika disk ve mikrosütunlarının elektron mikroskobu görüntüleri](/editorial/articles/silica-glass-figure.webp)\n\n*Araştırmanın kendi numuneleri: Cheng ve diğerleri, Şekil 1, Ceramics International (2026). Ölçek çubukları korunmuştur; WebP biçimine dönüştürülmüştür.*\n\n## Sonuç üretim açısından ne anlama geliyor?\n\nMikro optik veya mikroakışkan sistemler geliştirilirken hedef geometri kadar malzemenin gevrek kırılma davranışı da önem taşır. Makaledeki ölçümler, incelenen numuneler ve deney koşulları için basılı silikanın mekanik davranışı hakkında somut bir karşılaştırma sağlıyor.\n\nBununla birlikte değerler, her cam bileşenin ya da farklı bir 3D baskı yönteminin aynı sonucu vereceği anlamına gelmez. Örneğin boyut, yüzey kusurları, son işlem ve ölçüm geometrisinin etkileri uygulamaya özgü doğrulama gerektirir. Sertlik, elastik modül ve kırılma tokluğu da birbirinin yerine kullanılabilecek değerler değildir. NIST'in indentasyon çalışmalarında vurguladığı gibi ölçüm yönteminin ölçeğe ve malzeme davranışına uygunluğu değerlendirilmelidir.\n\nMalzeme karakterizasyonu ve optik incelemeyle ilgili [teknik ürün gruplarımızı inceleyebilirsiniz](/products). Burada ele alınan iki fotonlu nano baskı ve nanoindentasyon sistemi, KesioLabs'ın mevcut ürün veya hizmeti olarak sunulmamaktadır.\n\n## Kaynaklar ve görsel\n\n- [Cheng ve diğerleri – Bulk-like fracture toughness of sinterless 3D-nanoprinted silica glass](https://publikationen.bibliothek.kit.edu/en/1000200765), Ceramics International, Aralık 2026. DOI: 10.1016/j.ceramint.2026.155911.\n- [NIST – Probing material properties with sharp indenters](https://www.nist.gov/publications/probing-material-properties-sharp-indenters-review), 2012; indentasyonla mekanik karakterizasyon için bağımsız teknik kaynak.\n- Görseller: [Cheng ve diğerleri, Şekil 1, açık erişimli makale](https://publikationen.bibliothek.kit.edu/1000200765/197615499), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kapak, şeklin d–e panellerinden kırpılmış; tam şekil yeniden boyutlandırılmış ve WebP biçimine dönüştürülmüştür."
};

const ductileWearNews: StrapiPost = {
  "id": -20261224,
  "title": "Sfero Dökümde Yüzey Dokusu ve Aşınma",
  "slug": "sfero-dokumde-yuzey-dokusu-ve-asinma",
  "excerpt": "23 Aralık tarihli bir çalışma, sfero dökümde yüzey dokusunun konumu ile sürtünme ve aşınma arasındaki ilişkiyi metalografi ve deneysel ölçümlerle inceledi.",
  "date": "2026-12-24",
  "articleType": "news",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/ductile-iron-wear-cover.webp",
    "alternativeText": "Dokusuz ve giriş bölgesinde kısmi dokulu sfero döküm numunelerinin aşınma izi genişliğini gösteren elektron mikroskobu görüntüleri"
  },
  "localEditorial": true,
  "contentBlocks": "Yağlanmış bir temas yüzeyinde dokunun nerede bulunduğu, sürtünme davranışını değiştirebilir. 23 Aralık 2026'da *Materials* dergisinde yayımlanan bir araştırmada, küresel grafitli dökme demir (sfero döküm) numunesinin temas girişine yerleştirilen kısmi doku, dokusuz referansa göre sürtünme katsayısını %62,1 azalttı. Bu sonuç, çalışmanın laboratuvar koşullarına ait.\n\n## Metalurjik mikroskopla ne ölçüldü?\n\nYan ve çalışma arkadaşları, QT700-2 sfero döküm numunelerinden bazı grafit kürelerini mekanik parlatmayla uzaklaştırarak yüzeyde küçük çukurlar oluşturdu. Metalurjik mikroskopla elde edilen görüntülerden çukurların çapını ve dokunun kapladığı alanı belirlediler; her numune için beş görüntü alanının ortalamasını aldılar.\n\nÇukur çapı 30–40 µm (ortalama 35 µm), çukurların alansal yoğunluğu %13 olarak ölçüldü. Derinlik ise çukurların tabanı güvenilir biçimde odaklanamadığı için doğrudan ölçülemedi. Sayısal modelde kullanılan 15 µm derinlik, metalografik kesitlerdeki grafit boyutuna dayanan bir kabuldü. Dolayısıyla ölçüm sonucu ile model girdisini birbirinden ayırmak gerekiyor.\n\n## Doku konumu aşınmayı nasıl etkiledi?\n\nYağlı pin-disk deneyleri 35 N yükte, 365 dev/dak hızda ve 180 dakika boyunca yürütüldü. Giriş bölgesinde %40'lık doku alanı oranı seçilen düzen, karşılaştırılan koşullarda en düşük sürtünme katsayısını verdi. Aşınma izi görüntülerinde ise iz genişliği dokusuz numunede 2126 µm, kısmi giriş dokusuna sahip numunede 1272 µm olarak raporlandı.\n\n![Sfero döküm numunelerinde farklı doku konumlarına ait aşınma izlerinin elektron mikroskobu görüntüleri](/editorial/articles/ductile-iron-wear-figure.webp)\n\n*Şekil 20: (a) dokusuz, (b) giriş, (c) orta ve (d) çıkış bölgesinde kısmi dokulu numunelerin aşınma yüzeyleri. Yan ve diğerleri, Materials (2027), 23 Aralık 2026'da yayımlandı.*\n\nBu deneyden gerçek bir krank milinin ömrü hakkında doğrudan sonuç çıkarılamaz. Araştırmanın sınırları arasında tek yönlü kayma, sabit yük, sürekli yağ beslemesi ve tek doku ölçeği bulunuyor; yorulma testi yapılmadı.\n\n## Metalografi açısından çıkarım\n\nOptik mikrograflardan çap, şekil ve alan oranı gibi iki boyutlu özellikler değerlendirilebilir. Derinlik gerektiğinde yüzey topografyasına uygun bir ölçüm yöntemi seçilmelidir. Sfero dökümde grafit küreselliği ve küre sayısı için ASTM E2567 standardı da ayrı bir görüntü analizi yöntemi tanımlıyor; bu araştırmadaki aşınma deneyinin söz konusu standarda göre yürütüldüğü anlamına gelmez.\n\nParlatılmış metal numunelerin optik incelemesi için [LM2000 (S-APO)](/products/lm2000-s-apo) ve [LM2000D (S-APO)](/products/lm2000d-s-apo) ters metalurjik mikroskoplarının teknik özelliklerini karşılaştırabilirsiniz. Yukarıdaki elektron mikroskobu görüntüleri bu ürünlerle elde edilmemiştir.\n\n## Kaynaklar\n\n- [Yan ve diğerleri – Location-Dependent Effects of Localised Surface Textures on the Lubrication and Tribological Performance of Ductile Iron](https://www.mdpi.com/1996-1944/20/1/22), Materials 20(1), 22, 23 Aralık 2026.\n- [ASTM E2567-16a(2023) – Sfero dökümde görüntü analiziyle grafit küreselliği ve küre sayısının belirlenmesi](https://store.astm.org/e2567-16ar23.html).\n- [NIST – Surface Finish and Sub-Surface Metrology](https://www.nist.gov/publications/surface-finish-and-sub-surface-metrology), 2003; yüzey topografyasını ölçme yöntemleri.\n\nGörseller: [Yan ve diğerleri, Şekil 20 ve 23](https://www.mdpi.com/1996-1944/20/1/22), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kapak Şekil 23'ün (a) ve (b) panellerinden kırpıldı. Görseller ölçek çubukları korunarak WebP'ye dönüştürüldü."
};

const fdmCylinderNews: StrapiPost = {
  "id": -20261225,
  "title": "FDM 3D Baskıda Silindiriklik Ölçümü",
  "slug": "fdm-3d-baskida-silindiriklik-olcumu",
  "excerpt": "24 Aralık'ta yayımlanan araştırma, FDM ile basılmış bir PLA silindirin optik tarama ve koordinat ölçümüyle neden farklı sonuçlar verdiğini inceliyor.",
  "date": "2026-12-25",
  "articleType": "news",
  "category": {
    "title": "Üretim",
    "slug": "uretim"
  },
  "coverImage": {
    "url": "/editorial/articles/fdm-cylinder-cover.webp",
    "alternativeText": "Araştırmada PLA silindirin optik taranması ve FDM yazıcısı"
  },
  "localEditorial": true,
  "contentBlocks": "Bir milin ya da burcun nominal çapı doğru olsa bile yüzeyinin tamamı montaja uygun olmayabilir. Çap, yuvarlaklık ve silindiriklik ayrı özelliklerdir. 24 Aralık 2026'da *Sci* dergisinde yayımlanan El-Qemary ve çalışma arkadaşlarının araştırması, FDM baskılarda yüzey biçiminin nasıl değerlendirilebileceğine somut bir örnek sunuyor.\n\n## Tek bir PLA silindir nasıl incelendi?\n\n40 mm çapında, 30 mm yüksekliğinde bir PLA numune dikey olarak basıldı. Katman yüksekliği 0,15 mm, doluluk %100'dü. Araştırmacılar optik 3D taramanın ardından işlenen nokta bulutunu 60 kesitte değerlendirdi. Her kesitte elde edilen daireden hareketle yarıçapı yükseklik boyunca değişebilen bir referans yüzey kurdular.\n\nBu yaklaşımın amacı, parçanın boyu boyunca değişen biçim ile bu biçim çevresindeki yerel düzensizlikleri ayrı incelemek. Aynı numune koordinat ölçüm makinesiyle (CMM), üç kesitte toplam 12 temas noktası kullanılarak da değerlendirildi.\n\n![Kesitlerden oluşturulan silindirik referansın üç boyutlu grafiği](/editorial/articles/fdm-cylinder-reference.webp)\n\n*El-Qemary ve diğerleri, Şekil 3: Araştırmada kesit verilerinden oluşturulan uyarlamalı referans yüzey.*\n\n## 0,007 mm ile 0,118 mm neden farklı?\n\nOptik verilerden hesaplanan uyarlamalı yüzey sapması göstergesi 0,007 mm, CMM'nin bildirdiği geleneksel silindiriklik değeri 0,118 mm oldu. Ölçüm noktalarının sayısı, veri işleme ve referans tanımları farklıydı. Dolayısıyla küçük değer baskının daha hassas olduğunu, kusurların giderildiğini ya da iki ölçümden birinin daha doğru olduğunu kanıtlamıyor.\n\nAraştırma tek PLA numuneyle sınırlı. Yeni yöntemin standart silindiriklik ölçümünün yerine geçmesi için bağımsız doğrulama ve ölçüm belirsizliği değerlendirmesi gerekir.\n\n## Montaj parçası siparişinde neye dikkat edilmeli?\n\nISO 1101 geometrik toleransların gösterimini, ISO 12180-1 silindiriklikle ilgili kavramları tanımlar. NIST'in katmanlı imalat için tolerans çalışmalarında da vurguladığı gibi işlevsel gereksinimin CAD modeliyle birlikte açıkça aktarılması önemlidir. Örneğin yalnızca dış çapı belirtilen bir burç için tüm silindirik yüzeyin hangi sapma sınırı içinde kalacağı ayrıca tanımlanabilir. Karşı parçayla uyum, ölçüm bölgeleri ve kontrol yöntemi üretimden önce netleştirilmelidir.\n\nBir FDM prototipi için teknik çiziminizi ve kritik ölçülerinizi [3D üretim talebi](/3d-uretim) üzerinden iletebilirsiniz. Çalışmadaki tarayıcı ve CMM, KesioLabs'ın sunduğu cihaz veya hizmetler olarak gösterilmemektedir. Araştırmanın ölçüm değerleri de KesioLabs üretim toleransı değildir.\n\n## Kaynaklar ve görseller\n\n- [El-Qemary ve diğerleri – Metrological Assessment of Cylindricity in FDM Parts](https://www.mdpi.com/2413-4155/9/1/8), *Sci*, 24 Aralık 2026.\n- [ISO 1101:2017, geometrik toleranslar](https://www.iso.org/standard/66777.html) ve [ISO 12180-1:2011, silindiriklik](https://www.iso.org/standard/53611.html).\n- [NIST – Tolerance Specification and Related Issues for Additively Manufactured Products](https://www.nist.gov/publications/tolerance-specification-and-related-issues-additively-manufactured-products), 2015.\n- Kapak ve grafik: El-Qemary ve diğerleri, Şekil 1 ve 3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); WebP biçimine dönüştürüldü ve yeniden boyutlandırıldı. Kapak araştırmanın kendi tarayıcı ve yazıcı düzeneğini gösterir."
};

const inconelVickersNews: StrapiPost = {
  "id": -20261226,
  "title": "Metal 3D Baskıda Kaplama Sertliği",
  "slug": "metal-3d-baskida-kaplama-sertligi",
  "excerpt": "25 Aralık'ta yayımlanan bir araştırma, 3D basılmış Inconel 718 üzerinde kaplamanın yerel Vickers sertliğini nasıl değiştirdiğini ölçtü.",
  "date": "2026-12-26",
  "articleType": "news",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/inconel-vickers-cover.webp",
    "alternativeText": "Araştırmada kullanılan kaplamalı ve kaplamasız Inconel 718 numuneleri"
  },
  "localEditorial": true,
  "contentBlocks": "Kaplamalı bir metal parçanın sertliği, ölçümün yüzeyde mi yoksa ana malzemede mi yapıldığına bağlı olarak büyük ölçüde değişebilir. Saravanarajan Jeyarajan ve Pitchipoo Pandian'ın 25 Aralık 2026'da *Corrosion and Materials Degradation* dergisinde yayımlanan araştırması, lazerle ergitilerek üretilen Inconel 718 numunelerinde bu farkı Vickers mikrosertlik ölçümüyle inceledi.\n\n## Kaplama ve ana malzeme nasıl karşılaştırıldı?\n\nAraştırmacılar, seçici lazer ergitme (SLM) yöntemiyle hazırlanan nikel esaslı Inconel 718 üzerine atmosferik plazma püskürtme ile tungsten karbür, kobalt ve krom içeren WC-Co-Cr kaplama uyguladı. Kaplamalı ve kaplamasız numunelerin dış görünüşleri farklıydı. Ancak yüzey fotoğrafından bir sertlik değeri belirlemek mümkün değil.\n\nParlatılmış kesit üzerinde taban malzeme, kaplama ve arayüz ayrı noktalarda ölçüldü. Kullanılan Vickers test kuvveti 0,3 kgf (HV0.3) idi. Araştırmacılar taban malzemede ortalama 343,33 HV0.3, arayüzde tek bir noktada 889 HV0.3 ve kaplama üzerinde ortalama 1294,25 HV0.3 bildirdi.\n\n## Sertlik farkı ne anlama geliyor?\n\n![Inconel 718 taban malzemesi, arayüz ve WC-Co-Cr kaplama için HV0.3 ölçüm noktalarının grafiği](/editorial/articles/inconel-vickers-profile.webp)\n\n*Jeyarajan ve Pandian, Şekil 11. Kırmızı işaretler gerçek ölçüm noktalarını, kesikli çizgi gözlemi izlemek için çizilmiş kılavuzu gösteriyor.*\n\nKaplamadaki dört ölçümün ortalaması, taban malzemesindeki üç ölçümün ortalamasının yaklaşık 3,77 katı. Bu oran, incelenen örneğin yerel sertlik farkını ifade ediyor. Parçanın tamamının aynı oranda daha dayanıklı olduğu veya kullanım ömrünün uzadığı sonucuna varılamaz. Sertlik ölçümü; çekme, yorulma ya da kaplama yapışma deneyiyle eşdeğer değildir. Grafikteki kesikli çizgi de iki ölçüm noktası arasında ölçülmüş sürekli bir profil değildir.\n\n## Kalite kontrolünde neden kesit önemli?\n\nBir kaplamanın sertliği sorgulanıyorsa test kuvveti, izlerin konumu ve numunenin hazırlığı kayıt altına alınmalıdır. ASTM E384, mikroindentasyonla sertlik ölçümlerinde uygulanabilecek yöntemi tanımlar; NIST ise Vickers ve Knoop cihazlarının performansını kontrol etmek için referans sertlik blokları yayımlar. Bir kaplama kesitindeki yerel sertlik dağılımı, tek bir yüzey değerinden daha fazla bilgi sağlayabilir.\n\nKaplama ve ana malzemenin parlatılmış kesitte optik olarak incelenmesi için [LM2000 (S-APO)](/products/lm2000-s-apo) ve [LM2000D (S-APO)](/products/lm2000d-s-apo) ters metalurjik mikroskoplarının teknik özellikleri karşılaştırılabilir. Mikroskopla inceleme, ayrı bir mikrosertlik cihazıyla gerçekleştirilen ölçümün yerine geçmez. Buradaki numuneler ve deneyler KesioLabs'a ait değildir.\n\n## Kaynaklar ve görseller\n\n- [Jeyarajan ve Pandian – Microstructural Characterization and Corrosion Behavior of WC-Co-Cr Plasma-Sprayed Coatings on SLM-Fabricated Inconel 718](https://www.mdpi.com/2624-5558/8/1/1), *Corrosion and Materials Degradation*, 8(1), 1; 25 Aralık 2026.\n- [ASTM E384-22 – Mikroindentasyon sertlik ölçümü](https://store.astm.org/e0384-22.html).\n- [NIST – Sertlik referans malzemeleri](https://www.nist.gov/mml/materials-science-and-engineering-division/mechanical-performance-group/hardness-standard).\n- Kapak ve grafik: Jeyarajan ve Pandian, Şekil 1 ve 11, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Görseller WebP biçimine dönüştürüldü; numune etiketleri ve grafik eksenleri korundu."
};

const fdmRasterNews: StrapiPost = {
  "id": -20261227,
  "title": "FDM Baskıda Filament Yönü ve Dayanım",
  "slug": "fdm-baskida-filament-yonu-ve-dayanim",
  "excerpt": "26 Aralık'ta yayımlanan bir araştırma, düz basılmış naylon numunelerde filament çizgilerinin yönü ile çekme dayanımı arasındaki ilişkiyi inceledi.",
  "date": "2026-12-27",
  "articleType": "news",
  "category": {
    "title": "Üretim",
    "slug": "uretim"
  },
  "coverImage": {
    "url": "/editorial/articles/fdm-raster-cover.webp",
    "alternativeText": "Çekme numunesinin geometrisi ve 0°, 30°, 60°, 90° filament yönü çizimleri"
  },
  "localEditorial": true,
  "contentBlocks": "Aynı malzemeden aynı doluluk oranıyla basılmış iki FDM parça, farklı yönlerde çekildiğinde eşit dayanım göstermeyebilir. 26 Aralık 2026'da *Polymers* dergisinde yayımlanan Chen ve çalışma arkadaşlarının araştırması bu farkı yüksek sıcaklık tipi naylon numuneler üzerinde inceledi.\n\n## Ölçülen açı neyi ifade ediyor?\n\nAraştırmacılar numunelerin tamamını Bambu Lab P1S üzerinde tablayla paralel konumda bastı. Katman yüksekliği 0,20 mm, nominal doluluk %100'dü. Değiştirilen parametre, filamentin serilme yönü ile çekme doğrultusu arasındaki düzlem içi açıydı: 0°, 30°, 60° ve 90°. Burada 90° numunenin Z yönünde, dikey basıldığını ifade etmiyor. Toplam 19 geçerli deney sonucu istatistiksel değerlendirmeye alındı.\n\nFilament çizgileri çekme doğrultusuna paralelken (0°) ortalama maksimum mühendislik gerilmesi 74,39 MPa, kopma uzaması %4,376 idi. Çizgiler çekme doğrultusuna dikken (90°) bu değerler 33,92 MPa ve %1,156 oldu. Araştırmacılar çekme dayanımında yaklaşık %54,4 azalma hesapladı. Bu oran, belirli malzeme ve deney koşullarına ait bir sonuçtur.\n\n![Dört farklı filament yönünde çekme deneyinden sonra kırılan naylon numuneler](/editorial/articles/fdm-raster-fracture.webp)\n\n*Chen ve diğerleri, Şekil 8: Çekme deneyinden sonra 0°, 30°, 60° ve 90° numunelerin görünümü. Bu fotoğraflar KesioLabs numunelerini göstermez.*\n\n## Baskı çizgileri arasındaki boşluklar neden önemli?\n\nAraştırmada, boşluk içermeyen bir eşdeğer malzeme modeli ile filamentler arasında idealize edilmiş boşluklar içeren sayısal model karşılaştırıldı. Üçgen biçimli %50 dolgu numunesinde, ortak deformasyon aralığındaki normalize kök ortalama kare hata (NRMSE) %12,29'dan %4,32'ye düştü. Modelde boşlukları temsil etmek deney eğrisine daha yakın bir sonuç verdi; fakat çalışmada gerçek iç gözeneklilik miktarı ölçülmedi ve tüm kırılma mekanizmaları belirlenmedi. Bu sayısal uyum gelecekteki parçaların dayanımını aynı hassasiyetle öngörecek bir yöntem olarak görülmemeli.\n\n## Fonksiyonel prototipin baskı yönü nasıl belirlenir?\n\nBir tutucu veya montaj aparatı tasarlanırken parçaya kullanım sırasında hangi yönde kuvvet geleceği CAD ile birlikte aktarılmalı. İçi boş bir geometri, bir vida yuvası veya kesit değişiminin yakınında filament yolları boyunca yükün nasıl aktarılacağı ayrı değerlendirilir. NIST'in katmanlı imalat araştırmaları da üretim yönünün ve iz geometrisinin teknik gereksinim olarak belirtilmesini tartışıyor.\n\nAraştırmanın naylon değerleri PLA, PETG, ABS veya başka bir baskı profili için doğrudan kullanılamaz. Siz de fonksiyonel bir prototip için CAD dosyanızı ve beklenen kullanım koşullarını [3D üretim talebi](/3d-uretim) üzerinden paylaşabilirsiniz. Uygulamaya özgü dayanım gereksinimleri ölçüm ve testlerle doğrulanmalıdır.\n\n## Kaynaklar ve görseller\n\n- [Chen ve diğerleri – Interfilament Voids and Anisotropic Mechanical Response in Material-Extruded Thermoplastics](https://www.mdpi.com/2073-4360/19/1/47), *Polymers*, 26 Aralık 2026.\n- [NIST – Investigating the Role of Geometric Dimensioning and Tolerancing in Additive Manufacturing](https://www.nist.gov/publications/investigating-role-geometric-dimensioning-and-tolerancing-additive-manufacturing), 2015.\n- Kapak ve fotoğraf: Chen ve diğerleri, Şekil 2 ve 8, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); WebP biçimine dönüştürüldü ve yeniden boyutlandırıldı. Kapak deneydeki numune geometrisini ve filament yönlerini gösterir."
};

const modularDesignNews: StrapiPost = {
  "id": -20261228,
  "title": "Modüler Ürün Tasarımında Yapay Zekâ",
  "slug": "moduler-urun-tasariminda-yapay-zeka",
  "excerpt": "27 Aralık tarihli bir araştırma, gelecekteki araç iç mekânları için ortak ürün gereksinimleri ile koşula bağlı modüler tasarım seçeneklerini ayıran bir yöntem sunuyor.",
  "date": "2026-12-28",
  "articleType": "news",
  "category": {
    "title": "Tasarım",
    "slug": "tasarim"
  },
  "coverImage": {
    "url": "/editorial/articles/modular-design-cover.webp",
    "alternativeText": "Beş senaryoya göre ortak ürün mimarisi ve değişebilir modüllerin karşılaştırması"
  },
  "localEditorial": true,
  "contentBlocks": "Bir ürün ailesinin tüm varyantlarında hangi parçalar ortak olmalı, hangileri değişebilmeli? TU Braunschweig'den Armin Stein, Souhaiel Ben Salem ve Thomas Vietor'un 27 Aralık 2026'da *Applied System Innovation* dergisinde yayımlanan çalışması bu soruyu 2035 için düşünülen otonom servis araçlarının iç mekânları üzerinden inceliyor.\n\n## Yapay zekâ hangi aşamada kullanıldı?\n\nAraştırmacılar 40 başlangıç faktörünü 14 ana faktöre indirdi. Bir dil modeli, 15 farklı mesleki bakış açısı taklit edilerek faktörler arasındaki ilişkilerin değerlendirilmesine yardımcı oldu. 4.782.969 olası birleşimin sayısal taramasında 24 tanesi kesin tutarlılık ölçütünü karşıladı. Bunlardan dört senaryo oluşturuldu; beşinci senaryo gevşetilmiş ölçütten seçildi. Bunlar pazar tahmini değil, farklı gelecek koşullarına göre tasarım seçeneklerini değerlendirme araçları.\n\n![Ürün ailesi mühendisliği için çalışmada kullanılan beş aşamalı yöntem](/editorial/articles/modular-design-workflow.webp)\n\n*Stein, Ben Salem ve Vietor, Şekil 2: Araştırma yöntemi.*\n\n## Ortak gereksinimler ve değişebilen parçalar\n\nBeş senaryodan 103 gereksinim şablonu türetildi: 22'si ortak, 81'i senaryoya bağlı. Temas güvenliği, temizlenebilirlik, servis erişimi ve malzeme uygunluğu ortak kaldı. Bazı senaryolarda sökülebilir kaplama modülleri yeterliyken, çok işlevli elektronik yüzeyler başka bağlantı ve doğrulama ihtiyaçları doğurdu.\n\nÇalışmanın çizimleri, tamamlanmış veya test edilmiş araç tasarımları değil. Aynı dil modeliyle üretilen 15 görüş de bağımsız insan uzmanların değerlendirmesiyle eşdeğer sayılamaz. Yöntemin sanayideki faydası ayrıca doğrulanmalı.\n\n## Ürün geliştirme ekibi için çıkarım\n\nBir ürün ailesi oluştururken önce değişmeyecek işlevleri, arayüzleri ve güvenlik beklentilerini yazılı hale getirin. Örneğin değişebilir bir kapağın kilit noktaları, sık sökme takma koşulları ve ölçüm kriterleri varyantlar geliştirilmeden kararlaştırılabilir. İşlevi yalnızca belirli bir modelde gerekli olan parçaları ayrı tutmak, her varyantın aynı donanıma sahip olmasını gerektirmez. NASA'nın sistem tasarımı rehberinde de gereksinimlerin kaynağının, varsayımlarının ve doğrulama yönteminin belirlenmesi vurgulanır.\n\nÜrün mimarinizi fiziksel bağlantılarına kadar geliştirmek için [endüstriyel tasarım ve modelleme talebi](/3d-uretim?mode=design) oluşturabilirsiniz.\n\n## Kaynaklar ve görseller\n\n- [Stein, Ben Salem ve Vietor — AI-Augmented Scenario-Driven Product Line Engineering for Functional Vehicle Interiors](https://www.mdpi.com/2571-5577/10/1/11), *Applied System Innovation*, 27 Aralık 2026.\n- [NASA — Systems Engineering Handbook: System Design Processes](https://www.nasa.gov/reference/4-0-system-design-processes/).\n- Kapak (Şekil 5) ve yöntem (Şekil 2): Stein, Ben Salem ve Vietor, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); WebP biçimine dönüştürülmüştür. Araştırma şemalarıdır, üretilmiş araç veya KesioLabs çalışması değildir."
};

const yZipperNews: StrapiPost = {
  "id": -20261229,
  "title": "3D Baskıyla Esnek ve Rijit Yapılar",
  "slug": "3d-baski-ile-esnek-rijit-yapilar",
  "excerpt": "MIT CSAIL'in Y-zipper prototipi, üç esnek 3D baskı şeridini geçici olarak rijit bir taşıyıcıya dönüştürüyor. Aralık tarihli vaka incelemesi, üretim ve tasarım deneyimini anlatıyor.",
  "date": "2026-12-29",
  "articleType": "news",
  "category": {
    "title": "Tasarım",
    "slug": "tasarim"
  },
  "coverImage": {
    "url": "/editorial/articles/y-zipper-concept.webp",
    "alternativeText": "Esnek şeritlerin üçgen kesitli yapıya dönüşümünü gösteren temsili çizim"
  },
  "localEditorial": true,
  "contentBlocks": "Taşınabilir bir yapının paketlenirken esnek, kullanılırken rijit olması istenebilir. MIT CSAIL ekibinin Y-zipper araştırması bu iki gereksinimi tek bir mekanizmada ele alıyor. Nisan 2026'da CHI konferansında sunulan çalışmanın üretim deneyimi, Bambu Lab'ın 23 Aralık 2026 tarihli vaka incelemesinde yeniden gündeme geldi.\n\n## Üç şerit, iki farklı durum\n\nAçık durumda bükülebilen üç baskı şeridi bir sürgüyle birbirine kenetlenerek üçgen kesitli bir çubuk oluşturuyor. Sürgü ters yönde ilerlediğinde şeritler ayrılıyor ve yeniden bükülebiliyor. Birleşim geometrisi değiştirilerek düz çubukların yanı sıra kavisli ve burulmuş biçimler de elde edilebiliyor. Şeritler düz halde basılabildiği için farklı biçimleri prototiplemek üzere yeni bir kalıp gerekmiyor.\n\n## Çadır iskeletinden prototip testine\n\nEkip, dört adet 1,5 metrelik Y-zipper ile bir çadır taşıyıcısı oluşturdu. Vaka incelemesinde tek kişinin kurulumunun yaklaşık 80 saniye sürdüğü, geleneksel direkli karşılaştırma çadırının ise 4–6 dakikada kurulduğu belirtildi. Bunlar ekibin kendi gösterim koşullarında elde edilen süreler; bağımsız saha testi değil.\n\nTekrarlı açma-kapama testleri ve malzeme karşılaştırmaları, birleşim dişleriyle esnek köprülerin önemli olduğunu gösteriyor. Ekip, metal direklerle eşdeğer taşıma performansı iddia etmiyor; açık hava koşullarındaki dayanıklılık da henüz doğrulanmadı.\n\n## Ürün tasarımı açısından çıkarım\n\nKatlanabilir bir ürün geliştirirken yalnız kullanım konumunu değil, taşıma hacmini, çevrim sayısını ve birleştirme kuvvetini de ilk prototipten itibaren belirlemek yararlı. Gerekli rijitlik sağlanırken sürtünme, aşınma ve kullanıcı eforu birlikte değerlendirilmeli. 3D baskı, bu değişkenlere göre küçük geometri revizyonlarının denenmesini kolaylaştırabilir.\n\n[3D üretim ve prototipleme](/3d-uretim) talebinizde ürünün hangi konumlarda kullanılacağını ve kritik fonksiyonlarını paylaşabilirsiniz.\n\nKapak görseli: Esnek şeritlerden üçgen kesitli bir yapıya geçişi gösteren özgün kavramsal çizim; araştırmanın gerçek prototip fotoğrafı veya teknik çizimi değildir.\n\n## Kaynaklar\n\n- [Jiaji Li et al., Y-zipper, ACM CHI 2026](https://doi.org/10.1145/3772318.3790723).\n- [MIT CSAIL, Y-zipper research project](https://hcie.csail.mit.edu/research/y-zipper/y-zipper.html).\n- [Bambu Lab, 23 Aralık 2026 vaka incelemesi](https://blog.bambulab.com/flexible-strips-rigid-structures-how-y-zipper-takes-shape-with-3d-printing/)."
};

const duplexCastNews: StrapiPost = {
  "id": -20261230,
  "title": "Dupleks Döküm Çelikte Yüzey İşleme ve Korozyon",
  "slug": "dupleks-dokum-celikte-yuzey-isleme-ve-korozyon",
  "excerpt": "29 Aralık tarihli deneysel çalışma, dupleks döküm çelikte merdaneli perdahlamanın pasif tabaka davranışını nasıl değiştirebildiğini inceliyor; optik mikroyapı ölçümü bu değerlendirmenin bir parçası.",
  "date": "2026-12-30",
  "articleType": "news",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/duplex-cast-microstructure.webp",
    "alternativeText": "Dupleks çelikte östenit-ferrit mikroyapısı ve faz görüntü analizi"
  },
  "localEditorial": true,
  "contentBlocks": "Dupleks paslanmaz döküm çeliğin korozyon davranışı, kimyasal bileşim kadar yüzey işleminin de etkisiyle değişebilir. Joanna Fik ve ekibinin 29 Aralık 2026'da Materials dergisinde yayımlanan çalışması, GX2CrNiMoN25-6-3 sınıfı çelikte merdaneli perdahlamanın bu etkisini deneysel olarak araştırdı.\n\n## Mikroyapının başlangıç durumu\n\nAraştırmacılar, 45 mm çaplı döküm numuneleri ısıtıp işledikten sonra dağlanan metalografik kesitlerini optik mikroskopla inceledi. Beş mikrograf üzerinden yapılan görüntü analizinde ortalama östenit oranı %50,6, ferrit oranı %49,4 olarak raporlandı.\n\nBu değerler söz konusu araştırma numunesine aittir. Fazların birbirine yakın oranda bulunması, her numunenin aynı korozyon performansına sahip olacağını tek başına göstermez.\n\n## Yüzey işlemi sonuçları\n\n%1 sentetik deniz suyu çözeltisinde, pH 8 ve 22 ± 1 °C sıcaklıkta yapılan elektrokimyasal deneylerde, uygun perdahlama koşulları pasif tabakanın kararlı kaldığı potansiyel aralığını referanstaki 1,16 V değerinden 1,57–1,59 V düzeyine çıkardı. Bu, yaklaşık %36–37'lik bir artışa karşılık geliyor. Buna karşılık bazı diğer işlem parametreleri korozyon direncini olumsuz etkiledi.\n\n![İşlem uygulanmamış referans numunenin korozyon deneyinden önceki ve sonraki mikroyapısı](/editorial/articles/duplex-cast-reference.webp)\n\n*Fik ve diğerleri, Şekil 17: referans numunenin deney öncesi ve sonrası görünümü.*\n\n## Optik mikroskop neyi gösterir?\n\nMikrograflar yüzeyde görünür büyüklükte çukurlaşma olup olmadığını karşılaştırmak için kullanıldı. Yazarlar mikroskobik gözlemin ayrıntılı korozyon mekanizmasını tek başına tanımlayamayacağını belirtiyor. Daha küçük yapı değişimlerinin araştırılması için SEM/EDS veya XPS gibi ek yüzey analizleri gerekebilir.\n\nKalite kontrol laboratuvarlarında mikroyapı ve yüzey incelemesini hangi cihazla yapacağınızı değerlendirirken [metalurjik mikroskop seçeneklerimizi](/products?category=optik-mikroskoplar) inceleyebilirsiniz. Araştırmada kullanılan cihaz Nikon MA-200'dür; sonuçlar KesioLabs ekipmanıyla elde edilmiş değildir.\n\n## Kaynak ve görsel hakları\n\n- [Fik, Stradomski, Borkowski ve Sienicki — Modifying the Corrosion Properties of Duplex Cast Steel Through a Burnishing Process](https://www.mdpi.com/1996-1944/20/1/109), Materials, 29 Aralık 2026.\n- Kapak: Şekil 2, östenit-ferrit faz görüntüsü ve görüntü analizi; gövde görseli: Şekil 17. Fik ve diğerleri, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); WebP'ye dönüştürülmüştür."
};

const microscopeSelectionGuide: StrapiPost = {
  "id": -2026123002,
  "title": "Metalurjik Mikroskop Nasıl Seçilir?",
  "slug": "metalurjik-mikroskop-secimi",
  "excerpt": "Dik ve ters metalurjik mikroskopların numune yerleşimi, objektif özellikleri, aydınlatma ve görüntüleme seçenekleri açısından farklarını değerlendirin.",
  "date": "2026-12-30",
  "articleType": "article",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/optical-inspection.webp",
    "alternativeText": "Optik malzeme incelemesine ait temsili laboratuvar görseli"
  },
  "localEditorial": true,
  "contentBlocks": "Bir metalografik kesitte tane sınırlarını incelemek, kaplama yüzeyindeki kusurları görmek veya seri numuneleri görüntülemek farklı mikroskop donanımları gerektirebilir. Metalurjik mikroskop seçimine büyütme değerinden değil, gözlemek istediğiniz özellik ve numune tipinden başlamak doğru kararı kolaylaştırır.\n\n## Dik tip mi, ters tip mi?\n\nOpak metal numunelerde yansımalı aydınlatma kullanılır; ışık numunenin yüzeyine yöneltilir ve geri dönen ışık objektif tarafından toplanır. Dik tip düzende objektif numunenin üstünde, ters tipte tablanın altındadır. Ters tip düzende incelenecek hazırlanmış yüzey aşağı dönük yerleştirilir. Numunenin kalınlığı, taşıyıcı boyutu ve çalışma mesafesine göre hangi yerleşimin daha rahat olduğunu kontrol edin.\n\nKataloğumuzdaki [LM1000](/products/lm1000) dik tip bir metalurjik mikroskoptur. [LM2000 ailesi](/products?category=optik-mikroskoplar) ise ters tip seçenekler içerir. En büyük numuneyi ve hedef gözlem yüzeyini belirlemeden yalnızca cihaz tipine göre karar vermeyin.\n\n## Büyütme ve çözünürlük\n\nOküler ve objektif büyütmelerinin çarpımı nominal toplam büyütmeyi verir. Örneğin 10× okülerle 20× objektif 200×, 50× objektif 500× nominal büyütme sağlar. Ancak daha büyük görüntü ile daha fazla ayrıntı aynı şey değildir. Objektifin sayısal açıklığı (NA), ışığın dalga boyu, optik kontrast ve numune hazırlığı çözünürlüğü etkiler.\n\nLM1000'in standart 20× objektifi NA 0,40 ve 9,3 mm çalışma mesafesi; 50× objektifi NA 0,55 ve 6,3 mm çalışma mesafesiyle listeleniyor. Yüksek büyütmeye geçildiğinde hedef ayrıntı ve numunenin objektife sığıp sığmadığı birlikte değerlendirilmelidir. Bu değerler cihazın yayımlanan donanım özellikleridir, uygulama doğruluğu garantisi değildir.\n\n## Aydınlatma ve kayıt\n\nAydınlık alan, hazırlanmış yüzeylerde genel mikroyapı incelemesi için bir başlangıç yöntemidir. Karanlık alan düzeneği ışığı yön değiştirerek toplayan çizik, kenar ve bazı düzensizliklerin kontrastını artırabilir. Polarize ışık, belirli malzemelerin optik davranışını incelemek için ayrı bir seçenektir. Her yöntemin cihaz konfigürasyonunda bulunması gerekmez.\n\nÖlçüm ve raporlama hedefleniyorsa kamera adaptörünün, sensörün, görüntüleme yazılımının ve uygun büyütmede ölçek kalibrasyonunun ayrı ayrı doğrulanması gerekir.\n\n## Satın alma öncesi üç bilgi\n\nNumunenizin malzemesini, tabla üzerinde kaplayacağı alanı ve gözlemek istediğiniz en küçük özelliği belirtin. Faz analizi veya raporlama gereksinimini de ekleyin. Bu bilgilerle [optik mikroskop kataloğundaki](/products?category=optik-mikroskoplar) modellerin teknik konfigürasyonlarını karşılaştırabilirsiniz.\n\n## Teknik kaynaklar\n\n- [Nikon MicroscopyU — Reflected-light microscopy](https://www.microscopyu.com/glossary/reflected-light-microscope).\n- [Nikon MicroscopyU — Useful magnification range](https://www.microscopyu.com/microscopy-basics/useful-magnification-range).\n- [Nikon MicroscopyU — Resolution](https://www.microscopyu.com/microscopy-basics/resolution).\n- [LEEB — Metallurgical microscope catalog](https://www.leeb-instrument.com/microscope/metallurgical-microscope/).\n- [KesioLabs — LM1000 teknik özellikleri](/products/lm1000).\n\nKapak: Edward Jenner, [Pexels](https://www.pexels.com/photo/close-up-shot-of-a-microscope-4033307/). Temsili fotoğraf, KesioLabs cihazı değildir."
};

const tungstenCarbideNews: StrapiPost = {
  "id": -2027010101,
  "title": "Tungsten Karbürde Sertlik ve Tokluk Dengesi",
  "slug": "tungsten-karburde-sertlik-ve-tokluk",
  "excerpt": "30 Aralık tarihli çalışma, tungsten karbürlü malzemede kobaltın bir kısmı nikel ile değiştirildiğinde sertlik ve kırılma tokluğunun nasıl etkilendiğini inceliyor.",
  "date": "2027-01-01",
  "articleType": "news",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/wc-coni-mechanical-properties.webp",
    "alternativeText": "WC-CoNi sert metal Vickers sertliği ve kırılma tokluğu grafikleri"
  },
  "localEditorial": true,
  "contentBlocks": "Kesici takım ve aşınma parçalarında malzeme seçimi yapılırken yüksek sertlik tek başına yeterli bir ölçüt değildir. Çalışma koşullarına bağlı olarak çatlak ilerlemesine karşı direnç de önem taşır. Materials dergisinde 30 Aralık'ta yayımlanan araştırma, tungsten karbürlü sert metallerin bağlayıcı bileşimindeki değişimlerin bu iki özelliğe etkisini karşılaştırdı.\n\n## Beş farklı malzeme bileşimi\nAraştırmacılar toplam bağlayıcı oranını ağırlıkça %10'da sabit tutarak nikel miktarını %0 ile %4 arasında değiştirdi. Nikel arttıkça Vickers sertliği yaklaşık 1755 HV30'dan 1505 HV30'a geriledi. %3 nikel içeren bileşimde kırılma tokluğu yaklaşık 10,7 MPa√m'ye ulaştı; sertlik kaybı başlangıç bileşimine göre yaklaşık %8 oldu.\n\n## Sürtünme ile aşınma ayrı ölçülmeli\nDüşük sürtünme tek başına düşük aşınma anlamına gelmedi. En yüksek nikel içeriğinde hesaplanan aşınma oranı yükseldi; bazı diğer bileşimlerin aşınma sıralaması ölçüm belirsizliği nedeniyle kesinleştirilemedi. Korozyon için de nicel bir üstünlük sonucu çıkarılmadı. Bu sonuçlar yalnızca çalışmada kullanılan bileşimler ve deney koşulları için geçerlidir.\n\nMalzeme kalite kontrolünde sertlik değerini mikroyapı gözlemleriyle birlikte değerlendirmek, tek bir sayı üzerinden karar vermekten daha açıklayıcıdır. KesioLabs'ın [optik mikroskop kataloğu](/products) ve iş ortağı [TEMS Mühendislik'in sertlik ölçüm ekipmanları](https://temsmuhendislik.com/urun-kategori/4-sertlik-olcum-cihazlari/) ilgili ekipmanları incelemek için başlangıç noktasıdır. Araştırmadaki özel deney düzeneği bu ürünlerle yapılmış değildir.\n\nKaynak: [Ou ve diğerleri, Materials, 30 Aralık 2026](https://www.mdpi.com/1996-1944/20/1/135).\n\nKapak: Ou ve diğerleri, Şekil 10 (Vickers sertliği ve kırılma tokluğu), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). İki grafik yan yana yerleştirilerek WebP biçimine dönüştürülmüştür."
};

const brightfieldDarkfieldGuide: StrapiPost = {
  "id": -2027010102,
  "title": "Aydınlık Alan ve Karanlık Alan Mikroskopisi",
  "slug": "aydinlik-alan-ve-karanlik-alan-mikroskopi",
  "excerpt": "Metalografide aydınlık alan ve karanlık alanın çalışma prensipleri, yüzey kusurlarının görünürlüğü ve LM2000D için gözlem modu seçimi.",
  "date": "2027-01-01",
  "articleType": "article",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/reflected-bf-df-schematic.webp",
    "alternativeText": "Aydınlık ve karanlık alan yansımalı ışık yolları için temsili şema"
  },
  "localEditorial": true,
  "contentBlocks": "Parlatılmış bir metal yüzeyde seçilemeyen ince bir çizik, aydınlatma yöntemi değiştiğinde belirginleşebilir. Metalurjik mikroskopide kullanılan aydınlık ve karanlık alan modları aynı numuneyi farklı kontrast mekanizmalarıyla gösterir. Bu nedenle gözlem modu, incelemeyi yapan kişinin hangi özelliği aradığına göre seçilmelidir.\n\n## Aydınlık alan: genel yüzey ve mikroyapı\nYansımalı aydınlık alanda ışık objektif üzerinden numuneye ulaşır. Düz ve yansıtıcı bölgeler objektife daha fazla ışık geri gönderir; yüzeydeki çukur, sınır veya farklı yansıtma özelliğine sahip alanlar farklı tonlarda belirir. Parlatılmış veya uygun şekilde dağlanmış metal kesitlerinin genel değerlendirmesi için iyi bir başlangıçtır.\n\n## Karanlık alan: kontrastı artırmak\nKaranlık alanda eğik gelen ışığın düzgün yüzeyden yansıyan büyük bölümü objektifin toplama açısına girmez. Çizikler, gözenek kenarları ve yüzeydeki bazı düzensizliklerin saçtığı ışık ise görüntüde parlak alanlar yaratabilir. Bu yöntem, aydınlık alanda zor ayırt edilen yüzey özelliklerini görünür kılabilir. Parlak bir iz tek başına çatlak teşhisi değildir: polisaj izi, toz veya dağlama sonucu da benzer görünebilir. Görüntü kontrastından derinlik veya yüzey pürüzlülüğü değeri doğrudan çıkarılmamalıdır.\n\n## İki modu aynı numunede kullanmak\nÖnce düşük büyütmede genel alanı kaydedin; şüpheli konumu belirleyin. Aynı konum ve uygun objektifle karanlık alan görüntüsünü alın. Modlar farklı ışık yollarını kullandığından görüntü pozlaması ayrıca ayarlanmalıdır. Ölçüm gereken durumlarda ölçek kalibrasyonu ve ilgili yöntemle doğrulama önemlidir.\n\n[LM2000D (S-APO) ters metalurjik mikroskop](/products/lm2000d-s-apo) kataloğumuzda her iki mod ve basit polarizasyon desteğiyle yer alır. Ürün sayfası yansımalı Köhler aydınlatmayı ve 5×–50× standart plan yarı apokromatik objektifleri, 100× seçeneğini ise opsiyonel olarak listeler. Numune boyutu, gerekli çalışma mesafesi, karanlık alan objektif uyumu ve kamera donanımı teklif aşamasında teyit edilmelidir.\n\nKaynaklar: [Evident, Reflected Darkfield Microscopy](https://evidentscientific.com/en/microscope-resource/knowledge-hub/techniques/darkfieldreflect); [Leica Microsystems, Metallography](https://www.leica-microsystems.com/en/science-lab/industrial/metallography-an-introduction); [KesioLabs LM2000D](/products/lm2000d-s-apo).\n\nKapak: Aydınlık ve karanlık alan ışık yollarını karşılaştıran özgün, temsili şema. Ölçüm veya mikrograf değildir."
};

const ultrasonicDryCouplingNews: StrapiPost = {
  "id": -2027010201,
  "title": "Ultrasonik Muayenede Kuru Temas",
  "slug": "ultrasonik-muayenede-kuru-temas",
  "excerpt": "29 Aralık tarihli araştırma, çelik yüzeyleri sıvı temas maddesi kullanmadan taramaya yönelik tekerlekli akustik temas yöntemini karşılaştırdı.",
  "date": "2027-01-02",
  "articleType": "news",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/ultrasonic-dry-wheel-concept.webp",
    "alternativeText": "Çelik levha üzerinde kuru temaslı tekerlekli ultrasonik probun temsili şeması"
  },
  "localEditorial": true,
  "contentBlocks": "Bir çelik yüzeyin ultrasonik taramasında prob ile iş parçası arasındaki ince hava aralığı, ses enerjisinin aktarımını zorlaştırır. Geleneksel temaslı ölçümlerde bu aralık sıvı veya jel ile doldurulur. Chao Ding ve çalışma arkadaşlarının 29 Aralık 2026 tarihinde Measurement Science and Technology dergisinde yayımlanan çalışması, taramayı kolaylaştırabilecek tekerlekli bir kuru temas düzenini araştırdı.\n\n## Akustik temas için malzeme seçimi\n\nSes enerjisinin farklı malzemelerin sınırından geçişi, malzemelerin akustik empedansına ve sesin bu tabakalarda ne ölçüde zayıfladığına bağlıdır. Ekip, lastik tekerleğin temas katmanında kullanılabilecek malzemeleri karşılaştırdı. Yayının özetinde %5 silika katkılı silikon kauçuk için 0,93 dB/mm zayıflama katsayısı ve uygun empedans eşleşmesi raporlandı. Bu sonuç, araştırmadaki malzeme ve deney koşullarına aittir.\n\n## Çelik levhada karşılaştırma\n\nAraştırmacılar kademeli bir levhada kalınlık ölçümleri yaptı; Q235 sınıfı çelik levhadaki yapay kusurları da sıvı temaslı yöntemle karşılaştırdı. Sabit noktalarda yapılan kuru temaslı yapay kusur ölçümlerinde bildirilen en büyük hata %5,33'tü. Tespit edilebilen en küçük yapay kusurun alanı, denenen kusurlar arasında 12,56 mm² oldu.\n\nBu sayılar bir cihazın her malzeme ve kusur tipindeki tespit sınırını veya üretim hattındaki ölçüm doğruluğunu göstermez. Çalışmanın özeti, çelik yapıların sıvı temas maddesi kullanılmadan otomatik taranabilmesi için bir araştırma yaklaşımı sunuyor.\n\n## Endüstriyel muayeneye etkisi\n\nGelecekte benzer düzenekler değerlendirilirken yüzey pürüzlülüğü, hareket sırasındaki temas kararlılığı, prob seçimi ve gerçek kusurlar üzerinde doğrulama önem taşır. Mevcut endüstriyel ölçümlere yönelik cihaz seçenekleri için [iş ortağımız TEMS Mühendislik'in ultrasonik test ekipmanı kataloğu](https://temsmuhendislik.com/urun-kategori/5-ultrasonik-hata-dedektorleri/) incelenebilir. Çalışmadaki tekerlekli prototip bu katalogdaki bir ürün olarak sunulmuyor.\n\nKaynak: [Ding ve diğerleri, Measurement Science and Technology, 29 Aralık 2026](https://doi.org/10.1088/1361-6501/aeceb8); cilt 38, 016003 (2027). Haber yayıncının erişilebilir makale özetine dayanır.\n\nKapak: KesioLabs tarafından hazırlanan temsili kuru temas şeması. Araştırma düzeneğinin fotoğrafı veya teknik çizimi değildir."
};

const ultrasonicThicknessGuide: StrapiPost = {
  "id": -2027010202,
  "title": "Ultrasonik Kalınlık Ölçer Nasıl Seçilir?",
  "slug": "ultrasonik-kalinlik-olcer-secimi",
  "excerpt": "Tek yüzeyden et kalınlığı ölçümü için prob, ölçüm aralığı, ses hızı kalibrasyonu ve kaplama koşullarını değerlendirin.",
  "date": "2027-01-02",
  "articleType": "article",
  "category": {
    "title": "Malzeme",
    "slug": "malzeme"
  },
  "coverImage": {
    "url": "/editorial/articles/ultrasonic-thickness-pulse-echo.webp",
    "alternativeText": "Bir çelik levhada ultrasonik darbenin gidiş dönüş yolunu gösteren temsili şema"
  },
  "localEditorial": true,
  "contentBlocks": "Bir borunun iç yüzeyine ulaşmadan kalan metal et kalınlığını ölçmek gerektiğinde kumpasla ölçüm her zaman mümkün değildir. Ultrasonik kalınlık ölçer, uygun malzeme ve prob koşullarında tek taraftan ölçüm yapabilmesiyle bu sorunu çözer. Cihaz seçimi, beklenen en küçük ve en büyük kalınlıkla birlikte numunenin malzemesine ve yüzeyine bağlıdır.\n\n## Ses darbesinden kalınlığa\n\nDarbe-yankı yönteminde probdan çıkan kısa ses darbesi malzemeye girer, arka yüzeyden yansır ve proba geri ulaşır. Malzeme içindeki gidiş-dönüş süresi t, ses hızı v ise kalınlık d = v × t / 2 bağıntısıyla bulunur. Cihaz ve prob kaynaklı gecikmeler ölçüm yöntemine göre düzeltilir. Prob ile yüzey arasındaki ince hava aralığını gidermek için genellikle temas jeli kullanılır.\n\n## Kalibrasyon neden önemlidir?\n\nSes hızı alaşım, yapı ve sıcaklığa göre değişir. Aynı cihaz farklı malzemelerde kullanıldığında uygun ses hızı ve sıfır ayarı olmadan hatalı sonuç verebilir. Hassas kalınlık ölçümü için aynı malzemeden, hedef aralığa yakın, kalınlığı bilinen iki referans numuneyle kalibrasyon yapılması ve ardından ara kalınlıktaki bir referansla kontrol edilmesi yararlıdır. Ölçüm yöntemi, prob ve üretici talimatlarıyla uyumlu olmalıdır.\n\n## Prob, yüzey ve ölçüm modu\n\nİnce levhalar, kalın dökümler, pürüzlü korozyon yüzeyleri ve küçük çaplı borular aynı probu gerektirmeyebilir. Yüksek frekans kısa ses darbelerine yardımcı olabilir; ancak sesin zayıfladığı malzemelerde daha düşük frekans gerekebilir. Kalınlık ölçümü kaplamalı yüzeyden yapılacaksa, uygun prob ve yankı ölçüm modunun kaplama etkisini nasıl ele aldığını cihaz üreticisinden doğrulayın. Ölçerin ekrandaki çözünürlüğü, gerçek ölçüm doğruluğu ile aynı değildir.\n\n## Katalogdaki iki cihazı karşılaştırmak\n\nİş ortağımız TEMS Mühendislik'in ürün sayfasında [Leeb Uee930](https://temsmuhendislik.com/urun/uee930-serisi-ultrasonik-kalinlik-olcer/), proba bağlı 1–350 mm aralık ve 0,01 mm çözünürlükle listeleniyor. [Leeb Uee962](https://temsmuhendislik.com/urun/uee962-serisi-ultrasonik-kalinlik-olcer/) için 0,12–1800 mm aralık, en fazla 0,001 mm çözünürlük ve A/B tarama modları belirtiliyor. Bunlar katalog değerleridir; tüm aralığın tek probla ve aynı doğrulukla elde edildiği anlamına gelmez. Kaplamalı, eğri veya pürüzlü iş parçasında uygulanabilir ölçüm aralığı ve aksesuarlar ayrıca teyit edilmelidir.\n\nTeklif istemeden önce malzemeyi, yüzey durumunu, yaklaşık kalınlık aralığını, ölçülen parçanın en küçük eğrilik yarıçapını ve sıcaklığını belirtin. Düzenli korozyon takibi yapılacaksa aynı ölçüm noktalarının tekrar bulunabilmesi ve kayıtların izlenebilirliği de önem taşır. KesioLabs'ın [iş ortakları](/temsilcilikler) sayfasında TEMS Mühendislik'in teknik ekipman kapsamına ulaşabilirsiniz.\n\n## Teknik kaynaklar\n\n- [Evident — Ultrasonik kalınlık ölçümüne giriş](https://ims.evidentscientific.com/en/applications/introductory-ultrasonics/introduction-thickness-gauging).\n- [Evident — Ses hızı ve sıfır kalibrasyonu](https://ims.evidentscientific.com/en/learn/ndt-tutorials/thickness-gauge/zero-calibration).\n- [Evident — Ölçüm doğruluğunu etkileyen etkenler](https://ims.evidentscientific.com/en/learn/ndt-tutorials/thickness-gauge/factors).\n- [TEMS Mühendislik — Ultrasonik kalınlık ölçer ve hata dedektörü kataloğu](https://temsmuhendislik.com/urun-kategori/5-ultrasonik-hata-dedektorleri/).\n\nKapak: Darbe-yankı ilkesini gösteren özgün temsili şema; ölçüm verisi değildir."
};

export function approvedEditorialNews(): StrapiPost[] { return [article, silicaGlassNews, ductileWearNews, fdmCylinderNews, inconelVickersNews, fdmRasterNews, modularDesignNews, yZipperNews, duplexCastNews, microscopeSelectionGuide, tungstenCarbideNews, brightfieldDarkfieldGuide, ultrasonicDryCouplingNews, ultrasonicThicknessGuide]; }
