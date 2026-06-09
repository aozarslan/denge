# Denge — Bilgilendirilmiş Rıza + KVKK Aydınlatma (Taslak)

> ⚠️ **Bu bir hukuki tavsiye değildir.** Lansman öncesi KVKK/sağlık hukuku
> uzmanı bir avukat tarafından onaylanmalı. Aşağısı mühendislik/ürün taslağıdır.

---

## 1. Onboarding — Bilgilendirilmiş Rıza (kullanıcının görüp onaylayacağı)

Kullanıcı kaydolurken net ve sade dille şunları görür ve **ayrı ayrı** onaylar:

- **Denge nedir / ne değildir:** Denge, BDT (CBT) ilkelerine dayalı bir
  iyi-oluş ve öz-yardım **koçudur**. **Terapi, tedavi ya da tıbbi hizmet
  değildir; tanı koymaz.** Lisanslı bir uzmanın yerini tutmaz.
- **Yapay zeka:** Yanıtları bir yapay zeka üretir; hata yapabilir.
- **Acil durumlar için değildir:** Kriz/acil durumda Denge'yi kullanma —
  **112**'yi ara veya bir uzmana/yakınına ulaş.
- **Yaş:** Hizmet **18 yaş ve üzeri** içindir. Yaşını teyit ediyorum. ☐
- **Bağımlılık/yerine koyma yok:** Düzenli desteğe ihtiyaç duyuyorsan bir
  ruh sağlığı uzmanına başvurmanı öneririz.

Onay kutuları (örnek):
- ☐ Denge'nin terapi/tedavi olmadığını, tanı koymadığını anladım.
- ☐ 18 yaşından büyüğüm.
- ☐ Aydınlatma metnini okudum; **özel nitelikli verilerimin** işlenmesine ve
  yurt dışındaki hizmet sağlayıcılara aktarımına **açık rıza** veriyorum.
- ☐ (Opsiyonel) Hizmeti geliştirmek için anonimleştirilmiş verimin kullanımına izin veriyorum.

## 2. KVKK Aydınlatma Metni (taslak iskelet)

**Veri Sorumlusu:** [Şirket/marka adı, iletişim, KEP/e-posta].

**İşlenen veriler:**
- Hesap/kimlik: e-posta, takma ad.
- **Özel nitelikli kişisel veri (sağlık):** ruh hâli kayıtları, düşünce
  kayıtları, konuşma içerikleri, ölçek (PHQ-9/GAD-7) yanıtları.
- Teknik: cihaz/log verisi, kullanım metrikleri.

**İşleme amaçları:** koçluk hizmetinin sunulması, kişiselleştirme, güvenlik
(kriz tespiti), hizmet iyileştirme (yalnızca anonim + açık rıza ile).

**Hukuki sebep:** Özel nitelikli veriler **yalnızca açık rıza** ile işlenir
(KVKK m.6). Açık rıza her zaman geri çekilebilir.

**Aktarım:** LLM/altyapı hizmeti yurt dışındaki sağlayıcılardan alınıyorsa
(örn. model API'si) bu, **yurt dışına aktarım**dır ve KVKK m.9 kapsamında
**açık rıza** gerektirir. Sağlayıcıyla **veri işleme sözleşmesi (DPA)** +
"**verinle model eğitilmez**" taahhüdü zorunlu. İçeriklere mümkün olduğunca
**PII redaksiyonu** uygulanır.

**Saklama:** [süre]; amaç ortadan kalkınca silinir/anonimleştirilir.

**Haklarınız (KVKK m.11):** bilgi talep etme, düzeltme, **silme**, işlemeye
itiraz, açık rızayı geri çekme. Başvuru: [kanal].

**Güvenlik:** at-rest şifreleme, TLS, RBAC, erişim logları, veri minimizasyonu.

## 3. Mühendislik notları

- Rıza **versiyonlanır**; her kullanıcı için hangi rıza sürümünü onayladığı
  zaman damgasıyla saklanır.
- "Açık rıza" KVKK'da **özgür irade + bilgilendirilmiş + belirli konuya
  ilişkin** olmalı → tek bir "kabul et" değil, ayrık onaylar.
- Silme hakkı gerçek olmalı: kullanıcı verisini ve türevlerini (embedding vb.)
  silebilen bir akış kur.
- Çocuk/ergen koruması: 18+ kapısı + şüpheli durumda nazik ret.
