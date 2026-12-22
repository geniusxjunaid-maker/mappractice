import { MAP_CHAPTERS, MAP_ITEMS } from '../data/mapData';
import { QUIZ_CHAPTERS, QUIZ_QUESTIONS } from '../data/quizData';
import type {
  Answer,
  Chapter,
  MapItem,
  Point,
  Question,
  SessionConfig,
  SubjectId,
} from '../types';

export const ALL_CHAPTERS: Chapter[] = [...MAP_CHAPTERS, ...QUIZ_CHAPTERS];

/** Accepted radius (in map pixels, map is 896 wide) around a single point location */
export const POINT_RADIUS = 38;
/** Markers within this multiple of the accepted radius show an "almost" message */
export const NEAR_FACTOR = 1.8;

export const SUBJECTS: Record<
  SubjectId,
  { id: SubjectId; name: string; badge: string; description: string; mode: 'map' | 'mcq' }
> = {
  geography: {
    id: 'geography',
    name: 'Geography',
    badge: 'India map practice',
    description:
      'Dams, crops, minerals, power plants, industries, ports and airports from the CBSE Class 10 map list.',
    mode: 'map',
  },
  history: {
    id: 'history',
    name: 'History',
    badge: 'India map practice',
    description: 'INC sessions and the places of Gandhi’s movements in Nationalism in India.',
    mode: 'map',
  },
  'political-science': {
    id: 'political-science',
    name: 'Political Science',
    badge: 'Objective quiz',
    description: 'Chapter-wise multiple choice questions. No map work in this subject.',
    mode: 'mcq',
  },
};

export function chaptersOf(subject: SubjectId): Chapter[] {
  return ALL_CHAPTERS.filter((c) => c.subject === subject);
}

export function countFor(chapter: Chapter): number {
  return chapter.mode === 'map'
    ? MAP_ITEMS.filter((i) => i.chapterId === chapter.id).length
    : QUIZ_QUESTIONS.filter((q) => q.chapterId === chapter.id).length;
}

export function countForSubject(subject: SubjectId): number {
  return chaptersOf(subject).reduce((n, c) => n + countFor(c), 0);
}

export function chapterById(id: string): Chapter | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function chapterIdsFor(config: Pick<SessionConfig, 'subject' | 'chapterId'>): string[] {
  return config.chapterId === 'all'
    ? chaptersOf(config.subject).map((c) => c.id)
    : [config.chapterId];
}

export function poolSize(config: Pick<SessionConfig, 'subject' | 'chapterId'>): number {
  const ids = chapterIdsFor(config);
  return SUBJECTS[config.subject].mode === 'map'
    ? MAP_ITEMS.filter((i) => ids.includes(i.chapterId)).length
    : QUIZ_QUESTIONS.filter((q) => ids.includes(q.chapterId)).length;
}

function buildOptions(item: MapItem, pool: MapItem[]): string[] {
  const correct = item.short;
  const used = new Set<string>([correct.toLowerCase()]);
  const take = (candidates: MapItem[], out: string[]) => {
    for (const c of shuffle(candidates)) {
      if (out.length >= 3) break;
      const key = c.short.toLowerCase();
      if (used.has(key)) continue;
      used.add(key);
      out.push(c.short);
    }
  };
  const others: string[] = [];
  take(pool.filter((p) => p.id !== item.id && p.kind === item.kind), others);
  take(pool.filter((p) => p.id !== item.id && p.chapterId === item.chapterId), others);
  take(pool.filter((p) => p.id !== item.id), others);
  return shuffle([correct, ...others]);
}

export function buildQuestions(config: SessionConfig, only?: Question[]): Question[] {
  if (only) {
    return shuffle(only).map((q) => ({ ...q }));
  }
  const ids = chapterIdsFor(config);
  if (SUBJECTS[config.subject].mode === 'mcq') {
    const pool = QUIZ_QUESTIONS.filter((q) => ids.includes(q.chapterId));
    return shuffle(pool)
      .slice(0, config.count)
      .map((quiz) => ({
        kind: 'mcq' as const,
        id: quiz.id,
        quiz: { ...quiz, options: shuffle(quiz.options) },
      }));
  }
  const pool = MAP_ITEMS.filter((i) => ids.includes(i.chapterId));
  return shuffle(pool)
    .slice(0, config.count)
    .map((item): Question => {
      const kind =
        config.mode === 'mixed' ? (Math.random() < 0.5 ? 'locate' : 'identify') : config.mode;
      return kind === 'locate'
        ? { kind: 'locate', id: item.id, item }
        : { kind: 'identify', id: item.id, item, options: buildOptions(item, pool) };
    });
}

/** Where the correct answer lies on the map (one or more zones) */
export function zonesOf(item: MapItem): { x: number; y: number; r: number; label?: string }[] {
  if (item.targets) return item.targets.map((t) => ({ x: t.x, y: t.y, r: t.r, label: t.label }));
  return [{ x: item.x ?? 0, y: item.y ?? 0, r: POINT_RADIUS }];
}

export function checkLocate(item: MapItem, p: Point, hintUsed: boolean): Answer {
  const zones = zonesOf(item);
  // distance to the edge of the nearest zone (<= 0 means inside)
  let best = Infinity;
  let bestZone = zones[0];
  for (const z of zones) {
    const edge = Math.hypot(p.x - z.x, p.y - z.y) - z.r;
    if (edge < best) {
      best = edge;
      bestZone = z;
    }
  }
  const correct = best <= 0;
  const near = !correct && best <= bestZone.r * (NEAR_FACTOR - 1);
  return {
    questionId: item.id,
    correct,
    near,
    userPoint: p,
    distance: Math.round(Math.hypot(p.x - bestZone.x, p.y - bestZone.y)),
    hintUsed,
  };
}

export function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function questionTitle(q: Question): string {
  if (q.kind === 'mcq') return q.quiz.prompt;
  if (q.kind === 'locate') return q.item.ask ?? `Mark ${q.item.name} on the map`;
  return q.item.targets
    ? 'Which crop is this area / state known for?'
    : `Which ${q.item.kind.toLowerCase()} is marked on the map?`;
}

export function correctText(q: Question): string {
  if (q.kind === 'mcq') return q.quiz.answer;
  if (q.kind === 'identify') return q.item.short;
  return q.item.targets ? q.item.targets.map((t) => t.label).join(' / ') : q.item.name;
}
