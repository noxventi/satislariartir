# Sağlık açılış sayfası: anahtar kelime araştırması (29 Kasım 2026)

Kaynak: OpenSEO (`get_keyword_metrics`, iki sorgu, toplam yaklaşık 300 ifade; `research_keywords`, beş tohum).
Türkiye, Türkçe, aylık ortalama Google arama hacmi. TBM değerleri aracın dolar cinsinden tahminidir; teklif değildir.
Hacim dönmeyen ifadeler listeye alınmadı. Sayfa: `/doktorlar-icin-seo/` (`src/pages/doktorlar-icin-seo.astro`).

Genel tablo: hekimlerin ajans ararken yazdığı ifadelerin hacmi düşük (çoğu ayda 10 ile 170 arası), niyeti yüksek.
Geniş ifadeler (`seo ajansı`, `sosyal medya ajansı`) kalabalık ve pahalı; sağlık sözcüğüyle daraltılmadan açılmamalı.

## Reklam grupları için kümeler

`?konu=` sütunu, o reklam grubunun son adresine eklenecek parametredir; sayfa başlığının ilk satırı aramayla aynı sözü taşır.

### 1. Doktor SEO (`?konu=seo`)
| İfade | Aylık arama | TBM ($) |
|---|---|---|
| doktorlar için seo | 170 | 1,76 |
| doktor seo | 70 | 2,23 |
| diş hekimleri için seo | 30 | 3,56 |
| medikal seo | 10 | 5,74 |

### 2. Doktor web sitesi (`?konu=web`)
| İfade | Aylık arama | TBM ($) |
|---|---|---|
| doktor web sitesi | 110 | 1,18 |
| doktor web tasarım | 90 | 2,20 |
| doktor web sitesi tasarımı | 40 | veri yok |
| doktor web sayfası | 30 | 1,21 |
| diş hekimi web sitesi | 30 | 0,55 |
| doktorlar için web sitesi | 20 | veri yok |
| diş kliniği web sitesi | 20 | 1,64 |
| doktor web sitesi fiyatları | 10 | veri yok |
| doktor web sitesi örnekleri | 10 | 0,92 |
| doktor kişisel web sitesi | 10 | veri yok |
| hastane web tasarım | 10 | veri yok |

Dikkat: `doktor sitesi` (22.200) ve `doktorlar sitesi` (22.200) hasta ve konut aramalarıdır; negatif kelime olmalı.

### 3. Sağlık ajansı (`?konu=ajans`)
| İfade | Aylık arama | TBM ($) |
|---|---|---|
| sağlık reklam ajansı | 90 | 1,81 |
| sağlık ajansı | 70 | 4,02 |
| medikal ajans | 30 | 11,84 |
| diş kliniği reklam ajansı | 30 | 6,87 |
| medikal pazarlama | 20 | 1,09 |
| dental pazarlama | 20 | veri yok |
| diş kliniği reklam | 20 | 20,53 |
| doktor danışmanlık | 20 | 0,34 |
| doktor reklam | 20 | veri yok |
| doktor ajansı | 10 | 4,55 |
| medikal reklam ajansı | 10 | 1,07 |
| hastane reklam ajansı | 10 | veri yok |
| sağlık sektöründe dijital pazarlama | 10 | veri yok |

Not: bu aramayı yapan hekim reklam arıyor. Sayfanın üst alanı tam bu soruya cevap verir: “Reklam vermeniz gerekmiyor.”
Diş hekimleri için `?konu=dis`, klinik yöneticileri için `?konu=klinik` kullanılabilir.

### 4. Instagram ve sosyal medya (`?konu=instagram`)
| İfade | Aylık arama | TBM ($) |
|---|---|---|
| doktor sosyal medya | 20 | 1,04 |
| doktorlar için sosyal medya | 20 | veri yok |
| diş hekimi instagram | 20 | veri yok |
| doktor sosyal medya yönetimi | 10 | 2,83 |
| instagram reels hazırlama | 50 | veri yok |

### 5. Google Haritalar (`?konu=harita`)
Hekime özel harita araması ölçülmedi (hacim dönmedi). Genel ifadeler çok geniş, hekim dışı kitle ağırlıklı:
`google haritalar seo` 210 (1,67), `yerel seo` 210 (2,04), `harita seo` 90 (1,02), `google maps seo` 50 (2,39),
`google harita kaydı` 320 (0,68), `google haritalara işletme ekleme` 1.000 (1,00). Ayrı grup açılacaksa dar eşleme ve
sağlık dışı aramalar için negatif liste gerekir.

### 6. Sağlık turizmi (ayrı sayfa önerilir)
| İfade | Aylık arama | TBM ($) |
|---|---|---|
| sağlık turizmi reklam ajansı | 1.000 | 3,13 |
| sağlık turizmi ajansı | 320 | 8,21 |
| sağlık turizmi dijital pazarlama | 170 | 4,43 |
| sağlık turizmi web sitesi | 30 | 3,05 |

Bu kümenin hacmi öbürlerinden büyük, ama niyeti farklı (yetki belgeli kurum, yabancı dil, başka mevzuat). `/doktorlar-icin-seo/`
sağlık turizmini anlatmıyor; bu aramalar için ayrı bir açılış sayfası ya da `/sektorler/saglik-turizmi/` daha doğru olur.
`sağlık turizmi ajansı` aramasının bir bölümü hasta getiren aracı kurum arıyor olabilir.

## Bilgi amaçlı aramalar (reklam için değil, sayfadaki sorular için)
`sağlık reklam yönetmeliği` 70, `doktor reklam yasağı` 50, `sağlıkta reklam yasağı` 20, `doktor sosyal medya yönetmeliği` 20,
`diş hekimi reklam yasağı` 10, `sağlık reklam yasağı` 10. Sayfadaki “Doktorlar reklam verebilir mi?” sorusu bunlara cevap verir.

## Geniş ifadeler (sağlıkla daraltılmadan açılmamalı)
`seo ajansı` 6.600 (4,53), `istanbul seo ajansı` 2.900 (6,96), `dijital pazarlama ajansı` 2.400 (3,96), `sosyal medya ajansı` 2.400 (4,60),
`sosyal medya yönetimi` 1.900 (2,96), `seo hizmeti` 1.600 (4,84), `seo danışmanlığı` 1.300 (3,36), `google reklam ajansı` 1.300 (7,47),
`ankara seo ajansı` 1.000 (2,89), `geo ajansı` 480 (2,74), `ai seo` 390 (3,79), `geo seo` 260 (2,69), `yapay zeka seo` 210 (2,44).

## Negatif kelime önerileri
doktor sitesi, doktorlar sitesi, randevu, mhrs, hastane adları (acıbadem, medicana, medipol), maaş, atama, taban puan,
iş ilanı, dizi (doktorlar dizisi), satılık, kiralık, ücretsiz, kurs, eğitim, nedir.

## Hacim dönmeyen, yine de denenebilecek ifadeler
doktorlar için web tasarım, hekim web sitesi, klinik web sitesi, klinik seo, sağlık seo, sağlık seo ajansı, diş hekimi seo,
diş kliniği seo, klinik dijital pazarlama, sağlık dijital pazarlama, doktor dijital pazarlama, doktor instagram yönetimi,
sağlık sosyal medya ajansı, doktor google haritalar. Araç bunlar için rakam vermedi; geniş eşlemeyle değil, öbek eşlemeyle
küçük bütçeyle denenip arama terimleri raporuna göre karar verilebilir.

## İkinci ölçüm: ajans aramayan hekimin yazdıkları (29 Kasım 2026, yaklaşık 190 ifade)

Ajans arayan hekim aramaları az olduğu için, hekimin ve klinik sahibinin başka ne yazdığına bakıldı. Aylık arama, Türkiye.

### Tanıtım kurallarını arayanlar (toplam yaklaşık 360)
sağlık bakanlığı reklam yönetmeliği 110, sağlık reklam yönetmeliği 70, muayenehane tabela yönetmeliği 70, doktor reklam yasağı 50,
doktor tabela yönetmeliği 40, sağlıkta reklam yasağı 20. Bilgi amaçlı, rekabet düşük. Sayfanın “Reklam yasak, bilgilendirmek
serbest” bölümü bu aramaya cevap verir.

### Klinik açanlar (toplam yaklaşık 1.100)
diş kliniği açma maliyeti 320, diş kliniği açma şartları 140, muayenehane açma şartları 70, klinik açma şartları 50,
poliklinik açma şartları 50, diş kliniği açmak 40, veteriner kliniği açmak 30, fizik tedavi merkezi açmak 20, muayenehane açmak 10.
İsim arayanlar: poliklinik isimleri 140, diş kliniği isimleri 70, klinik isimleri 40. Logo ve kartvizit: doktor logo 210,
diş hekimi kartvizit 140, doktor kartvizit 70. Bilgi amaçlı; önce rehber yazısı, sonra açılış sayfası daha doğru olur.

### Sağlık turizmi (ilk ölçümle birlikte toplam yaklaşık 2.900)
sağlık turizmi yetki belgesi 880, sağlık turizmi teşvikleri 170, sağlık turizmi yetki belgesi nasıl alınır 140,
sağlık turizmi nasıl yapılır 70, medikal turizm 70, sağlık turizmi yetki belgesi şartları 40. Ayrı sayfa ister.

### Komşu meslekler (toplam yaklaşık 330)
psikolog web sitesi 90, psikolog instagram 90, diyetisyen instagram 70, diyetisyen web sitesi 50, diyetisyen reklam 20,
veteriner web sitesi 10. Hekim değiller; sayfanın dili “hekim” üzerine kurulu, ayrı başlık gerekir.

### Platform kullanan hekimler
doktortakvimi doktor girişi 210, doktortakvimi fiyat 20. (doktortakvimi 12.100 ve doktorsitesi 6.600 hasta aramasıdır.)
Rakip marka ifadesi; reklam metninde marka adı kullanılamaz, yalnız deneme olarak düşünülebilir.

### Geniş, hekim dışı kitle ağırlıklı (bu sayfa için önerilmez)
google yorum silme 2.400, randevu sistemi 2.400, web sitesi fiyatları 1.900, google haritalara yer ekleme 1.600,
seo fiyatları 720, online randevu sistemi 390, sosyal medya yönetimi fiyatları 260, hasta takip programı 140.
özel muayenehane 590 ve özel muayenehane ücretleri 390 hasta aramasıdır.

### Güzellik merkezleri (hekim değil; ayrı karar)
güzellik merkezi açma şartları 320, güzellik merkezi isimleri 210, güzellik merkezi açmak 70.
