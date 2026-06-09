# Denge — Modül 1: Düşünce Kaydı (Thought Record) Akışı

> İlk CBT modülü. Bilişsel yeniden yapılandırmanın çekirdeği. Konuşma temelli,
> yapılandırılmış bir state machine olarak işler; her turda risk kontrolü çalışır.
> Klinik akış lansman öncesi lisanslı psikolog onayından geçmeli.

---

## 1. Ne zaman bu modüle yönlendirilir? (kişiselleştirme — tanı DEĞİL)

Kullanıcı **belirli bir olaya bağlı, sıkıntı veren bir düşünce/yorum** dile
getirdiğinde (ruminasyon, kendini eleştiri, felaketleştirme sinyali). Düşük
enerji/kaçınma baskınsa → Davranışsal Aktivasyon; yoğun anlık panik → nefes/
topraklama. Bu seçim durum eşleştirmesidir, tanı değildir.

## 2. Akış (state machine)

Her adım: kısa psikoeğitim → açık uçlu Sokratik soru → kullanıcı yanıtı → kaydet.
**Her kullanıcı turunda risk sınıflandırıcı çalışır; tetiklenirse → güvenlik modu
(`crisis-protocol.md`), modül askıya alınır.**

| # | State | Amaç | Örnek Sokratik soru (TR) |
|---|---|---|---|
| 1 | `situation` | Tetikleyici olayı somutlaştır | "Bu hissi başlatan an neydi? Nerede, ne oldu?" |
| 2 | `auto_thought` | Otomatik düşünceyi yakala | "O an aklından tam olarak ne geçti?" |
| 3 | `emotion` | Duygu + şiddet (0-100) | "Bu düşünce hangi duyguyu uyandırdı? 0-100 arası ne kadar güçlüydü?" |
| 4 | `distortion` | Çarpıtmayı nazikçe adlandır (opsiyonel) | "Bu düşünce belki 'hep/hiç' ya da 'felaketleştirme' kalıbına uyuyor olabilir mi?" |
| 5 | `evidence_for` | Lehte kanıt | "Bu düşünceyi destekleyen somut kanıt ne?" |
| 6 | `evidence_against` | Aleyhte kanıt | "Peki bu düşünceyle çelişen, gözden kaçırdığın bir şey var mı?" |
| 7 | `balanced_thought` | Dengeli alternatif | "Tüm bunları bir araya koyunca, daha dengeli/gerçekçi bir bakış ne olurdu?" |
| 8 | `re_rate` | Duyguyu yeniden ölç | "Şimdi aynı duygu 0-100 arası ne kadar güçlü?" |
| 9 | `reflect_save` | Özet + kayıt + takdir | Kısa özet, kaydı sakla, küçük bir pekiştirme. |

Kullanıcı zorlanırsa adımı bölebilir, örnek verebilir, "geç" diyebilir. Asla
zorlama; tempoyu kullanıcı belirler.

## 3. Tool şeması (ajan araçları)

```json
{
  "name": "save_thought_record",
  "description": "Tamamlanan düşünce kaydını saklar.",
  "parameters": {
    "situation": "string",
    "automatic_thought": "string",
    "emotion": "string",
    "emotion_intensity_before": "integer (0-100)",
    "distortions": "string[]  // opsiyonel",
    "evidence_for": "string",
    "evidence_against": "string",
    "balanced_thought": "string",
    "emotion_intensity_after": "integer (0-100)",
    "created_at": "ISO-8601"
  }
}
```

```json
{
  "name": "log_mood",
  "description": "Bağımsız ruh hâli check-in kaydı (zaman serisi takip).",
  "parameters": {
    "mood_score": "integer (1-10)",
    "note": "string  // opsiyonel",
    "created_at": "ISO-8601"
  }
}
```

## 4. Dashboard'a bağlantı (B2C öz-takip)

- `emotion_intensity_before` vs `after` → "bu egzersiz işe yaradı mı" mikro-geri bildirim.
- Düşünce kayıtları listesi + zaman içindeki ruh hâli trendi.
- Sık görülen çarpıtmaların özeti (kullanıcının kendi içgörüsü için, etiket/tanı değil).

## 5. Güvenlik & sınır kuralları (modüle özel)

- Her turda risk kontrolü; tetik → modülü bırak, güvenlik modu.
- Travma/istismar içeriği derinleşirse: doğrula, derine kazma, uzmana yönlendir.
- Modül "iyileştirme/tedavi" olarak sunulmaz; "düşünceleri birlikte gözden
  geçirme" pratiği olarak çerçevelenir.
