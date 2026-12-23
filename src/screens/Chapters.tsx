import React from 'react';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { SUBJECTS, chaptersOf, countsFor } from '../lib/practice';
import { AdSlot } from '../components/AdSlot';
import type { SubjectId } from '../types';

interface Props {
  subject: SubjectId;
  onBack: () => void;
  onPick: (chapterId: string | 'all') => void;
}

export const Chapters: React.FC<Props> = ({ subject, onBack, onPick }) => {
  const meta = SUBJECTS[subject];
  const chapters = chaptersOf(subject);
  const label = (id: string | 'all') => {
    const n = countsFor(subject, id);
    return [n.map ? `${n.map} map items` : '', n.quiz ? `${n.quiz} MCQs` : ''].filter(Boolean).join(' · ');
  };
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 pb-16 flex flex-col gap-8">
      <div className="flex flex-col gap-3 reveal">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 t-btn text-on-surface-muted hover:text-on-surface self-start">
          <ArrowLeft className="w-4 h-4" /> All subjects
        </button>
        <h1 className="t-h1">{meta.name}</h1>
        <p className="t-body1 text-on-surface-muted max-w-2xl">{meta.description}</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5" aria-label="Chapters">
        <button
          type="button"
          onClick={() => onPick('all')}
          className="card-interactive reveal flex flex-col gap-3 md:col-span-2 !border-primary/60"
        >
          <span className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </span>
            <span className="t-h3">All chapters mixed</span>
            <span className="chip chip-primary ml-auto">{label('all')}</span>
          </span>
          <span className="t-body2 text-on-surface-muted">
            Full revision: random questions from every {meta.name} chapter.
          </span>
        </button>

        {chapters.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onPick(c.id)}
            className="card-interactive reveal flex flex-col gap-3 group"
            style={{ animationDelay: `${80 + i * 70}ms` }}
          >
            <span className="flex items-start justify-between gap-3">
              <span className="t-h3">{c.title}</span>
              <span className="chip shrink-0">{label(c.id)}</span>
            </span>
            <span className="t-body2 text-on-surface-muted flex-1">{c.description}</span>
            <span className="inline-flex items-center gap-1 t-btn text-primary">
              Practise <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </section>

      <AdSlot name="chapters" className="mt-10" />
    </main>
  );
};
