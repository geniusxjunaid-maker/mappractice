export type SubjectId = 'geography' | 'history' | 'political-science';
export type PracticeMode = 'locate' | 'identify' | 'mixed';

export const MAP_VIEWBOX = { width: 896, height: 1200 } as const;

export interface MapChapter {
  id: string;
  subject: SubjectId;
  title: string;
  description: string;
  mode: 'map';
}
export interface QuizChapter {
  id: string;
  subject: SubjectId;
  title: string;
  description: string;
  mode: 'mcq';
}
export type Chapter = MapChapter | QuizChapter;

export interface MapTarget {
  label: string;
  x: number;
  y: number;
  r: number;
}

export interface MapItem {
  id: string;
  chapterId: string;
  name: string;
  /** Short label used in answer options (e.g. "Tea") */
  short: string;
  kind: string;
  alias: string[];
  hint: string;
  fact: string;
  /** Prompt override for area/state questions */
  ask?: string;
  /** Single point location */
  x?: number;
  y?: number;
  /** Area / state locations (any one counts) */
  targets?: MapTarget[];
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface Point {
  x: number;
  y: number;
}

/** One question inside a running practice session */
export type Question =
  | { kind: 'locate'; id: string; item: MapItem }
  | { kind: 'identify'; id: string; item: MapItem; options: string[] }
  | { kind: 'mcq'; id: string; quiz: QuizQuestion };

export interface Answer {
  questionId: string;
  correct: boolean;
  /** 'near' = marker was close but outside the accepted zone */
  near?: boolean;
  userPoint?: Point;
  userOption?: string;
  distance?: number;
  hintUsed?: boolean;
  skipped?: boolean;
}

export interface SessionConfig {
  subject: SubjectId;
  chapterId: string | 'all';
  mode: PracticeMode;
  count: number;
}

export interface SessionResult {
  config: SessionConfig;
  questions: Question[];
  answers: Record<string, Answer>;
  seconds: number;
}
