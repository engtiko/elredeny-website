import { useEffect, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delayMs?: number;
  speedMs?: number;
  lang?: 'ar' | 'en';
}

const LATIN_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const AR_GLYPHS = 'أبتثجحخدذرزسشصضطظعغفقكلمنهوي0123456789';

export function ScrambleText({
  text,
  className = '',
  delayMs = 0,
  speedMs = 26,
  lang = 'ar',
}: ScrambleTextProps) {
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRendered(text);
      return;
    }

    const glyphs = lang === 'ar' ? AR_GLYPHS : LATIN_GLYPHS;
    let rafId = 0;
    let timerId = 0;

    timerId = window.setTimeout(() => {
      const start = performance.now();
      const totalDur = Math.max(260, text.length * speedMs);

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / totalDur);
        const resolved = Math.floor(progress * text.length);
        if (progress >= 1) {
          setRendered(text);
          return;
        }
        const seed = Math.floor((now - start) / 40);
        let out = text.slice(0, resolved);
        for (let i = resolved; i < Math.min(text.length, resolved + 10); i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '—' || ch === '·' || ch === '-') {
            out += ch;
          } else {
            out += glyphs[(i * 7 + seed * 13) % glyphs.length];
          }
        }
        setRendered(out);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
    };
  }, [text, delayMs, speedMs, lang]);

  return <span className={className}>{rendered}</span>;
}
