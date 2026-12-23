/** Fullscreen helpers. Browsers that do not support it (e.g. iPhone Safari) simply stay windowed. */
type FsDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> };

export function isFullscreen(): boolean {
  const d = document as FsDoc;
  return !!(d.fullscreenElement || d.webkitFullscreenElement);
}

/** Must be called from inside a click / key handler (browser rule) */
export function enterFullscreen(): void {
  try {
    const el = document.documentElement as FsEl;
    const p = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen?.();
    p?.catch(() => undefined);
  } catch {
    /* unsupported or blocked: continue windowed */
  }
}

export function leaveFullscreen(): void {
  try {
    if (!isFullscreen()) return;
    const d = document as FsDoc;
    const p = d.exitFullscreen ? d.exitFullscreen() : d.webkitExitFullscreen?.();
    p?.catch(() => undefined);
  } catch {
    /* ignore */
  }
}

export function onFullscreenChange(cb: () => void): () => void {
  document.addEventListener('fullscreenchange', cb);
  document.addEventListener('webkitfullscreenchange', cb);
  return () => {
    document.removeEventListener('fullscreenchange', cb);
    document.removeEventListener('webkitfullscreenchange', cb);
  };
}
