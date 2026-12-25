import React from 'react';
import { Moon, ShieldCheck, Sun, Volume2, VolumeX } from 'lucide-react';
import { toggleMuted, useMuted } from '../lib/sfx';
import { Brand } from './Brand';

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
  onHome?: () => void;
  right?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ dark, onToggleTheme, onHome, right }) => {
  const muted = useMuted();
  return (
  <header className="sticky top-0 z-30 border-b border-outline bg-surface/90 backdrop-blur">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onHome}
        className="rounded-lg"
        aria-label="MAPpractice home"
      >
        <Brand />
      </button>
      <div className="flex items-center gap-2">
        {right}
        <span className="chip chip-primary hidden sm:inline-flex" title="No login, no history, no cookies. Closing the tab clears everything.">
          <ShieldCheck className="w-3.5 h-3.5" /> Nothing is saved
        </span>
        <button
          type="button"
          onClick={toggleMuted}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          aria-pressed={!muted}
          title={muted ? 'Sound is off' : 'Sound is on'}
          className="btn-secondary !min-h-10 !w-10 !p-0"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="btn-secondary !min-h-10 !w-10 !p-0"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </div>
  </header>
  );
};
