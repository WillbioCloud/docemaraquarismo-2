import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';

const MICRO_BUBBLES = [
  { left: '12%', top: '26%', size: 4, drift: '6px', delay: '40ms' },
  { left: '24%', top: '42%', size: 6, drift: '-8px', delay: '70ms' },
  { left: '37%', top: '20%', size: 3, drift: '5px', delay: '20ms' },
  { left: '49%', top: '52%', size: 5, drift: '-6px', delay: '90ms' },
  { left: '61%', top: '30%', size: 4, drift: '7px', delay: '50ms' },
  { left: '74%', top: '46%', size: 6, drift: '-7px', delay: '80ms' },
  { left: '86%', top: '24%', size: 3, drift: '6px', delay: '30ms' },
  { left: '92%', top: '58%', size: 5, drift: '-5px', delay: '100ms' },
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
    const timer = window.setTimeout(() => setActive(false), 580);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!active) return null;

  return (
    <div key={transitionKey} className="page-transition" aria-hidden="true">
      <div className="pt-wave-sheet">
        <svg className="pt-wave-edge pt-wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,90 L0,46 C240,8 480,82 720,44 C960,6 1200,74 1440,36 L1440,90 Z"
            fill="#041824"
          />
          <path
            d="M0,46 C240,8 480,82 720,44 C960,6 1200,74 1440,36"
            fill="none"
            stroke="url(#pt-crest-glow)"
            strokeWidth="2.5"
          />
          <defs>
            <linearGradient id="pt-crest-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#19e4df" stopOpacity="0.15" />
              <stop offset="35%" stopColor="#5ff8f2" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#19e4df" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#19e4df" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>

        <div className="pt-wave-body">
          <div className="pt-caustic" />
          {MICRO_BUBBLES.map((b, i) => (
            <span
              key={i}
              className="pt-micro-bubble"
              style={
                {
                  left: b.left,
                  top: b.top,
                  width: b.size,
                  height: b.size,
                  animationDelay: b.delay,
                  '--drift': b.drift,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <svg className="pt-wave-edge pt-wave-bottom" viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,42 C1180,84 920,12 680,50 C440,86 210,18 0,52 Z"
            fill="#031019"
          />
        </svg>
      </div>
    </div>
  );
}
