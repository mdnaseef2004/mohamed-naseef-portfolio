import { CSSProperties, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import naseefLogo from '../assets/naseef-logo.png';

interface PreloaderProps {
  onReveal?: () => void;
  onComplete?: () => void;
}

type PreloaderPhase = 'run' | 'exit' | 'done';

const GREETINGS = [
  { text: 'Asalam o Alikum', start: '0ms', end: '540ms', inDuration: 'var(--pl-first-in)' },
  { text: 'Hola', start: '660ms', end: '920ms' },
  { text: 'Bonjour', start: '1040ms', end: '1300ms' },
];

export function Preloader({ onReveal, onComplete }: PreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<PreloaderPhase>('run');

  useEffect(() => {
    const exitDelay = shouldReduceMotion ? 600 : 1760;
    const revealDelay = shouldReduceMotion ? 600 : 1980;
    const doneDelay = shouldReduceMotion ? 900 : 2360;

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
    }, exitDelay);

    const revealTimer = window.setTimeout(() => {
      onReveal?.();
    }, revealDelay);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, doneDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, [shouldReduceMotion, onReveal, onComplete]);

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      className="pl-root"
      data-phase={phase}
      aria-hidden="true"
    >
      <div className="pl-curtain">
        <div className="pl-slot">
          {GREETINGS.map((item) => (
            <span
              key={item.text}
              className="pl-word"
              style={
                {
                  '--pl-start': item.start,
                  '--pl-end': item.end,
                  ...(item.inDuration ? { '--pl-in': item.inDuration } : {}),
                } as CSSProperties
              }
            >
              {item.text}
            </span>
          ))}

          <img
            src={naseefLogo}
            alt=""
            className="pl-logo"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
