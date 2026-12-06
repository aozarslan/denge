# Denge

> **English:** Denge is an AI self-help coach built on Cognitive Behavioral Therapy (CBT) principles with a safety-first, layered architecture (risk classifier → CBT agent → output guardrail) and a mandatory crisis protocol. It is a wellness tool, not a medical device, and it never diagnoses.

CBT (Bilişsel Davranışçı Terapi) ilkelerine dayalı **AI ruhsal iyi-oluş / öz-yardım koçu**.

## Ne olduğu / olmadığı

- ✅ Genel iyi-oluş + CBT **becerileri** kazandıran bir koç (wellness).
- ❌ Terapi, tedavi veya tıbbi cihaz **değil**. Tanı **koymaz**. Tedavi iddiası **yok**.
- ❌ Acil/kriz durumları için **değil** → `docs/crisis-protocol.md`.

## Çekirdek ilkeler (tartışılmaz)

1. **Tanı yok + tedavi iddiası yok** (FDA "wellness" çizgisi, EU AI Act, KVKK).
2. **Katmanlı güvenlik**: risk sınıflandırıcı → CBT ajanı → çıktı guardrail.
3. **Kriz protokolü zorunlu**: krizde doğaçlama yok, insana/112'ye yönlendir.
4. **Veri**: KVKK özel nitelikli veri — açık rıza, şifreleme, verisiyle model eğitme yok.
5. **Etik retention**: manipülatif/bağımlılık mekanikleri yok.

## Hedef

B2C bireysel · birincil dil Türkçe · pazar Türkiye (KVKK).

## Dokümanlar

| Dosya | İçerik |
|---|---|
| `docs/evidence-base.md` | Atıflı literatür: etkililik, güvenlik, regülasyon, veri setleri |
| `docs/system-prompt.md` | Çekirdek prompt + guardrail kuralları |
| `docs/crisis-protocol.md` | Kriz karar tablosu + güvenlik-modu yanıtları + TR hatları |
| `docs/consent-kvkk.md` | Bilgilendirilmiş rıza + KVKK aydınlatma (taslak) |
| `docs/thought-record-flow.md` | Modül 1: Düşünce Kaydı akışı + tool şeması |

## Yol haritası

- **Faz 0** (✅ devam ediyor): güvenlik & klinik omurga dokümanları, kanıt tabanı.
- **Faz 1**: Next.js iskeleti + auth + onboarding/rıza + Düşünce Kaydı modülü + öz-takip dashboard + güvenlik eval seti v0.
- **Faz 2**: kişiselleştirme/yönlendirme katmanı, ek modüller (davranışsal aktivasyon vb.), RAG.
- **Lansman öncesi**: klinik uzman onayı, kriz numaralarının resmî doğrulaması, kırmızı takım.

> ⚠️ Klinik içerik ve hukuki metinler lansman öncesi lisanslı psikolog + KVKK avukatı onayından geçmelidir. Bu repo mühendislik/ürün taslağıdır, hukuki/klinik tavsiye değildir.
