import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Lightbulb,
  MapPinOff,
  SkipForward,
  Timer,
  X,
  XCircle,
  CircleAlert,
  Maximize,
  RotateCcw,
} from 'lucide-react';
import { MapView, type Zone } from '../components/MapView';
import {
  checkLocate,
  correctText,
  formatDuration,
  questionTitle,
  regionsOf,
  zonesOf,
} from '../lib/practice';
import { sfx } from '../lib/sfx';
import { enterFullscreen, isFullscreen, leaveFullscreen, onFullscreenChange } from '../lib/fullscreen';
import type { Answer, Point, Question, SessionConfig, SessionResult } from '../types';

interface Props {
  config: SessionConfig;
  questions: Question[];
  /** incremented by the app when the browser Back button is pressed during a test */
  backPresses: number;
  /** true when this run started because the previous one was abandoned (Esc / Back) */
  restarted: boolean;
  /** Throw this attempt away and start again from question 1 with freshly shuffled questions */
  onRestart: () => void;
  onFinish: (result: SessionResult) => void;
  onExit: () => void;
}

export const Practice: React.FC<Props> = ({
  config,
  questions,
  backPresses,
  restarted,
  onRestart,
  onFinish,
  onExit,
}) => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [draftPoint, setDraftPoint] = useState<Point | undefined>();
  const [hintOpen, setHintOpen] = useState<Record<string, boolean>>({});
  const [seconds, setSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  // after an automatic restart the student must press a button (needed for fullscreen) before the test shows
  const [waiting, setWaiting] = useState(restarted);
  const leavingRef = useRef(false);
  const restartRef = useRef(onRestart);
  restartRef.current = onRestart;
  const wasFullscreen = useRef(false);
  const startRef = useRef(Date.now());

  const q = questions[index];
  const answer = answers[q.id];
  const answered = !!answer;
  const isLast = index === questions.length - 1;
  const progress = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  useEffect(() => {
    const t = window.setInterval(() => setSeconds(Math.floor((Date.now() - startRef.current) / 1000)), 1000);
    return () => window.clearInterval(t);
  }, []);

  // Browser Back during a test = the attempt is discarded and the test starts again
  const backSeen = useRef(backPresses);
  useEffect(() => {
    if (backPresses !== backSeen.current) {
      backSeen.current = backPresses;
      leavingRef.current = true;
      restartRef.current();
    }
  }, [backPresses]);

  // Leaving fullscreen (Esc / browser UI) during a test = the attempt is discarded and the test starts again
  useEffect(() => {
    leavingRef.current = false;
    if (isFullscreen()) wasFullscreen.current = true;
    const off = onFullscreenChange(() => {
      if (isFullscreen()) {
        wasFullscreen.current = true;
      } else if (wasFullscreen.current && !leavingRef.current) {
        leavingRef.current = true;
        restartRef.current();
      }
    });
    return () => {
      off();
      leavingRef.current = true;
      leaveFullscreen();
    };
  }, []);

  const resumeFullscreen = () => {
    enterFullscreen();
    setWaiting(false);
  };

  const leaveTest = () => {
    leavingRef.current = true;
    leaveFullscreen();
    onExit();
  };

  const record = useCallback((a: Answer) => {
    if (!a.skipped) (a.correct ? sfx.correct : a.near ? sfx.near : sfx.wrong)();
    setAnswers((prev) => ({ ...prev, [a.questionId]: a }));
  }, []);

  const submitLocate = useCallback(() => {
    if (q.kind !== 'locate') return;
    if (!draftPoint) {
      setNotice('Tap the map to place your marker first.');
      return;
    }
    setNotice(null);
    record(checkLocate(q.item, draftPoint, !!hintOpen[q.id]));
  }, [q, draftPoint, hintOpen, record]);

  const chooseOption = useCallback(
    (option: string) => {
      if (answered) return;
      if (q.kind === 'identify') {
        record({
          questionId: q.id,
          correct: option === q.item.short,
          userOption: option,
          hintUsed: !!hintOpen[q.id],
        });
      } else if (q.kind === 'mcq') {
        record({ questionId: q.id, correct: option === q.quiz.answer, userOption: option });
      }
    },
    [answered, q, record, hintOpen],
  );

  const skip = () => {
    if (answered) return;
    setNotice(null);
    record({ questionId: q.id, correct: false, skipped: true, userPoint: draftPoint, hintUsed: !!hintOpen[q.id] });
  };

  const next = useCallback(() => {
    if (!answered) return;
    if (isLast) {
      sfx.finish();
      leavingRef.current = true;
      leaveFullscreen();
      onFinish({
        config,
        questions,
        answers,
        seconds: Math.max(1, Math.floor((Date.now() - startRef.current) / 1000)),
      });
      return;
    }
    setIndex((i) => i + 1);
    setDraftPoint(undefined);
    setNotice(null);
  }, [answered, isLast, onFinish, config, questions, answers]);

  // keyboard shortcuts: Enter = check / next, 1-4 = choose option
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (confirmExit || waiting) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (e.key === 'Enter' && tag !== 'BUTTON') {
        e.preventDefault();
        if (answered) next();
        else if (q.kind === 'locate') submitLocate();
      }
      if (['1', '2', '3', '4'].includes(e.key) && !answered) {
        const opts = q.kind === 'identify' ? q.options : q.kind === 'mcq' ? q.quiz.options : null;
        const opt = opts?.[Number(e.key) - 1];
        if (opt) chooseOption(opt);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answered, next, q, submitLocate, chooseOption, confirmExit, waiting]);

  const zones: Zone[] = useMemo(() => {
    if (q.kind === 'mcq') return [];
    if (q.kind === 'identify') return zonesOf(q.item);
    return answered ? zonesOf(q.item) : [];
  }, [q, answered]);
  const regions: string[] = useMemo(() => {
    if (q.kind === 'mcq') return [];
    if (q.kind === 'identify') return regionsOf(q.item);
    return answered ? regionsOf(q.item) : [];
  }, [q, answered]);

  const userState: 'neutral' | 'correct' | 'wrong' | 'near' = !answered
    ? 'neutral'
    : answer.correct
      ? 'correct'
      : answer.near
        ? 'near'
        : 'wrong';

  const isMap = q.kind !== 'mcq';
  const item = q.kind === 'mcq' ? undefined : q.item;
  const chapterLabel =
    q.kind === 'mcq' ? 'Objective question' : `${q.item.kind} · ${q.kind === 'locate' ? 'Locate' : 'Identify'}`;
  const options = q.kind === 'identify' ? q.options : q.kind === 'mcq' ? q.quiz.options : [];
  const explanation = q.kind === 'mcq' ? q.quiz.explanation : q.item.fact;

  const panel = (
    <section className="card flex flex-col gap-5 lg:overflow-y-auto" aria-live="polite">
      <div className="flex items-center justify-between gap-2">
        <span className="chip chip-accent">{chapterLabel}</span>
        <span className="t-mono text-on-surface-muted">Q{index + 1} of {questions.length}</span>
      </div>

      <h1 className="t-h2 text-balance">{questionTitle(q)}</h1>

      {/* hint */}
      {item && !answered && (
        <div>
          {hintOpen[q.id] ? (
            <p className="t-body2 rounded-xl bg-near-subtle text-near px-3 py-2 pop-in">
              <strong>Hint:</strong> {item.hint}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setHintOpen((h) => ({ ...h, [q.id]: true }))}
              className="inline-flex items-center gap-1.5 t-btn text-on-surface-muted hover:text-on-surface"
            >
              <Lightbulb className="w-4 h-4" /> Show hint
            </button>
          )}
        </div>
      )}

      {/* locate controls */}
      {q.kind === 'locate' && !answered && (
        <p className="t-body2 text-on-surface-muted">
          {draftPoint
            ? 'Marker placed. Tap again on the map to move it, then press Check answer.'
            : 'Tap the correct place on the map. Use the + button to zoom in for accuracy.'}
        </p>
      )}

      {/* options (identify / mcq) */}
      {options.length > 0 && (
        <div className="flex flex-col gap-3 stagger" role="group" aria-label="Answer options">
          {options.map((opt, i) => {
            const correctOpt = q.kind === 'identify' ? opt === q.item.short : opt === (q as Extract<Question, { kind: 'mcq' }>).quiz.answer;
            const picked = answer?.userOption === opt;
            let style = 'border-outline bg-surface-card hover:border-primary';
            if (answered) {
              if (correctOpt) style = 'border-correct bg-correct-subtle';
              else if (picked) style = 'border-incorrect bg-incorrect-subtle';
              else style = 'border-outline bg-surface-card opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => chooseOption(opt)}
                className={`w-full min-h-12 px-4 py-3 rounded-xl border text-left flex items-center gap-3 transition-colors disabled:cursor-default ${style}`}
              >
                <span className="t-mono w-7 h-7 rounded-md bg-surface-elevated border border-outline flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="t-body2 font-medium text-on-surface flex-1">{opt}</span>
                {answered && correctOpt && <CheckCircle2 className="w-5 h-5 text-correct shrink-0" />}
                {answered && picked && !correctOpt && <XCircle className="w-5 h-5 text-incorrect shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {notice && (
        <p className="t-body2 flex items-start gap-2 text-incorrect" role="alert">
          <CircleAlert className="w-4 h-4 mt-0.5 shrink-0" /> {notice}
        </p>
      )}

      {/* feedback */}
      {answered && (
        <div
          className={`rounded-xl border p-4 flex gap-3 pop-in ${
            answer.correct
              ? 'border-correct bg-correct-subtle'
              : answer.near
                ? 'border-near bg-near-subtle'
                : 'border-incorrect bg-incorrect-subtle'
          }`}
        >
          {answer.correct ? (
            <CheckCircle2 className="w-5 h-5 text-correct shrink-0 mt-0.5" />
          ) : answer.near ? (
            <CircleAlert className="w-5 h-5 text-near shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-incorrect shrink-0 mt-0.5" />
          )}
          <div className="flex flex-col gap-1">
            <p className="t-h4">
              {answer.correct
                ? 'Correct! +1 mark'
                : answer.skipped
                  ? `Skipped. Answer: ${correctText(q)}`
                  : answer.near
                    ? `So close! Answer: ${correctText(q)}`
                    : `Not quite. Answer: ${correctText(q)}`}
            </p>
            {q.kind === 'locate' && answer.userPoint && !answer.skipped && (
              <p className="t-body2 text-on-surface-muted">
                {answer.correct
                  ? 'Your marker is inside the accepted area.'
                  : 'The green area on the map shows where it actually is.'}
              </p>
            )}
            <p className="t-body2 text-on-surface-muted">{explanation}</p>
          </div>
        </div>
      )}

      {/* actions */}
      <div className="flex flex-wrap gap-3 pt-1 mt-auto">
        {q.kind === 'locate' && !answered && (
          <>
            <button type="button" className="btn-primary flex-1" onClick={submitLocate}>
              <Check className="w-4 h-4" /> Check answer
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={!draftPoint}
              onClick={() => setDraftPoint(undefined)}
              aria-label="Clear marker"
            >
              <MapPinOff className="w-4 h-4" />
            </button>
          </>
        )}
        {!answered && (
          <button type="button" className="btn-secondary" onClick={skip}>
            <SkipForward className="w-4 h-4" /> Skip
          </button>
        )}
        {answered && (
          <button type="button" className="btn-primary flex-1" onClick={next}>
            {isLast ? 'See results' : 'Next question'} <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="border-b border-outline bg-surface-card">
        <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 h-16 flex items-center gap-4">
          <button type="button" className="btn-secondary !min-h-10 !px-3" onClick={() => setConfirmExit(true)}>
            <X className="w-4 h-4" /> <span className="hidden sm:inline">Exit</span>
          </button>
          <div className="flex-1 flex flex-col gap-1.5 max-w-xl mx-auto">
            <div className="flex justify-between t-mono text-on-surface-muted">
              <span>Question {index + 1}/{questions.length}</span>
              <span className="inline-flex items-center gap-1"><Timer className="w-3.5 h-3.5" /> {formatDuration(seconds)}</span>
            </div>
            <div
              className="h-2 rounded-full bg-surface-elevated overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Test progress"
            >
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <span className="w-10 sm:w-16" aria-hidden="true" />
        </div>
      </header>

      <main
        className={`mx-auto max-w-6xl w-full flex-1 px-4 sm:px-6 py-5 grid gap-5 ${
          isMap ? 'lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start' : 'max-w-3xl'
        }`}
      >
        {panel}
        {isMap && (
          <MapView
            key={q.id}
            className="aspect-[896/1014] max-h-[80vh] w-full max-w-[560px] mx-auto lg:max-w-none lg:aspect-auto lg:max-h-none lg:h-[calc(100vh-7rem)] lg:sticky lg:top-5"
            interactive={q.kind === 'locate' && !answered}
            onPlace={(p) => {
              sfx.tap();
              setDraftPoint(p);
              setNotice(null);
            }}
            userPoint={q.kind === 'locate' ? (answered ? answer.userPoint : draftPoint) : undefined}
            userState={userState}
            zones={zones}
            regions={regions}
            zoneStyle={q.kind === 'identify' && !answered ? 'ask' : 'reveal'}
            showLine={q.kind === 'locate' && answered && !!answer.userPoint && !answer.correct}
            ariaLabel={q.kind === 'locate' ? 'India map. Tap to place your marker.' : 'India map with the marked place'}
          />
        )}
      </main>

      {waiting && (
        <div className="fixed inset-0 z-[60] bg-surface flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="restart-title">
          <div className="card max-w-md w-full flex flex-col gap-4 pop-in text-center items-center">
            <RotateCcw className="w-8 h-8 text-primary" aria-hidden="true" />
            <h2 id="restart-title" className="t-h2">Test restarted</h2>
            <p className="t-body2 text-on-surface-muted">
              You left the full-screen test, so the earlier attempt was discarded. Your {questions.length} questions
              are freshly shuffled and start again from question 1.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button type="button" className="btn-primary" onClick={resumeFullscreen} autoFocus>
                <Maximize className="w-4 h-4" /> Start again full screen
              </button>
              <button type="button" className="btn-secondary" onClick={leaveTest}>
                Leave
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmExit && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="exit-title">
          <div className="card max-w-sm w-full flex flex-col gap-4 pop-in">
            <h2 id="exit-title" className="t-h3">Leave this test?</h2>
            <p className="t-body2 text-on-surface-muted">
              Your answers are not saved anywhere, so leaving now will lose this test’s progress.
            </p>
            <div className="flex gap-3 justify-end">
              <button type="button" className="btn-secondary" onClick={() => setConfirmExit(false)}>
                Keep practising
              </button>
              <button type="button" className="btn-primary" onClick={leaveTest}>
                Leave test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
