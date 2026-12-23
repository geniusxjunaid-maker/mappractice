import React from 'react';
import { ArrowRight, Globe2, Landmark, MapPin, ScrollText, ListChecks, BarChart3, Coins } from 'lucide-react';
import { Brand } from '../components/Brand';
import { SUBJECTS, SUBJECT_ORDER, countsFor } from '../lib/practice';
import { AdSlot } from '../components/AdSlot';
import type { SubjectId } from '../types';

const ICONS: Record<SubjectId, React.ComponentType<{ className?: string }>> = {
  geography: Globe2,
  history: ScrollText,
  'political-science': Landmark,
  economics: Coins,
};

export const Home: React.FC<{ onPick: (s: SubjectId) => void }> = ({ onPick }) => {
  const order = SUBJECT_ORDER;
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
      <section className="py-10 sm:py-16 flex flex-col items-center text-center gap-5">
        <div className="reveal" style={{ animationDelay: '0ms' }}>
          <Brand size="lg" />
        </div>
        <h1 className="t-h1 max-w-3xl reveal" style={{ animationDelay: '80ms' }}>
          Practise Class 10 SST maps and MCQs. <span className="text-primary">No login, no history.</span>
        </h1>
        <p className="t-body1 text-on-surface-muted max-w-xl reveal" style={{ animationDelay: '160ms' }}>
          Pick a subject and chapter, mark places on the India map or answer MCQs, and see your score.
          Every test has at least 10 questions. When you close the page, everything is gone.
        </p>
      </section>

      <section aria-label="Subjects" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {order.map((id, i) => {
          const s = SUBJECTS[id];
          const Icon = ICONS[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPick(id)}
              className="card-interactive reveal flex flex-col gap-4 group"
              style={{ animationDelay: `${220 + i * 90}ms` }}
            >
              <span className="w-12 h-12 rounded-xl bg-primary-subtle text-on-primary-subtle flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </span>
              <span className="flex flex-col gap-1">
                <span className="t-h3">{s.name}</span>
                <span className="chip chip-accent self-start">{s.badge}</span>
              </span>
              <span className="t-body2 text-on-surface-muted flex-1">{s.description}</span>
              <span className="flex items-center justify-between">
                <span className="t-mono text-on-surface-muted">
                  {(() => {
                    const n = countsFor(id, 'all');
                    return [n.map ? `${n.map} map items` : '', `${n.quiz} MCQs`].filter(Boolean).join(' · ');
                  })()}
                </span>
                <span className="inline-flex items-center gap-1 t-btn text-primary">
                  Start <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          );
        })}
      </section>

      <AdSlot name="home" className="mt-10" />

      <section aria-label="How it works" className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { icon: ListChecks, title: '1. Choose', body: 'Subject, chapter, map or quiz, how many questions.' },
          { icon: MapPin, title: '2. Practise', body: 'Tap the map to mark a place, or name the marked one.' },
          { icon: BarChart3, title: '3. Review', body: 'See your score and where each answer really is.' },
        ].map((step, i) => (
          <div key={step.title} className="card reveal flex gap-3" style={{ animationDelay: `${520 + i * 90}ms` }}>
            <step.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h2 className="t-h4">{step.title}</h2>
              <p className="t-body2 text-on-surface-muted">{step.body}</p>
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="about-title" className="mt-16">
        <h2 id="about-title" className="t-h2 mb-6">About MAPpractice</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: 'What is MAPpractice?',
              body: 'A free website where CBSE Class 10 students practise Social Science map work and chapter MCQs. It works in the browser on phones, tablets and computers. There is no account, and nothing you do is saved.',
            },
            {
              title: 'Who is it for?',
              body: 'Students preparing for the CBSE Class X Social Science board exam, and teachers or parents who want a quick way to revise map pointing and objective questions.',
            },
            {
              title: 'How do I practise Geography maps?',
              body: 'Choose Geography, then a chapter. Tap the India map to mark soil types, dams, crops, minerals, power plants, industries, ports and airports. Or choose Identify to name the marked place. Zoom and drag the map for accuracy.',
            },
            {
              title: 'How do I practise History maps?',
              body: 'Choose History, then Nationalism in India. Mark the Congress session cities and the places of the Kheda, Champaran and Ahmedabad Satyagrahas, Jallianwala Bagh and the Dandi March.',
            },
            {
              title: 'How does the quiz work?',
              body: 'Every test has at least 10 questions with instant feedback. Map and MCQ questions can be mixed. At the end you see your score and the correct answer for each question, and you can practise your mistakes again.',
            },
            {
              title: 'What will I learn?',
              body: 'Where the places in the CBSE map list are, plus key facts about each one. MCQs cover Geography, History, Political Science and Economics chapters from the 2026-27 syllabus.',
            },
          ].map((c) => (
            <article key={c.title} className="card flex flex-col gap-2">
              <h3 className="t-h4">{c.title}</h3>
              <p className="t-body2 text-on-surface-muted">{c.body}</p>
            </article>
          ))}
        </div>
        <p className="t-body1 mt-6">
          Want to revise before you practise? Read the{' '}
          <a href="/map-work" className="text-primary underline underline-offset-4">
            chapter-wise Class 10 SST map work guides
          </a>
          .
        </p>
      </section>

      <p className="t-body2 text-on-surface-muted text-center mt-12">
        Chapters and map items follow the CBSE Class X Social Science syllabus 2026-27. Crop and soil
        answers use approximate state regions. Check your school’s latest list too.
      </p>
    </main>
  );
};
