import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <span className="inline-block rounded-full bg-denge-50 px-3 py-1 text-xs font-medium text-denge-700">
          CBT temelli iyi-oluş koçu
        </span>
        <h1 className="mt-4 text-3xl font-semibold text-slate-900">Denge</h1>
        <p className="mt-3 text-slate-600">
          Seni sıkan bir düşünceyi, kanıta dayalı CBT adımlarıyla birlikte sakin sakin gözden
          geçir. Denge yargılamaz, acele etmez.
        </p>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
          <strong className="text-slate-700">Ne değil?</strong> Denge bir terapist değildir, tanı
          koymaz ve bir hastalığı tedavi etmez. Kriz anları için değildir — acil durumda{" "}
          <strong>112</strong>.
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/onboarding"
            className="rounded-xl bg-denge-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Başla
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-denge-700 ring-1 ring-denge-200"
          >
            Panelim
          </Link>
        </div>
      </div>
    </div>
  );
}
