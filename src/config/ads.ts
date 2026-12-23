/**
 * Google AdSense configuration (the ONE place to edit).
 *
 * To turn ads on after Google approves the site:
 *  1. Paste your publisher ID below (looks like "ca-pub-1234567890123456").
 *  2. Create display ad units in AdSense and paste each unit's numeric slot ID into SLOTS.
 *  3. Set ADS_ENABLED to true, rebuild and deploy.
 *  4. Put your ads.txt line in public/ads.txt.
 *
 * While ADS_ENABLED is false, or the IDs are still placeholders, no Google script is loaded
 * and no ad space is reserved. Nothing here is a secret: AdSense IDs are public by design.
 */
export const ADS_ENABLED = false;

export const ADSENSE_PUBLISHER_ID = 'YOUR_ADSENSE_PUBLISHER_ID';

export const SLOTS = {
  /** Home page, between the subject cards and the "How it works" steps */
  home: 'YOUR_AD_SLOT_ID',
  /** Chapter list, below the chapters */
  chapters: 'YOUR_AD_SLOT_ID',
  /** Results page, below the answer review (never near the score or the retry buttons) */
  results: 'YOUR_AD_SLOT_ID',
} as const;

export type SlotName = keyof typeof SLOTS;

const PUBLISHER_RE = /^ca-pub-\d{10,20}$/;
const SLOT_RE = /^\d{6,20}$/;

export function adsReady(): boolean {
  return ADS_ENABLED && PUBLISHER_RE.test(ADSENSE_PUBLISHER_ID);
}

export function slotId(name: SlotName): string | null {
  const id = SLOTS[name];
  return adsReady() && SLOT_RE.test(id) ? id : null;
}
