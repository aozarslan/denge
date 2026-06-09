// ⚠️ PROTOTİP STUB. Gerçek koç yanıtları Faz 2'de katmanlı güvenlikli LLM
// (Claude) ajanından gelecek. Burada deterministik, tanı-içermeyen, empatik
// kısa onaylamalar üretiyoruz.

import type { ThoughtRecord } from "./types";

const ACKS = [
  "Paylaştığın için teşekkürler.",
  "Seni duyuyorum.",
  "Bunu fark etmen değerli.",
  "Anlıyorum, bu kolay değil.",
  "Bunu dile getirmen güzel.",
];

export function ack(index: number): string {
  return ACKS[index % ACKS.length];
}

export function buildSummary(record: ThoughtRecord): string {
  const diff = record.intensityBefore - record.intensityAfter;
  const change =
    diff > 0
      ? `Duygunun şiddeti ${record.intensityBefore}'den ${record.intensityAfter}'e indi — küçük de olsa bir aralık açtın.`
      : diff < 0
        ? "Şu an duygu biraz daha güçlü hissedilmiş olabilir; bu da tamamen normal."
        : "Duygunun şiddeti aynı kaldı; bazen fark etmek bile ilk adımdır.";

  return (
    `Birlikte güzel bir tur attık. Şunu yakaladın: "${record.automaticThought}" ` +
    `düşüncesine karşılık daha dengeli bir bakış → "${record.balancedThought}". ` +
    `${change} Bu kaydı dilediğinde panelinden tekrar görebilirsin.`
  );
}
