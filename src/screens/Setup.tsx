import React, { useMemo, useState } from 'react';
import { ArrowLeft, Crosshair, Play, Shuffle, Tags } from 'lucide-react';
import { SUBJECTS, chapterById, poolSize } from '../lib/practice';
import type { PracticeMode, SessionConfig, SubjectId } from '../types';

interface Props {
  subject: SubjectId;
  chapterId: string | 'all';
  onBack: () => void;
  onStart: (config: SessionConfig) => void;
}

const MODES: { id: PracticeMode; title: string; body: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'locate', title: 'Locate', body: 'You get a name. Tap the map to mark it.', icon: Crosshair },
  { id: 'identify', title: 'Identify', body: 'A place is marked. Choose its name.', icon: Tags },
  { id: 'mixed', title: 'Mixed', body: 'Random mix of both, like a real test.', icon: Shuffle },
];

export const Setup: React.FC<Props> = ({ subject, chapterId, onBack, onStart }) => {
  const meta = SUBJECTS[subject];
  const chapter = chapterId === 'all' ? undefined : chapterById(chapterId);
  const pool = poolSize({ subject, chapterId });
  const isMap = meta.mode === 'map';

  const options = useMemo(() => {
    const base = [5, 10, 15, 20].filter((n) => n < pool);
    return [...base, pool];
  }, [pool]);

  const [mode, setMode] = useState<PracticeMode>('locate');
  const [count, setCount] = useState<number>(Math.min(10, pool));

  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-8 pb-16 flex flex-col gap-8">
      <div className="flex flex-col gap-3 reveal">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 t-btn text-on-surface-muted hover:text-on-surface self-start">
          <ArrowLeft className="w-4 h-4" /> {meta.name} chapters
        </button>
        <span className="chip chip-accent self-start">{meta.name}</span>
        <h1 className="t-h1">{chapter ? chapter.title : 'All chapters mixed'}</h1>
        <p className="t-body1 text-on-surface-muted">
          {chapter ? chapter.description : `Random questions from every ${meta.name} chapter.`}
        </p>
      </div>

      {isMap && (
        <fieldset className="flex flex-col gap-3 reveal" style={{ animationDelay: '80ms' }}>
          <legend className="t-h4 mb-1">How do you want to practise?</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setMode(m.id)}
                  className={`card-interactive flex flex-col gap-2 !p-4 ${
                    active ? '!border-primary bg-primary-subtle !text-on-primary-subtle' : ''
                  }`}
                >
                  <m.icon className={`w-5 h-5 ${active ? '' : 'text-primary'}`} />
                  <span className="t-h4">{m.title}</span>
                  <span className={`t-body2 ${active ? '' : 'text-on-surface-muted'}`}>{m.body}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <fieldset className="flex flex-col gap-3 reveal" style={{ animationDelay: '160ms' }}>
        <legend className="t-h4 mb-1">Number of questions</legend>
        <div className="flex flex-wrap gap-3">
          {options.map((n) => {
            const active = count === n;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setCount(n)}
                className={active ? 'btn-primary' : 'btn-secondary'}
              >
                {n === pool ? `All (${n})` : n}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 reveal" style={{ animationDelay: '240ms' }}>
        <p className="t-body2 text-on-surface-muted">
          {count} question{count === 1 ? '' : 's'}
          {isMap ? ` · ${MODES.find((m) => m.id === mode)?.title} mode` : ' · multiple choice'} · questions
          are shuffled every time. Your score is shown at the end and is not stored.
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => onStart({ subject, chapterId, mode: isMap ? mode : 'locate', count })}
        >
          <Play className="w-4 h-4" /> Start practice
        </button>
      </div>
    </main>
  );
};
