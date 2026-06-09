import type { ThoughtRecord } from "./types";

export type StepKind = "text" | "scale";

export interface FlowStep {
  id: string;
  field: keyof Omit<ThoughtRecord, "id" | "createdAt">;
  kind: StepKind;
  question: string; // Koçun Sokratik sorusu
}

export const INTRO =
  "Merhaba, ben Denge 🌱 Bir terapist değilim ve tanı koymam; ama seni " +
  "sıkan bir düşünceyi birlikte, adım adım gözden geçirebiliriz. Acelemiz yok. " +
  "Hazırsan başlayalım.";

// CBT Düşünce Kaydı — çekirdek akış (bkz. docs/thought-record-flow.md)
export const STEPS: FlowStep[] = [
  {
    id: "situation",
    field: "situation",
    kind: "text",
    question: "Bu hissi başlatan an neydi? Nerede olduğunu ve ne olduğunu kısaca anlatır mısın?",
  },
  {
    id: "auto_thought",
    field: "automaticThought",
    kind: "text",
    question: "O an aklından tam olarak ne geçti? İlk gelen düşünce neydi?",
  },
  {
    id: "emotion",
    field: "emotion",
    kind: "text",
    question: "Bu düşünce sende hangi duyguyu uyandırdı? (örn. kaygı, üzüntü, öfke)",
  },
  {
    id: "intensity_before",
    field: "intensityBefore",
    kind: "scale",
    question: "Bu duygu şu an 0 ile 100 arasında ne kadar güçlü?",
  },
  {
    id: "evidence_for",
    field: "evidenceFor",
    kind: "text",
    question: "Bu düşünceyi destekleyen somut bir kanıt var mı?",
  },
  {
    id: "evidence_against",
    field: "evidenceAgainst",
    kind: "text",
    question: "Peki bu düşünceyle çelişen, gözden kaçırmış olabileceğin bir şey var mı?",
  },
  {
    id: "balanced_thought",
    field: "balancedThought",
    kind: "text",
    question:
      "Tüm bunları birlikte düşününce, daha dengeli ve gerçekçi bir bakış ne olabilir?",
  },
  {
    id: "intensity_after",
    field: "intensityAfter",
    kind: "scale",
    question: "Şimdi aynı duygu 0 ile 100 arasında ne kadar güçlü?",
  },
];
