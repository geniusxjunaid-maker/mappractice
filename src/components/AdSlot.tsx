import React, { useEffect, useRef } from 'react';
import { ADSENSE_PUBLISHER_ID, adsReady, slotId, type SlotName } from '../config/ads';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const SCRIPT_ID = 'adsense-script';

/** Adds Google's ad script once. Does nothing when ads are disabled or not configured. */
function loadAdsScript(): void {
  // index.html already carries Google's snippet (needed for AdSense site review): never add a second one
  if (!adsReady() || document.getElementById(SCRIPT_ID) || document.querySelector('script[src*="adsbygoogle.js"]')) return;
  const s = document.createElement('script');
  s.id = SCRIPT_ID;
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`;
  document.head.appendChild(s);
}

/**
 * One responsive display ad. Renders nothing at all (no gap, no placeholder, no fake ad)
 * unless AdSense is enabled and both the publisher ID and this slot ID are real.
 * Never place it on the practice screen or next to answer / map controls.
 */
export const AdSlot: React.FC<{ name: SlotName; className?: string }> = ({ name, className = '' }) => {
  const slot = slotId(name);
  const pushed = useRef(false);

  useEffect(() => {
    if (!slot || pushed.current) return;
    pushed.current = true; // never initialise the same <ins> twice (React re-renders, StrictMode)
    loadAdsScript();
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocker or script error: the page keeps working without the ad */
    }
  }, [slot]);

  if (!slot) return null;
  return (
    <aside aria-label="Advertisement" className={`mx-auto w-full max-w-4xl ${className}`}>
      <p className="t-body2 text-on-surface-muted text-center mb-1">Advertisement</p>
      <div className="min-h-[100px] sm:min-h-[120px] overflow-hidden">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={ADSENSE_PUBLISHER_ID}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};
