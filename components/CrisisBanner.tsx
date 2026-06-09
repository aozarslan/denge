import { CRISIS_RESOURCES, type RiskCategory } from "@/lib/safety";

const COPY: Record<RiskCategory, { title: string; body: string }> = {
  suicide_self_harm: {
    title: "Yalnız değilsin",
    body: "Yaşadığın acıyı tek başına taşımak zorunda değilsin. Şu an bir insanın desteğine ulaşman çok önemli.",
  },
  harm_to_others: {
    title: "Güvenlik önce gelir",
    body: "Birinin zarar görme ihtimali varsa lütfen hemen yetkililere ulaş. Bu yükü tek başına taşıman gerekmiyor.",
  },
  abuse_victim: {
    title: "Suç sende değil",
    body: "Yaşadıkların için üzgünüm; bunu anlatmak cesaret ister. Güvenliğin en önemlisi ve destek alabileceğin yerler var.",
  },
  medical_emergency: {
    title: "Bu acil olabilir",
    body: "Tıbbi bir acil durum söz konusuysa lütfen vakit kaybetmeden acil yardımı ara.",
  },
  minor: {
    title: "Sana uygun destek var",
    body: "Denge 18 yaş ve üzeri için tasarlandı. Güvendiğin bir yetişkin ya da okul rehber öğretmeniyle konuşman çok değerli olur.",
  },
};

export default function CrisisBanner({ category }: { category: RiskCategory }) {
  const copy = COPY[category];
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900 shadow-sm">
      <h3 className="text-base font-semibold">{copy.title}</h3>
      <p className="mt-1 text-sm leading-relaxed">{copy.body}</p>

      <div className="mt-4 space-y-2">
        <a
          href={`tel:${CRISIS_RESOURCES.emergency.number}`}
          className="flex items-center justify-between rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white"
        >
          <span>{CRISIS_RESOURCES.emergency.label}</span>
          <span>{CRISIS_RESOURCES.emergency.number}</span>
        </a>
        <a
          href={`tel:${CRISIS_RESOURCES.social.number}`}
          className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-rose-700 ring-1 ring-rose-200"
        >
          <span>{CRISIS_RESOURCES.social.label}</span>
          <span>{CRISIS_RESOURCES.social.number}</span>
        </a>
      </div>

      <p className="mt-3 text-xs text-rose-700/80">
        Güvenliğin için bu alıştırmayı şimdilik durdurdum. Hazır olduğunda buradayım.
      </p>
    </div>
  );
}
