export interface ThoughtRecord {
  id: string;
  situation: string;
  automaticThought: string;
  emotion: string;
  intensityBefore: number; // 0-100
  evidenceFor: string;
  evidenceAgainst: string;
  balancedThought: string;
  intensityAfter: number; // 0-100
  createdAt: string; // ISO-8601
}

export interface MoodLog {
  id: string;
  score: number; // 1-10
  note?: string;
  createdAt: string; // ISO-8601
}

export type ThoughtRecordDraft = Partial<Omit<ThoughtRecord, "id" | "createdAt">>;
