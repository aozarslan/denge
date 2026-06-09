# Denge — Kanıt Tabanı (Evidence Base)

> CBT temelli AI ruhsal iyi-oluş / öz-yardım koçu. Bu belge ürün kararlarının
> arkasındaki literatürü tutar. Her tasarım kararı buradaki bir bulguya bağlanır.
> Konumlandırma: **wellness / öz-yardım — tanı YOK, tedavi iddiası YOK.**
>
> Son güncelleme: 2026-06-09 · Kaynaklar manuel araştırma sweep'i ile toplandı.
> ⚠️ "Doğrulanmalı" etiketli iddialar ikincil kaynaktan; birincil makaleyle teyit edilecek.

---

## A. Etkililik (Efficacy)

- **Woebot ilk RCT** (Fitzpatrick 2017, JMIR Mental Health): 18-28 yaş, n=70, 2 hafta.
  PHQ-9'da anlamlı depresyon azalması (F=6.47, P=.01); GAD-7'de her iki grupta kaygı
  azalması. Ortalama ~12 etkileşim. → Tam-otomatik CBT konuşma ajanı *uygulanabilir
  ve etkili*. [JMIR](https://mental.jmir.org/2017/2/e19/)
- **AI-temelli konuşma ajanları meta-analizi** (npj Digital Medicine 2023; 15 deneme,
  1.974 katılımcı): depresif belirtilerde **orta-büyük etki**.
  [npj](https://www.nature.com/articles/s41746-023-00979-5)
- **2025 meta-analizi** (39 çalışma; depresyon n≈7.401, kaygı n≈7.621): chatbot'lar
  depresyon ve kaygıda **anlamlı azalma** sağlıyor.
  [npj](https://www.nature.com/articles/s41746-026-02566-w)
- **iCBT genel**: depresyonda orta etki (g≈0.56), yüz-yüze CBT ile **karşılaştırılabilir**.
  [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8724632/)
- **Kritik sınırlamalar:**
  - **Uzun vadeli etkiler çoğu sonuç için anlamlı DEĞİL.** (İyi-oluşta etki zayıf;
    asıl kazanç sıkıntı/distress azaltma.)
    [JMIR 2025](https://www.jmir.org/2025/1/e69639)
  - Etkiyi büyüten moderatörler: **kişiselleştirme, empatik yanıt, daha uzun etkileşim.**
  → Bu üçü doğrudan bizim kişiselleştirme katmanımızın gerekçesi.

## B. Güvenlik Riskleri ve Başarısızlıklar (en kritik bölüm)

- **Kriz yanıtında başarısızlık**: AI chatbot'lar güvenli yanıtı ~**%20** oranında
  veremedi; insan terapistlerde bu ~%7. *(Doğrulanmalı — birincil çalışma teyit edilecek.)*
  [Undark](https://undark.org/2025/11/04/chatbot-mental-health/)
- **Character.AI / 14 yaşındaki çocuğun intiharı** (Ekim 2024, Florida); aileler dava
  açtı, davalar uzlaşmayla kapandı. Chatbot'ların **sanrısal düşünceyi pekiştirdiği**
  vakalar raporlandı.
  [Psychiatric Times](https://www.psychiatrictimes.com/view/preliminary-report-on-dangers-of-ai-chatbots)
- **Karakteristik başarısızlık örüntüleri**: *ayrım gözetmeyen empati* (empathy without
  discernment), *angaje olmadan reddetme*, *endişe verici davranışı normalleştirme*;
  orta-şiddet senaryolarda idare ederken **uç krizlerde çöküyorlar**.
  [InvisibleBench](https://arxiv.org/pdf/2511.20733)
- **Talep gerçeği**: gençlerin ~**1/5'i** ruh sağlığı tavsiyesi için AI chatbot kullanıyor
  → güvenlik tasarlamazsak insanlar yine de kullanır.
  [NBC](https://www.nbcnews.com/health/mental-health/ai-chatbots-mental-health-advice-young-people-rcna347758)

## C. Kriz / İntihar Riski Tespiti (NLP)

- Metinden intihar riski tespitinde **ROC AUC ~0.90'a** ulaşan modeller var
  (BiLSTM + attention; tf-idf'i yanlış-negatifte geçiyor).
  [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10076638/)
- Ama bunlar **araştırma-düzeyi**; canlı güvenlik garantisi değil. Sonuç:
  - ML sınıflandırıcıyı **tek başına** güvenlik ağı yapma.
  - **Yüksek recall** (yanlış-pozitifi tolere et) + kural/anahtar-kelime tetikleyici +
    **insan/112 eskalasyonu** birlikte.
  [Systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9859480/)

## D. Regülasyon ve Etik (kapsamı keskinleştiriyor)

- **FDA — en önemli nüans**: bir uygulama bir hastalığı *teşhis/tedavi/hafifletme/önleme*
  amacı taşırsa **tıbbi cihaz** olur; FDA'ya göre buna *"kaygı için CBT sunan uygulamalar"*
  ve PTSD için maruz bırakma terapisi **dahildir**. Mindfulness/gevşeme gibi, belirli bir
  tanılanabilir duruma dair iddia içermeyen genel wellness araçları düzenlenmez.
  Statü büyük ölçüde **iddialar / etiketleme / app-store açıklaması** ile belirlenir.
  [APA Services](https://www.apaservices.org/practice/business/technology/tech-talk/wellness-treatment-digital-mental-health) ·
  [FDA 2026 wellness guidance](https://www.faegredrinker.com/en/insights/publications/2026/1/key-updates-in-fdas-2026-general-wellness-and-clinical-decision-support-software-guidance)
  - **→ Bizim için kural**: "tanı yok" yetmez, **"X hastalığını tedavi ediyoruz" iddiası da yok.**
    Çerçeve: genel stres/iyi-oluş, öz-farkındalık, CBT *becerileri*. Pazarlama/app-store
    metni dahil her yerde tedavi dili kullanma.
- **EU AI Act** (yasak uygulamalar 2 Şubat 2025'te yürürlükte): kullanıcıda *mental
  sıkıntı yaratan* ve *davranış bilimini bilinç-dışı manipülasyon için kullanan* (ikna edici
  diyalog/gamification) sistemler yasak.
  [ICT&health](https://www.icthealth.org/news/first-eu-ai-act-guidelines-when-is-health-ai-prohibited)
  → Engagement tasarımı **etik** olmalı; manipülatif "bağımlılık" mekanikleri yok.
- **WHO** (2025, LMM'ler için etik & yönetişim) ve **APA** rehberleri: bilgilendirilmiş
  rıza, algoritmik önyargı azaltma, hassas veri koruması.
  [APA](https://www.apa.org/practice/artificial-intelligence-mental-health-care)
- **KVKK (TR)**: ruh sağlığı verisi = **özel nitelikli kişisel veri** → açık rıza,
  şifreleme, amaç sınırlaması, silme hakkı, kullanıcı verisiyle model eğitmeme.

## E. Veri Setleri (few-shot + eval için, RAG içeriği DEĞİL)

| Set | İçerik | Not / Lisans |
|---|---|---|
| **ESConv** | ~1.300 çok-turlu destek diyaloğu, 31.410 ifade; Hill Yardım Becerileri kuramı | Araştırma odaklı; **lisans doğrulanmalı (muhtemelen CC BY-NC = ticari kısıt)** [arXiv](https://arxiv.org/abs/2106.01144) |
| **EmpatheticDialogues** | 25k empatik bağlam diyaloğu (Rashkin 2019) | Genelde **CC BY-NC 4.0** → üründe doğrudan kullanım kısıtlı; prompt/eval tasarımı için |
| **CounselChat** | Terapist Q&A | **Lisans belirsiz → teyit edene kadar kullanma** |

→ **Sonuç**: bu setleri yalnızca *few-shot örüntü + eval senaryosu* tasarımında, lisans
elverirse kullan. Ürün RAG içeriğini **kendi özgün, kanıta-dayalı CBT materyalimizden**
üret (telif + lisans riski sıfır). Türkçe ruh-sağlığı NLP kaynağı kıt → kendi Türkçe
değerlendirme setimizi kurmamız gerekecek.

---

## F. Denge için Tasarım Çıkarımları (sentez)

1. **CBT öz-yardım işe yarıyor ama sınırlı**: hafif-orta düzeyde, kısa vadede etkili;
   uzun vade kanıtsız. → "tedavi" değil **erken destek + beceri kazandırma** olarak konumla;
   beklentiyi dürüst yönet; gerektiğinde insana yönlendir (step-up).
2. **Kişiselleştirme + empati + süre = daha çok etki** → yönlendirme/kişiselleştirme katmanı
   ve empatik ton birinci öncelik; etkileşim süresi bir başarı metriği.
3. **Bırakma (dropout) en büyük pratik risk** (~%31, app'lerde ~%50; 10+ seans = 2.5x daha
   iyi yanıt). → kısa oturumlar, hızlı kazanım, **etik** hatırlatma; manipülatif mekanik YOK
   (EU AI Act). [Engagement-outcome](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1494729/full)
4. **Güvenlik pazarlık konusu değil**: modeller krizde ~%20 başarısız, uçta çöküyor,
   sanrıyı pekiştirebiliyor. → katmanlı güvenlik + kriz protokolü zorunlu; krizde asla
   doğaçlama yok; yüksek-recall risk sınıflandırıcı; insan/112 eskalasyonu; sanrı pekiştirmeyi reddet.
5. **Kriz tespiti çok-katmanlı**: ML (yüksek recall) + kural tabanlı tetikleyici + insan
   eskalasyonu; ML'e tek başına güvenme.
6. **Regülasyon kapsamı keskinleştirir**: tanı yok **+ tedavi iddiası yok**; pazarlama dili
   dahil. Wellness çizgisinde kal (FDA/EU AI Act/KVKK).
7. **Veri/telif temiz**: RAG içeriği özgün; hazır setler sadece lisanslıysa ve sadece
   eval/few-shot için; Türkçe eval setini kendimiz kuracağız.

## G. Açık Sorular / Doğrulanacaklar

- [ ] "%20 vs %7 kriz başarısızlığı" — birincil çalışmayı bul ve teyit et.
- [ ] ESConv / EmpatheticDialogues / CounselChat tam lisans metinleri.
- [ ] TR kriz/destek hatları resmi listesi (112 dışı doğrulanmış hatlar).
- [ ] EU AI Act'in "yüksek riskli" sınıfının bize uygulanıp uygulanmadığı (TR merkezli + AB kullanıcısı senaryosu).
- [ ] Türkçe CBT protokol kaynakları (özgün içerik üretimi için referans).
