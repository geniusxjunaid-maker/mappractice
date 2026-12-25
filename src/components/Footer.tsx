import React from 'react';

const LINKS = [
  { href: '/map-work', label: 'Map work guides' },
  { href: '/syllabus', label: 'Syllabus' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms' },
  { href: '/contact', label: 'Contact' },
];

export const Footer: React.FC = () => (
  <footer className="mt-12 border-t border-outline">
    <nav
      aria-label="Site information"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
    >
      {LINKS.map((l) => (
        <a key={l.href} href={l.href} className="t-body2 text-on-surface-muted hover:text-primary underline-offset-4 hover:underline">
          {l.label}
        </a>
      ))}
    </nav>
    <p className="t-body2 text-on-surface-muted text-center pb-6 px-4">
      MAPpractice is an independent study aid and is not affiliated with CBSE.
    </p>
  </footer>
);
