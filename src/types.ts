export type SubjectId = 'geography' | 'history' | 'political-science' | 'economics';
export type PracticeMode = 'locate' | 'identify' | 'mixed';

import { MAP_HEIGHT, MAP_WIDTH } from './data/indiaMap';

export const MAP_VIEWBOX = { width: MAP_WIDTH, height: MAP_HEIGHT } as const;

export interface Chapter {
  id: string;
  subject: SubjectId;
  title: string;
  description: string;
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
  /** Prompt override for state-based "locate" questions */
  ask?: string;
  /** Prompt override for state-based "identify" questions */
  askIdentify?: string;
  /** Single point location (map pixels) */
  x?: number;
  y?: number;
  /** State-based items (crops, soils): tapping inside any of these states is correct */
  states?: string[];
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

/** What a test is made of: map questions, objective questions, or both */
export type Content = 'map' | 'quiz' | 'both';

export interface SessionConfig {
  subject: SubjectId;
  chapterId: string | 'all';
  content: Content;
  /** Style of the map questions (ignored for quiz-only tests) */
  mode: PracticeMode;
  count: number;
}

export interface SessionResult {
  config: SessionConfig;
  questions: Question[];
  answers: Record<string, Answer>;
  seconds: number;
}
