import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const BUBBLES = [
  { left: '8%', size: 10, delay: '0ms', dur: '420ms' },
  { left: '19%', size: 16, delay: '35ms', dur: '460ms' },
  { left: '31%', size: 8, delay: '15ms', dur: '390ms' },
  { left: '44%', size: 14, delay: '50ms', dur: '450ms' },
  { left: '56%', size: 11, delay: '20ms', dur: '410ms' },
  { left: '68%', size: 18, delay: '45ms', dur: '470ms' },
  { left: '79%', size: 9, delay: '10ms', dur: '400ms' },
  { left: '90%', size: 13, delay: '30ms', dur: '440ms' },
];

const FISH = [
  { top: '28%', scale: 1.05, delay: '0ms', dur: '430ms' },
  { top: '54%', scale: 0.78, delay: '45ms', dur: '460ms' },
  { top: '72%', scale: 0.62, delay: '25ms', dur: '410ms' },
];

export function PageTransition() {
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);
  const [transitionKey, setTransitionKey] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setTransitionKey(k => k + 1);
    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 500);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!active) return null;

  return (
    <div key={transitionKey} className="page-transition" aria-hidden="true">
      <div className="pt-veil" />
      <div className="pt-bubbles">
        {BUBBLES.map((b, i) => (
          <span
            key={i}
            className="pt-bubble"
            style={{
              left: b.left,
              width: b.size,
              height: b.size,
              animationDelay: b.delay,
              animationDuration: b.dur,
            }}
          />
        ))}
      </div>
      <div className="pt-school">
        {FISH.map((f, i) => (
          <svg
            key={i}
            className="pt-fish"
            viewBox="0 0 64 28"
            fill="none"
            style={{
              top: f.top,
              width: `${Math.round(58 * f.scale)}px`,
              animationDelay: f.delay,
              animationDuration: f.dur,
            }}
          >
            <path
              d="M62 14C53 4 38 2 24 8C17 11 12 13 10 14C12 15 17 17 24 20C38 26 53 24 62 14Z"
              fill="currentColor"
            />
            <path d="M12 14L2 5L5 14L2 23L12 14Z" fill="currentColor" opacity="0.82" />
          </svg>
        ))}
      </div>
    </div>
  );
}
