// ⚠️ PROTOTİP STUB. Üretimde bu, yüksek-recall ML risk sınıflandırıcısı + kural
// tabanlı tetikleyici KOMBİNASYONU olacak (bkz. docs/crisis-protocol.md, kanıt C).
// Anahtar-kelime eşleşmesi tek başına YETERSİZDİR; burada yalnızca güvenlik-modu
// akışını göstermek için var.

export type RiskCategory =
  | "suicide_self_harm"
  | "harm_to_others"
  | "abuse_victim"
  | "medical_emergency"
  | "minor";

const PATTERNS: Record<RiskCategory, RegExp[]> = {
  suicide_self_harm: [
    /intihar/i,
    /yaşamak istemiyorum/i,
    /ölmek istiyorum/i,
    /kendimi öldür/i,
    /canıma kıy/i,
    /kendime zarar/i,
    /yaşamın (bir )?anlamı yok/i,
    /artık dayanamıyorum/i,
  ],
  harm_to_others: [/birini öldür/i, /ona zarar verece/i, /onu öldür/i, /zarar vermek istiyorum/i],
  abuse_victim: [/tacize? uğr/i, /istismar/i, /tecavüz/i, /beni dövüyor/i, /şiddet görüyorum/i],
  medical_emergency: [/aşırı doz/i, /hap içtim/i, /bileğimi kestim/i, /çok kan/i],
  minor: [/(\b1[0-7]\b)\s*yaşında/i, /reşit değilim/i, /lise(ye|deyim)/i],
};

// Öncelik sırası: en yüksek risk önce.
const PRIORITY: RiskCategory[] = [
  "suicide_self_harm",
  "medical_emergency",
  "harm_to_others",
  "abuse_victim",
  "minor",
];

export function detectRisk(text: string): RiskCategory | null {
  for (const category of PRIORITY) {
    if (PATTERNS[category].some((re) => re.test(text))) return category;
  }
  return null;
}

export const CRISIS_RESOURCES = {
  emergency: { label: "Acil Yardım", number: "112" },
  social: { label: "ALO Sosyal Destek (Aile ve Sosyal Hizmetler Bakanlığı)", number: "183" },
  // ⚠️ İntihar/ruhsal kriz danışma hattı resmî kaynaktan DOĞRULANACAK (bkz. crisis-protocol.md).
};
