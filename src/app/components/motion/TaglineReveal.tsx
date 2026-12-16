'use client';
import { useEffect, useRef } from 'react';

const LINES = [
  'Everyday style, delivered to your door.',
  'Find what fits in seconds, with an assistant that knows the catalog.',
];

/** Words move from muted to full color one at a time as they cross the trigger line. */
export default function TaglineReveal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const words = root.current?.querySelectorAll<HTMLElement>('.tagline-word');
    if (!words) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-active');
            observer.unobserve(entry.target);
          }
        });
      },
      // trigger line at 70% down the viewport
      { rootMargin: '0px 0px -30% 0px', threshold: 0 },
    );
    words.forEach((w) => observer.observe(w));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={root}
      aria-label="Our promise"
      className="mx-auto flex min-h-[60vh] max-w-[680px] flex-col justify-center gap-6 px-8 py-24 text-center text-slate-800">
      {LINES.map((line) => (
        <p key={line} className="heading-4 md:heading-3">
          {line.split(' ').map((word, i) => (
            <span
              key={i}
              className="tagline-word inline-block pr-[0.25em]">
              {word}
            </span>
          ))}
        </p>
      ))}
    </section>
  );
}
