"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getMoods, getRecords } from "@/lib/store";
import type { MoodLog, ThoughtRecord } from "@/lib/types";

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("tr-TR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function Dashboard() {
  const [records, setRecords] = useState<ThoughtRecord[]>([]);
  const [moods, setMoods] = useState<MoodLog[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRecords(getRecords());
    setMoods(getMoods());
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  const isEmpty = records.length === 0 && moods.length === 0;
  const trend = [...moods].slice(0, 14).reverse();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900">Panelim</h1>
        <Link
          href="/coach"
          className="rounded-xl bg-denge-600 px-4 py-2 text-sm font-semibold text-white"
        >
          + Yeni kayıt
        </Link>
      </header>

      {isEmpty ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-600">Henüz kaydın yok.</p>
          <p className="mt-1 text-sm text-slate-400">
            İlk düşünce kaydını oluşturduğunda burada görünür.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Ruh hâli trendi */}
          {trend.length > 0 && (
            <section>
              <h2 className="mb-3 text-sm font-semibold text-slate-700">
                Ruh hâli (son {trend.length})
              </h2>
              <div className="flex h-32 items-end gap-1 rounded-2xl border border-slate-200 bg-white p-3">
                {trend.map((m) => (
                  <div key={m.id} className="flex flex-1 flex-col items-center justify-end">
                    <div
                      className="w-full rounded-t bg-denge-500"
                      style={{ height: `${(m.score / 10) * 100}%` }}
                      title={`${m.score}/10 · ${formatDate(m.createdAt)}`}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Düşünce kayıtları */}
          <section>
            <h2 className="mb-3 text-sm font-semibold text-slate-700">
              Düşünce kayıtları ({records.length})
            </h2>
            <div className="space-y-3">
              {records.map((r) => (
                <article key={r.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{formatDate(r.createdAt)}</span>
                    <span>
                      {r.emotion}: {r.intensityBefore} →{" "}
                      <strong className="text-denge-700">{r.intensityAfter}</strong>
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500 line-through decoration-slate-300">
                    {r.automaticThought}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{r.balancedThought}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
