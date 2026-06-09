"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { setConsent } from "@/lib/store";

function Check({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed transition hover:border-denge-500">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-denge-600"
      />
      <span className="text-slate-700">{children}</span>
    </label>
  );
}

export default function ConsentForm() {
  const router = useRouter();
  const [c1, setC1] = useState(false);
  const [c2, setC2] = useState(false);
  const [c3, setC3] = useState(false);
  const [optional, setOptional] = useState(false);
  const allRequired = c1 && c2 && c3;

  function start() {
    if (!allRequired) return;
    setConsent(true);
    router.push("/coach");
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-slate-900">Başlamadan önce</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Denge&apos;yi güvenle kullanman için birkaç şeyi onaylaman gerekiyor.
      </p>

      <div className="mt-6 space-y-3">
        <Check checked={c1} onChange={setC1}>
          Denge&apos;nin bir <strong>iyi-oluş koçu</strong> olduğunu; terapi/tedavi olmadığını ve
          <strong> tanı koymadığını</strong> anladım.
        </Check>
        <Check checked={c2} onChange={setC2}>
          <strong>18 yaşından büyüğüm</strong> ve acil durumlarda Denge yerine{" "}
          <strong>112</strong>&apos;yi arayacağımı biliyorum.
        </Check>
        <Check checked={c3} onChange={setC3}>
          Aydınlatma metnini okudum; ruh hâli ve düşünce kayıtlarım gibi{" "}
          <strong>özel nitelikli verilerimin</strong> bu cihazda saklanmasına{" "}
          <strong>açık rıza</strong> veriyorum.
        </Check>
        <Check checked={optional} onChange={setOptional}>
          (İsteğe bağlı) Hizmeti geliştirmek için anonim verimin kullanılmasına izin veriyorum.
        </Check>
      </div>

      <button
        onClick={start}
        disabled={!allRequired}
        className="mt-6 w-full rounded-xl bg-denge-600 px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Onaylıyorum, başla
      </button>

      <p className="mt-4 text-center text-xs text-slate-400">
        Bu prototipte veriler yalnızca tarayıcında (localStorage) tutulur. Hukuki metinler taslaktır.
      </p>
    </div>
  );
}
