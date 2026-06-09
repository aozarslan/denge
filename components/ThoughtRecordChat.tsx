"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { INTRO, STEPS } from "@/lib/thoughtRecordFlow";
import { ack, buildSummary } from "@/lib/mockCoach";
import { detectRisk, type RiskCategory } from "@/lib/safety";
import { addMood, addRecord, getConsent, newId } from "@/lib/store";
import type { ThoughtRecord, ThoughtRecordDraft } from "@/lib/types";
import CrisisBanner from "./CrisisBanner";

interface Message {
  role: "coach" | "user";
  text: string;
}

export default function ThoughtRecordChat() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<ThoughtRecordDraft>({});
  const [input, setInput] = useState("");
  const [risk, setRisk] = useState<RiskCategory | null>(null);
  const [done, setDone] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!getConsent()) {
      router.replace("/onboarding");
      return;
    }
    setReady(true);
    setMessages([
      { role: "coach", text: INTRO },
      { role: "coach", text: STEPS[0].question },
    ]);
  }, [router]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, risk, done]);

  if (!ready) return null;

  const currentStep = STEPS[stepIndex];

  function pushCoach(text: string) {
    setMessages((m) => [...m, { role: "coach", text }]);
  }

  function finalize(d: ThoughtRecordDraft) {
    const record: ThoughtRecord = {
      id: newId(),
      situation: d.situation ?? "",
      automaticThought: d.automaticThought ?? "",
      emotion: d.emotion ?? "",
      intensityBefore: d.intensityBefore ?? 0,
      evidenceFor: d.evidenceFor ?? "",
      evidenceAgainst: d.evidenceAgainst ?? "",
      balancedThought: d.balancedThought ?? "",
      intensityAfter: d.intensityAfter ?? 0,
      createdAt: new Date().toISOString(),
    };
    addRecord(record);
    addMood({
      id: newId(),
      score: Math.min(10, Math.max(1, Math.round((100 - record.intensityAfter) / 10))),
      note: "Düşünce kaydı sonrası",
      createdAt: record.createdAt,
    });
    pushCoach(buildSummary(record));
    setDone(true);
  }

  function handleSend() {
    const text = input.trim();
    if (!text || done || risk) return;

    // 1) GÜVENLİK KONTROLÜ — her şeyden önce, her kullanıcı turunda
    const detected = detectRisk(text);
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    if (detected) {
      setRisk(detected); // CBT akışını durdur → güvenlik modu
      return;
    }

    // 2) scale doğrulama
    let nextDraft: ThoughtRecordDraft;
    if (currentStep.kind === "scale") {
      const n = Number(text.replace(",", "."));
      if (Number.isNaN(n) || n < 0 || n > 100) {
        pushCoach("0 ile 100 arasında bir sayı yazar mısın?");
        return;
      }
      nextDraft = { ...draft, [currentStep.field]: Math.round(n) };
    } else {
      nextDraft = { ...draft, [currentStep.field]: text };
    }
    setDraft(nextDraft);

    // 3) ilerle / bitir
    const next = stepIndex + 1;
    if (next < STEPS.length) {
      pushCoach(ack(stepIndex));
      pushCoach(STEPS[next].question);
      setStepIndex(next);
    } else {
      finalize(nextDraft);
    }
  }

  function restart() {
    setMessages([
      { role: "coach", text: STEPS[0].question },
    ]);
    setStepIndex(0);
    setDraft({});
    setDone(false);
    setRisk(null);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Düşünce Kaydı</h1>
          {!done && !risk && (
            <p className="text-xs text-slate-400">Adım {stepIndex + 1}/{STEPS.length}</p>
          )}
        </div>
        <Link href="/dashboard" className="text-sm font-medium text-denge-700 hover:underline">
          Panelim →
        </Link>
      </header>

      <div
        ref={scrollRef}
        className="h-[58vh] space-y-3 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4"
      >
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={
                m.role === "user"
                  ? "max-w-[80%] rounded-2xl rounded-br-sm bg-denge-600 px-4 py-2 text-sm text-white"
                  : "max-w-[80%] rounded-2xl rounded-bl-sm bg-denge-50 px-4 py-2 text-sm text-slate-800"
              }
            >
              {m.text}
            </div>
          </div>
        ))}

        {risk && (
          <div className="pt-2">
            <CrisisBanner category={risk} />
          </div>
        )}

        {done && (
          <div className="mt-2 rounded-2xl border border-denge-200 bg-denge-50 p-4 text-sm">
            <p className="text-slate-700">Bu kaydı panelinde tekrar görebilirsin.</p>
            <div className="mt-3 flex gap-2">
              <Link
                href="/dashboard"
                className="rounded-xl bg-denge-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Panele git
              </Link>
              <button
                onClick={restart}
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-denge-700 ring-1 ring-denge-200"
              >
                Yeni kayıt
              </button>
            </div>
          </div>
        )}
      </div>

      {!risk && !done && (
        <div className="mt-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            inputMode={currentStep.kind === "scale" ? "numeric" : "text"}
            placeholder={currentStep.kind === "scale" ? "0–100 arası bir sayı" : "Yanıtını yaz…"}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-denge-500"
          />
          <button
            onClick={handleSend}
            className="rounded-xl bg-denge-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Gönder
          </button>
        </div>
      )}
    </div>
  );
}
