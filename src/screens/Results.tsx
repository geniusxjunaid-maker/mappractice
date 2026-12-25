import React, { useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import {
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Home as HomeIcon,
  LayoutList,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { MapView } from '../components/MapView';
import { chapterById, correctText, formatDuration, questionTitle, regionsOf, zonesOf } from '../lib/practice';
import type { Answer, Question, SessionResult } from '../types';

interface Props {
  result: SessionResult;
  onRetrySame: () => void;
  onRetryMistakes: (questions: Question[]) => void;
  onChapters: () => void;
  onHome: () => void;
}

function chapterOfQuestion(q: Question): string {
  return q.kind === 'mcq' ? q.quiz.chapterId : q.item.chapterId;
}

function verdict(pct: number): { title: string; body: string } {
  if (pct === 100) return { title: 'Perfect score!', body: 'Every single one. You are board-exam ready for this set.' };
  if (pct >= 80) return { title: 'Excellent', body: 'Just a few to polish. Review the ones you missed below.' };
  if (pct >= 60) return { title: 'Good progress', body: 'Practise the missed ones again and you will get there.' };
  if (pct >= 40) return { title: 'Keep going', body: 'Use hints and the review below, then try the mistakes again.' };
  return { title: 'Start of something', body: 'Review each answer below, then retry. Every attempt builds memory.' };
}

export const Results: React.FC<Props> = ({ result, onRetrySame, onRetryMistakes, onChapters, onHome }) => {
  const { questions, answers, seconds, config } = result;
  const [open, setOpen] = useState<string | null>(null);

  const list = questions.map((q) => ({ q, a: answers[q.id] as Answer | undefined }));
  const score = list.filter((r) => r.a?.correct).length;
  const total = questions.length;
  const pct = Math.round((score / Math.max(1, total)) * 100);
  const wrong = list.filter((r) => !r.a?.correct);
  const v = verdict(pct);

  const byChapter = useMemo(() => {
    const m = new Map<string, { title: string; ok: number; n: number }>();
    for (const { q, a } of list) {
      const id = chapterOfQuestion(q);
      const entry = m.get(id) ?? { title: chapterById(id)?.title ?? id, ok: 0, n: 0 };
      entry.n += 1;
      if (a?.correct) entry.ok += 1;
      m.set(id, entry);
    }
    return [...m.values()];
  }, [list]);

  const R = 52;
  const C = 2 * Math.PI * R;

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 py-8 pb-16 flex flex-col gap-8">
      <section className="card flex flex-col sm:flex-row items-center gap-6 reveal">
        <div className="relative w-36 h-36 shrink-0 score-bounce" role="img" aria-label={`Score ${score} out of ${total}, ${pct} percent`}>
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" stroke="var(--color-surface-elevated)" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - pct / 100)}
              style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(0.16,1,0.3,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="t-h1 leading-none">{score}<span className="t-h3 text-on-surface-muted">/{total}</span></span>
            <span className="t-mono text-on-surface-muted">{pct}%</span>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-center sm:text-left">
          <h1 className="t-h1">{v.title}</h1>
          <p className="t-body1 text-on-surface-muted">{v.body}</p>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            <span className="chip">Time {formatDuration(seconds)}</span>
            <span className="chip">{score} correct</span>
            <span className="chip">{wrong.length} to revise</span>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3 reveal" style={{ animationDelay: '100ms' }}>
        {wrong.length > 0 && (
          <button type="button" className="btn-primary" onClick={() => onRetryMistakes(wrong.map((r) => r.q))}>
            <RotateCcw className="w-4 h-4" /> Practise {wrong.length} mistake{wrong.length === 1 ? '' : 's'} again
          </button>
        )}
        <button type="button" className={wrong.length ? 'btn-secondary' : 'btn-primary'} onClick={onRetrySame}>
          <RefreshCw className="w-4 h-4" /> New test, same settings
        </button>
        <button type="button" className="btn-secondary" onClick={onChapters}>
          <LayoutList className="w-4 h-4" /> Other chapters
        </button>
        <button type="button" className="btn-secondary" onClick={onHome}>
          <HomeIcon className="w-4 h-4" /> Home
        </button>
      </div>

      {byChapter.length > 1 && (
        <section className="card flex flex-col gap-4 reveal" style={{ animationDelay: '160ms' }}>
          <h2 className="t-h3">By chapter</h2>
          {byChapter.map((c) => (
            <div key={c.title} className="flex flex-col gap-1.5">
              <div className="flex justify-between t-body2">
                <span>{c.title}</span>
                <span className="t-mono text-on-surface-muted">{c.ok}/{c.n}</span>
              </div>
              <div className="h-2 rounded-full bg-surface-elevated overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${(c.ok / c.n) * 100}%` }} />
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="flex flex-col gap-3 reveal" style={{ animationDelay: '220ms' }} aria-label="Answer review">
        <h2 className="t-h3">Review your answers</h2>
        {list.map(({ q, a }, i) => {
          const isOpen = open === q.id;
          const ok = !!a?.correct;
          const near = !!a?.near;
          const hasMap = q.kind !== 'mcq';
          return (
            <div key={q.id} className="card !p-0 overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : q.id)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-surface-elevated transition-colors"
              >
                {ok ? (
                  <CheckCircle2 className="w-5 h-5 text-correct shrink-0" />
                ) : near ? (
                  <CircleAlert className="w-5 h-5 text-near shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-incorrect shrink-0" />
                )}
                <span className="flex-1 min-w-0">
                  <span className="t-h4 block truncate">{i + 1}. {questionTitle(q)}</span>
                  <span className="t-body2 text-on-surface-muted block truncate">
                    Answer: {correctText(q)}
                    {!ok && a?.userOption ? ` · You chose: ${a.userOption}` : ''}
                    {a?.skipped ? ' · Skipped' : ''}
                  </span>
                </span>
                <ChevronDown className={`w-5 h-5 text-on-surface-muted shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="border-t border-outline p-4 flex flex-col gap-4 pop-in">
                  <p className="t-body2 text-on-surface-muted">
                    {q.kind === 'mcq' ? q.quiz.explanation : q.item.fact}
                  </p>
                  {hasMap && (
                    <div className="flex flex-col gap-2">
                      <MapView
                        className="h-[420px] max-w-sm w-full mx-auto"
                        userPoint={a?.userPoint}
                        userState={ok ? 'correct' : near ? 'near' : 'wrong'}
                        zones={zonesOf((q as Exclude<Question, { kind: 'mcq' }>).item)}
                        regions={regionsOf((q as Exclude<Question, { kind: 'mcq' }>).item)}
                        showLine={!!a?.userPoint && !ok}
                        ariaLabel="Review map: green is the correct zone"
                      />
                      <p className="t-body2 text-on-surface-muted text-center">
                        Green = correct place{a?.userPoint ? ' · Coloured dot = your marker' : ''}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <AdSlot name="results" />

      <p className="t-body2 text-on-surface-muted flex items-center justify-center gap-2 text-center">
        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
        This result is not saved anywhere. Closing or refreshing the page clears it.
      </p>
      <span className="sr-only">{config.subject}</span>
    </main>
  );
};
