import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Crosshair, ListChecks, Map as MapIcon, Play, Shuffle, Tags, Layers } from 'lucide-react';
import { MIN_QUESTIONS, SUBJECTS, capacity, chapterById, contentChoices, countsFor } from '../lib/practice';
import type { Content, PracticeMode, SessionConfig, SubjectId } from '../types';

interface Props {
  subject: SubjectId;
  chapterId: string | 'all';
  onBack: () => void;
  onStart: (config: SessionConfig) => void;
}

const CONTENTS: Record<Content, { title: string; body: string; icon: React.ComponentType<{ className?: string }> }> = {
  both: { title: 'Map + Quiz', body: 'Map questions and MCQs mixed together.', icon: Layers },
  map: { title: 'Map only', body: 'Only map pointing and identifying.', icon: MapIcon },
  quiz: { title: 'Quiz only', body: 'Only multiple choice questions.', icon: ListChecks },
};

const MODES: { id: PracticeMode; title: string; body: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'locate', title: 'Locate', body: 'You get a name. Tap the map to mark it.', icon: Crosshair },
  { id: 'identify', title: 'Identify', body: 'A place is marked. Choose its name.', icon: Tags },
  { id: 'mixed', title: 'Mixed', body: 'Random mix of both, like a real test.', icon: Shuffle },
];

export const Setup: React.FC<Props> = ({ subject, chapterId, onBack, onStart }) => {
  const meta = SUBJECTS[subject];
  const chapter = chapterId === 'all' ? undefined : chapterById(chapterId);
  const choices = contentChoices(subject, chapterId);
  const counts = countsFor(subject, chapterId);

  const [content, setContent] = useState<Content>(choices[0]);
  const [mode, setMode] = useState<PracticeMode>('mixed');
  const [count, setCount] = useState<number>(MIN_QUESTIONS);

  const cap = capacity({ subject, chapterId, content });
  const options = useMemo(() => {
    const base = [10, 15, 20, 30, 50].filter((n) => n <= cap);
    if (cap <= 50 && !base.includes(cap)) base.push(cap);
    return base.length ? base : [Math.max(cap, 1)];
  }, [cap]);
  useEffect(() => {
    setCount((c) => (options.includes(c) ? c : options[0]));
  }, [options]);
  const showMode = content !== 'quiz';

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

      {choices.length > 1 && (
        <fieldset className="flex flex-col gap-3 reveal" style={{ animationDelay: '60ms' }}>
          <legend className="t-h4 mb-1">What do you want to practise?</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {choices.map((id) => {
              const c = CONTENTS[id];
              const active = content === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setContent(id)}
                  className={`card-interactive flex flex-col gap-2 !p-4 ${
                    active ? '!border-primary bg-primary-subtle !text-on-primary-subtle' : ''
                  }`}
                >
                  <c.icon className={`w-5 h-5 ${active ? '' : 'text-primary'}`} />
                  <span className="t-h4">{c.title}</span>
                  <span className={`t-body2 ${active ? '' : 'text-on-surface-muted'}`}>{c.body}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {showMode && (
        <fieldset className="flex flex-col gap-3 reveal" style={{ animationDelay: '80ms' }}>
          <legend className="t-h4 mb-1">How should map questions be asked?</legend>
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
        <legend className="t-h4 mb-1">Number of questions (minimum {MIN_QUESTIONS})</legend>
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
                {n === cap && cap <= 50 && cap > 10 && ![10, 15, 20, 30, 50].includes(cap) ? `All (${n})` : n}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4 reveal" style={{ animationDelay: '240ms' }}>
        <p className="t-body2 text-on-surface-muted">
          {count} questions · {counts.map > 0 ? `${counts.map} map items` : ''}
          {counts.map > 0 && counts.quiz > 0 ? ' + ' : ''}
          {counts.quiz > 0 ? `${counts.quiz} MCQs` : ''} available. The test opens in full screen and restarts from
          question 1 if you leave full screen or press Back. Nothing is saved.
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => onStart({ subject, chapterId, content, mode, count })}
        >
          <Play className="w-4 h-4" /> Start practice
        </button>
      </div>
    </main>
  );
};
