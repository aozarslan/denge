// Prototip kalıcılığı: localStorage. Faz 2'de KVKK-uyumlu şifreli backend.
import type { MoodLog, ThoughtRecord } from "./types";

const K_CONSENT = "denge.consent.v1";
const K_RECORDS = "denge.records.v1";
const K_MOODS = "denge.moods.v1";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getConsent(): boolean {
  return read<boolean>(K_CONSENT, false);
}

export function setConsent(value: boolean): void {
  write(K_CONSENT, value);
}

export function getRecords(): ThoughtRecord[] {
  return read<ThoughtRecord[]>(K_RECORDS, []);
}

export function addRecord(record: ThoughtRecord): void {
  const all = getRecords();
  all.unshift(record);
  write(K_RECORDS, all);
}

export function getMoods(): MoodLog[] {
  return read<MoodLog[]>(K_MOODS, []);
}

export function addMood(mood: MoodLog): void {
  const all = getMoods();
  all.unshift(mood);
  write(K_MOODS, all);
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}
