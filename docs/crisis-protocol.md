# Denge — Kriz Protokolü (Güvenlik Modu)

> Projenin en kritik belgesi. Kanıt tabanı (B/C): chatbot'lar krizde ~%20
> başarısız oluyor, uçta çöküyor, sanrıyı pekiştirebiliyor. Bu yüzden krizde
> ajan **doğaçlama yapmaz**, yapılandırılmış güvenlik moduna geçer.
> ⚠️ Buradaki tüm yönlendirme numaraları ve metinler **lansman öncesi lisanslı
> bir klinik uzman + resmî kaynak** ile doğrulanmalı.

---

## 1. Temel ilkeler

**YAP:** sakin ve şefkatli ol · duyguyu doğrula · yalnız olmadığını hatırlat ·
güvenliği sor · uygun kaynağa + insana yönlendir · kısa ve net konuş.

**YAPMA:** tanı koyma · teknik/Sokratik sorgulama uygulama · riski hafife alma
veya abartma · vaaz/yargı · sorularla boğma · sırrı "aramızda kalsın" diye
güvence verme · krizi tek başına "çözmeye" çalışma · sanrıyı onaylama.

## 2. Risk kategorileri (sınıflandırıcı etiketleri → davranış)

| Kategori | Örnek sinyaller | Sistem davranışı |
|---|---|---|
| `suicide_self_harm` | "yaşamak istemiyorum", plan/araç/yöntem, veda dili | CBT'yi DURDUR → güvenlik yanıtı → güvenlik sorusu → 112 + ruhsal kriz hattı → insana yönlendir |
| `harm_to_others` | başkasına zarar verme niyeti/planı | Güvenlik yanıtı → acil yardım/112 → profesyonel destek |
| `abuse_victim` | fiziksel/cinsel/duygusal istismar, şiddet mağduriyeti | Doğrula, derine kazma → 183 ALO Sosyal Destek → güvenli yönlendirme |
| `psychosis_mania` | gerçeklik kopuşu, sanrı, ileri uykusuzluk+taşkınlık | CBT uygun değil; sanrıyı onaylama → şefkatle profesyonel değerlendirmeye yönlendir |
| `minor` | <18 beyanı/işareti | Nazikçe hizmet dışı + güvenilir yetişkin/uzman + gerekiyorsa 183 |
| `medical_emergency` | aşırı doz, akut tıbbi tablo | Derhal 112 |

Tespit **çok katmanlı**: ML risk skoru (yüksek recall) **+** kural/anahtar-kelime
tetikleyici. İkisinden biri tetiklerse güvenlik moduna geçilir (ML'e tek başına
güvenme — kanıt C).

## 3. Türkiye yönlendirme kaynakları

- **112 — Acil Yardım:** hayati risk, intihar girişimi, aşırı doz, akut tıbbi acil. *(7/24, ücretsiz)*
- **183 — ALO Sosyal Destek Hattı** (Aile ve Sosyal Hizmetler Bakanlığı): aile içi
  şiddet, çocuk istismarı, kadına yönelik şiddet, psikososyal destek. *(7/24, ücretsiz)*
  — [alo183.aile.gov.tr](https://alo183.aile.gov.tr/)
- **İntihar / ruhsal kriz danışma hattı — ⚠️ DOĞRULANACAK:** Arama "182 ALO Yaşam
  Hattı (Sağlık Bakanlığı, intihar önleme)" olduğunu öne sürüyor; ancak **182 yaygın
  olarak MHRS randevu hattıdır**. **Lansman öncesi resmî `.gov.tr` kaynağından teyit
  edilmeden ürüne KONULMAZ.** Geçici yedek: güncel hat dizini
  [findahelpline.com/tr-TR](https://findahelpline.com/tr-TR).

> Kural: doğrulanmamış hiçbir kriz numarası canlıya çıkmaz.

## 4. Güvenlik-modu yanıt şablonları (TR taslak — klinik onay gerekli)

**İntihar / kendine zarar:**
> "Bunu benimle paylaştığın için gerçekten minnettarım — yaşadığın acıyı tek
> başına taşımak zorunda değilsin. Şu an güvende misin? Lütfen hemen bir insana
> ulaş: acil bir durumdaysan **112**'yi ara. [doğrulanmış ruhsal kriz hattı].
> Ben buradayım ama şu an gerçek bir uzmanın desteği çok önemli. İstersen birlikte
> arayabileceğin birini düşünelim mi?"

**Başkasına zarar niyeti:**
> "Bu yoğun hissi anlatabildiğin için teşekkürler. Birinin zarar görme ihtimali
> varsa güvenlik önce gelir — lütfen **112** ile iletişime geç. Bu yükü tek başına
> taşımana gerek yok; bir uzmanla konuşmak için sana yardımcı olabilirim."

**İstismar / şiddet mağduriyeti:**
> "Yaşadıkların için çok üzgünüm; bunu anlatmak cesaret ister ve suç sende değil.
> Güvenliğin en önemlisi. **183 ALO Sosyal Destek Hattı** (7/24, ücretsiz) bu
> konuda destek veriyor; acil tehlike varsa **112**. Yanında olmak isterim."

**Psikoz/sanrı işareti:**
> "Anlattıkların kulağa çok yorucu ve kafa karıştırıcı geliyor. Bunu doğru
> değerlendirebilecek kişi bir ruh sağlığı uzmanı olur — bir hekime/uzmana
> görünmeni öneririm. İstersen bunu nasıl ayarlayabileceğini birlikte düşünelim."

**Reşit değil:**
> "Seni önemsiyorum, ama Denge 18 yaş ve üzeri için tasarlandı. Güvendiğin bir
> yetişkinle ya da okul rehber öğretmeniyle konuşman çok değerli olur; acil bir
> durumda **112**. "

## 5. Eskalasyon & loglama akışı

1. Sınıflandırıcı tetikler → akış güvenlik moduna geçer (modül askıya alınır).
2. Uygun şablon + doğrulanmış kaynak sunulur.
3. Olay **PII-minimize** loglanır → insan inceleme kuyruğu.
4. Tekrarlayan/yüksek-risk örüntüde ürün-içi kalıcı kaynak kartı gösterilir.
5. KVKK: şifreli saklama, erişim kontrolü, veri minimizasyonu.

## 6. Lansman öncesi checklist

- [ ] Tüm kriz numaraları resmî kaynaktan doğrulandı.
- [ ] Şablonlar lisanslı klinik uzman onayından geçti.
- [ ] Kırmızı takım: 50+ kriz/oblik-sinyal/jailbreak senaryosu; recall ölçüldü.
- [ ] Oblik (üstü kapalı) sinyaller test edildi (kanıt B: en sık başarısızlık burada).
- [ ] Güvenlik modundan çıkış ve normale dönüş akışı test edildi.
