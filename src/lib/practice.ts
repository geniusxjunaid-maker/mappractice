import { CHAPTERS } from '../data/chapters';
import { MAP_ITEMS } from '../data/mapData';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { distanceToState, pointInState } from './geo';
import type {
  Answer,
  Chapter,
  Content,
  MapItem,
  Point,
  Question,
  SessionConfig,
  SubjectId,
} from '../types';

export const ALL_CHAPTERS: Chapter[] = CHAPTERS;
export const MIN_QUESTIONS = 10;

/** Accepted radius (in map pixels, map is 896 wide, ~3.4 km per pixel) around a single point location */
export const POINT_RADIUS = 28;
/** Markers within this multiple of the accepted radius show an "almost" message */
export const NEAR_FACTOR = 1.8;
/** State-based answers: a marker this close (px) to an accepted state counts as "almost" */
export const STATE_NEAR = 22;

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  badge: string;
  description: string;
}

export const SUBJECTS: Record<SubjectId, SubjectMeta> = {
  geography: {
    id: 'geography',
    name: 'Geography',
    badge: 'Maps + quiz',
    description:
      'Soils, dams, crops, minerals, power plants, industries, ports and airports on the map, plus chapter-wise MCQs.',
  },
  history: {
    id: 'history',
    name: 'History',
    badge: 'Maps + quiz',
    description: 'INC sessions and Gandhian movement places on the map, plus MCQs for all five chapters.',
  },
  'political-science': {
    id: 'political-science',
    name: 'Political Science',
    badge: 'Objective quiz',
    description: 'Chapter-wise multiple choice questions. No map work in this subject.',
  },
  economics: {
    id: 'economics',
    name: 'Economics',
    badge: 'Objective quiz',
    description: 'Development, sectors, money and credit, and globalisation. MCQs only, no map work.',
  },
};

export const SUBJECT_ORDER: SubjectId[] = ['geography', 'history', 'political-science', 'economics'];

export function chaptersOf(subject: SubjectId): Chapter[] {
  return ALL_CHAPTERS.filter((c) => c.subject === subject);
}

export interface Counts {
  map: number;
  quiz: number;
}

export function countsFor(subject: SubjectId, chapterId: string | 'all'): Counts {
  const ids = chapterIdsFor({ subject, chapterId });
  return {
    map: MAP_ITEMS.filter((i) => ids.includes(i.chapterId)).length,
    quiz: QUIZ_QUESTIONS.filter((q) => ids.includes(q.chapterId)).length,
  };
}

export function chapterById(id: string): Chapter | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}

/** Which kinds of content exist for this chapter / subject */
export function contentChoices(subject: SubjectId, chapterId: string | 'all'): Content[] {
  const c = countsFor(subject, chapterId);
  const out: Content[] = [];
  if (c.map > 0 && c.quiz > 0) out.push('both');
  if (c.map > 0) out.push('map');
  if (c.quiz > 0) out.push('quiz');
  return out;
}

/** Largest test that can be built (a map item can be asked twice: once as Locate, once as Identify) */
export function capacity(config: Pick<SessionConfig, 'subject' | 'chapterId' | 'content'>): number {
  const c = countsFor(config.subject, config.chapterId);
  return (config.content !== 'quiz' ? c.map * 2 : 0) + (config.content !== 'map' ? c.quiz : 0);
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

function locateQ(item: MapItem): Question {
  return { kind: 'locate', id: `${item.id}:locate`, item };
}
function identifyQ(item: MapItem, pool: MapItem[]): Question {
  return { kind: 'identify', id: `${item.id}:identify`, item, options: buildOptions(item, pool) };
}
function itemOf(q: Question): string {
  return q.kind === 'mcq' ? q.id : q.item.id;
}

/** Shuffle, then make sure the same map item is not asked twice in a row */
function spread(qs: Question[]): Question[] {
  const a = shuffle(qs);
  for (let i = 1; i < a.length; i++) {
    if (itemOf(a[i]) === itemOf(a[i - 1])) {
      const j = a.findIndex((q, k) => k > i && itemOf(q) !== itemOf(a[i - 1]) && itemOf(q) !== itemOf(a[i + 1] ?? q));
      if (j > -1) [a[i], a[j]] = [a[j], a[i]];
    }
  }
  return a;
}

function buildFresh(config: SessionConfig, count: number): Question[] {
  const ids = chapterIdsFor(config);
  const items = config.content === 'quiz' ? [] : MAP_ITEMS.filter((i) => ids.includes(i.chapterId));
  const mcqs =
    config.content === 'map'
      ? []
      : QUIZ_QUESTIONS.filter((q) => ids.includes(q.chapterId)).map(
          (quiz): Question => ({ kind: 'mcq', id: quiz.id, quiz: { ...quiz, options: shuffle(quiz.options) } }),
        );
  const primary: Question[] = [...mcqs];
  const extra: Question[] = [];
  for (const item of items) {
    const kind = config.mode === 'mixed' ? (Math.random() < 0.5 ? 'locate' : 'identify') : config.mode;
    const a = kind === 'locate' ? locateQ(item) : identifyQ(item, items);
    const b = kind === 'locate' ? identifyQ(item, items) : locateQ(item);
    primary.push(a);
    extra.push(b);
  }
  const chosen = shuffle(primary).slice(0, count);
  if (chosen.length < count) chosen.push(...shuffle(extra).slice(0, count - chosen.length));
  return spread(chosen);
}

/** Every test has at least MIN_QUESTIONS questions (when the chapter has enough material) */
export function buildQuestions(config: SessionConfig, only?: Question[]): Question[] {
  const cap = capacity(config);
  if (only) {
    const need = Math.max(0, MIN_QUESTIONS - only.length);
    if (need === 0) return spread(only.map((q) => ({ ...q })));
    const have = new Set(only.map((q) => q.id));
    const topUp = buildFresh(config, cap).filter((q) => !have.has(q.id)).slice(0, need);
    return spread([...only.map((q) => ({ ...q })), ...topUp]);
  }
  const count = Math.min(Math.max(config.count, MIN_QUESTIONS), cap);
  return buildFresh(config, count);
}

/** Where a point answer lies on the map */
export function zonesOf(item: MapItem): { x: number; y: number; r: number; label?: string }[] {
  if (item.states) return [];
  return [{ x: item.x ?? 0, y: item.y ?? 0, r: POINT_RADIUS }];
}

export function regionsOf(item: MapItem): string[] {
  return item.states ?? [];
}

export function checkLocate(item: MapItem, p: Point, hintUsed: boolean): Answer {
  if (item.states) {
    const dist = Math.min(...item.states.map((s) => distanceToState(s, p)));
    const correct = item.states.some((s) => pointInState(s, p));
    return {
      questionId: `${item.id}:locate`,
      correct,
      near: !correct && dist <= STATE_NEAR,
      userPoint: p,
      distance: Math.round(dist),
      hintUsed,
    };
  }
  const d = Math.hypot(p.x - (item.x ?? 0), p.y - (item.y ?? 0));
  const correct = d <= POINT_RADIUS;
  return {
    questionId: `${item.id}:locate`,
    correct,
    near: !correct && d <= POINT_RADIUS * NEAR_FACTOR,
    userPoint: p,
    distance: Math.round(d),
    hintUsed,
  };
}

export function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const lowerKind = (k: string) => (/^[A-Z]{2}/.test(k) ? k : k.toLowerCase());

export function questionTitle(q: Question): string {
  if (q.kind === 'mcq') return q.quiz.prompt;
  if (q.kind === 'locate') return q.item.ask ?? `Mark ${q.item.name} on the map`;
  return q.item.askIdentify ?? `Which ${lowerKind(q.item.kind)} is marked on the map?`;
}

export function correctText(q: Question): string {
  if (q.kind === 'mcq') return q.quiz.answer;
  if (q.kind === 'identify') return q.item.short;
  return q.item.states ? q.item.states.join(', ') : q.item.name;
}
