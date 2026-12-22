import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Home } from './screens/Home';
import { Chapters } from './screens/Chapters';
import { Setup } from './screens/Setup';
import { Practice } from './screens/Practice';
import { Results } from './screens/Results';
import { buildQuestions } from './lib/practice';
import type { Question, SessionConfig, SessionResult, SubjectId } from './types';

type Screen =
  | { name: 'home' }
  | { name: 'chapters'; subject: SubjectId }
  | { name: 'setup'; subject: SubjectId; chapterId: string | 'all' }
  | { name: 'practice'; config: SessionConfig; questions: Question[]; run: number }
  | { name: 'results'; result: SessionResult };

/**
 * Everything lives in memory only. There is intentionally no localStorage, cookie,
 * IndexedDB or network call that stores anything about the student.
 */
export default function App() {
  const [dark, setDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: light)').matches === false
      : true,
  );
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [exitRequest, setExitRequest] = useState(0);
  const stack = useRef<Screen[]>([{ name: 'home' }]);
  const screenRef = useRef(screen);
  screenRef.current = screen;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const go = useCallback((next: Screen) => {
    stack.current = [...stack.current.slice(0, (history.state?.i ?? 0) + 1), next];
    history.pushState({ i: stack.current.length - 1 }, '');
    setScreen(next);
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    history.replaceState({ i: 0 }, '');
    const onPop = (e: PopStateEvent) => {
      const i: number = e.state?.i ?? 0;
      if (screenRef.current.name === 'practice') {
        // do not silently lose a running test: stay and ask first
        history.pushState({ i: Math.max(stack.current.length - 1, 0) }, '');
        setExitRequest((n) => n + 1);
        return;
      }
      const target = stack.current[i] ?? { name: 'home' as const };
      // a finished/aborted practice screen is never re-opened through Back
      setScreen(target.name === 'practice' ? { name: 'home' } : target);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const start = (config: SessionConfig, only?: Question[]) => {
    const questions = buildQuestions(config, only);
    go({ name: 'practice', config, questions, run: Date.now() });
  };

  const goHome = () => go({ name: 'home' });

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {screen.name !== 'practice' && (
        <Header dark={dark} onToggleTheme={() => setDark((d) => !d)} onHome={goHome} />
      )}

      {screen.name === 'home' && <Home onPick={(subject) => go({ name: 'chapters', subject })} />}

      {screen.name === 'chapters' && (
        <Chapters
          subject={screen.subject}
          onBack={goHome}
          onPick={(chapterId) => go({ name: 'setup', subject: screen.subject, chapterId })}
        />
      )}

      {screen.name === 'setup' && (
        <Setup
          subject={screen.subject}
          chapterId={screen.chapterId}
          onBack={() => go({ name: 'chapters', subject: screen.subject })}
          onStart={(config) => start(config)}
        />
      )}

      {screen.name === 'practice' && (
        <Practice
          key={screen.run}
          config={screen.config}
          questions={screen.questions}
          exitRequest={exitRequest}
          onFinish={(result) => go({ name: 'results', result })}
          onExit={() => go({ name: 'chapters', subject: screen.config.subject })}
        />
      )}

      {screen.name === 'results' && (
        <Results
          result={screen.result}
          onRetrySame={() => start(screen.result.config)}
          onRetryMistakes={(qs) =>
            start(
              { ...screen.result.config, count: qs.length },
              qs.filter((q) => !screen.result.answers[q.id]?.correct),
            )
          }
          onChapters={() => go({ name: 'chapters', subject: screen.result.config.subject })}
          onHome={goHome}
        />
      )}
    </div>
  );
}
