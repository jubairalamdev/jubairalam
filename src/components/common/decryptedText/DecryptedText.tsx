'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { memoryFonts } from './fontMetrics';

type DecryptedTextEffect = 'scramble' | 'flip' | 'fade';
type DecryptedTextAnimateOn = 'view' | 'hover' | 'inViewHover' | 'click';
type DecryptedTextRevealDirection = 'start' | 'end' | 'center' | 'random';
type DecryptedTextClickMode = 'once' | 'toggle';

export type DecryptedTextProps = {
  text: string;
  effect?: DecryptedTextEffect;
  scrambleColor?: string;
  speed?: number;
  maxIterations?: number;
  sequential?: boolean;
  revealDirection?: DecryptedTextRevealDirection;
  useOriginalCharsOnly?: boolean;
  characters?: string;
  animateOn?: DecryptedTextAnimateOn;
  clickMode?: DecryptedTextClickMode;
  hoverRadius?: number;
  loop?: boolean;
  loopDelay?: number;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
};

type Frame = {
  shown: string[];
  revealed: boolean[];
  squeeze: number[];
  tint: number[];
  dim: number[];
};

type Run = {
  forward: boolean;
  iteration: number;
  queue: number[];
};

const FADE_FLOOR = 0.16;
const FADE_PEAK = 0.62;
const FADE_LEAD = 6;
const SETTLE =
  'color 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
const DEFAULT_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const isSpace = (char: string) => /\s/.test(char);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

const flipFrames = (angle: number, opacity: number) => [
  {
    transform: `perspective(4em) translateZ(-0.42em) rotateX(${angle}deg) translateZ(0.42em)`,
    opacity,
  },
  { transform: 'perspective(4em) translateZ(-0.42em) rotateX(0deg) translateZ(0.42em)', opacity: 1 },
];

const initialFrame = (chars: string[], pool: string[], startsHidden: boolean): Frame => {
  const revealed = chars.map((char) => !startsHidden || isSpace(char));
  return {
    shown: chars.map((char, index) =>
      revealed[index] ? char : pool[(char.codePointAt(0)! + index * 7) % pool.length]
    ),
    revealed,
    squeeze: chars.map(() => 1),
    tint: revealed.map((shown) => (shown ? 0 : 1)),
    dim: revealed.map((shown) => (shown ? 1 : FADE_FLOOR)),
  };
};

export default function DecryptedText({
  text,
  effect = 'scramble',
  scrambleColor = '',
  speed = 50,
  maxIterations = 10,
  sequential = false,
  revealDirection = 'start',
  useOriginalCharsOnly = false,
  characters = DEFAULT_CHARACTERS,
  animateOn = 'hover',
  clickMode = 'once',
  hoverRadius = 0,
  loop = false,
  loopDelay = 2000,
  className = '',
  parentClassName = '',
  encryptedClassName = '',
}: DecryptedTextProps) {
  const chars = useMemo(() => Array.from(String(text ?? '')), [text]);

  const pool = useMemo(() => {
    const letters = chars.filter((char) => !isSpace(char));
    const source = useOriginalCharsOnly ? Array.from(new Set(letters)) : Array.from(characters);
    return source.length ? source : letters.length ? letters : ['*'];
  }, [useOriginalCharsOnly, chars, characters]);

  const viewTrigger = animateOn === 'view' || animateOn === 'inViewHover';
  const clickTrigger = animateOn === 'click';
  const pointerTrigger = animateOn === 'hover' || animateOn === 'inViewHover';
  const radiusActive = pointerTrigger && hoverRadius > 0;
  const step = Math.max(16, speed);

  const [frame, setFrame] = useState<Frame>(() =>
    initialFrame(chars, pool, clickTrigger || viewTrigger)
  );

  const rootRef = useRef<HTMLSpanElement>(null);
  const cellsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const centersRef = useRef<({ x: number; y: number } | null)[]>([]);
  const maskRef = useRef<boolean[]>(frame.revealed);
  const shownRef = useRef<string[]>(frame.shown);
  const squeezeRef = useRef<number[]>(frame.squeeze);
  const heatRef = useRef<number[]>([]);
  const warmthRef = useRef(false);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const runRef = useRef<Run | null>(null);
  const playRef = useRef(false);
  const targetRef = useRef(!(clickTrigger || viewTrigger));
  const axisRef = useRef<HTMLSpanElement>(null);
  const visibleRef = useRef(true);
  const timerRef = useRef<number | null>(null);
  const holdRef = useRef<number | null>(null);
  const pendingRef = useRef<(() => void) | null>(null);
  const metricsRef = useRef<{ font: string; spacing: number } | null>(null);
  const paintRef = useRef<() => void>(() => {});
  const startRef = useRef<(forward: boolean, from?: boolean[]) => void>(() => {});

  const revealOrder = useMemo(() => {
    const order = chars.reduce<number[]>((list, char, index) => {
      if (!isSpace(char)) list.push(index);
      return list;
    }, []);
    if (revealDirection === 'end') return order.reverse();
    if (revealDirection === 'center') {
      const middle = Math.floor(chars.length / 2);
      return order.sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle));
    }
    if (revealDirection === 'random') {
      for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    }
    return order;
  }, [chars, revealDirection]);

  /**
   * What one full pass lasts with the current settings. Loop holds are derived
   * from it so on-screen pauses scale with speed instead of re-triggering work.
   */
  const cycleMs = useMemo(() => {
    const letters = chars.filter((char) => !isSpace(char)).length;
    const steps = sequential ? Math.max(1, letters) : Math.max(1, maxIterations);
    return steps * step;
  }, [chars, sequential, maxIterations, step]);

  /** Pause between loops: keeps a readable hold while scaling with the run length. */
  const holdMs = Math.max(loopDelay, cycleMs);

  const fit = (index: number, glyph: string) => {
    const node = rootRef.current;
    if (!metricsRef.current && node) metricsRef.current = memoryFonts.read(node);
    const metrics = metricsRef.current;
    if (!metrics) return 1;
    const room = memoryFonts.measure(metrics.font, chars[index] ?? glyph) + metrics.spacing;
    const need = memoryFonts.measure(metrics.font, glyph) + metrics.spacing;
    return need > room + 0.01 ? Math.round(Math.max(0.05, room / need) * 1000) / 1000 : 1;
  };

  const paint = () => {
    const mask = maskRef.current;
    const heat = heatRef.current;
    const run = runRef.current;
    const ranks =
      run?.forward && sequential ? new Map(run.queue.map((index, rank) => [index, rank])) : null;
    const ramp = run?.forward && !sequential ? Math.min(1, run.iteration / Math.max(1, maxIterations)) : 0;
    const shown: string[] = [];
    const revealed: boolean[] = [];
    const squeeze: number[] = [];
    const tint: number[] = [];
    const dim: number[] = [];

    chars.forEach((char, index) => {
      const blank = isSpace(char);
      const hot = blank ? 0 : heat[index] || 0;
      const hidden = !blank && !mask[index];
      const scrambled = hidden || (hot > 0 && Math.random() < hot * 2);
      const glyph = scrambled ? pool[Math.floor(Math.random() * pool.length)] : char;

      shown.push(glyph);
      revealed.push(!scrambled);
      squeeze.push(scrambled ? fit(index, glyph) : 1);

      if (!scrambled) {
        tint.push(0);
        dim.push(1);
      } else if (!hidden) {
        const level = Math.min(1, hot * 1.5);
        tint.push(level);
        dim.push(1 - (1 - FADE_FLOOR) * level);
      } else {
        const rank = ranks?.get(index);
        const lift = rank === undefined ? ramp : Math.max(0, 1 - rank / FADE_LEAD);
        tint.push(1);
        dim.push(FADE_FLOOR + (FADE_PEAK - FADE_FLOOR) * lift);
      }
    });

    shownRef.current = shown;
    squeezeRef.current = squeeze;
    setFrame({ shown, revealed, squeeze, tint, dim });
  };

  const stopTicker = () => {
    if (timerRef.current === null) return;
    window.clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const ensureTicker = () => {
    if (timerRef.current === null) timerRef.current = window.setInterval(() => tickRef.current(), step);
  };

  const clearHold = () => {
    if (holdRef.current === null) return;
    window.clearTimeout(holdRef.current);
    holdRef.current = null;
    pendingRef.current = null;
  };

  const schedule = (task: () => void, delay: number) => {
    clearHold();
    holdRef.current = window.setTimeout(() => {
      holdRef.current = null;
      if (visibleRef.current) task();
      else pendingRef.current = task;
    }, delay);
  };

  const restart = () => {
    // Alternate hide/show so a loop keeps moving instead of settling forever.
    trackRef.current = !trackRef.current;
    start(trackRef.current, chars.map((char) => isSpace(char)));
  };

  const start = (forward: boolean, from?: boolean[]) => {
    runRef.current = null;
    clearHold();
    targetRef.current = forward;
    if (from) maskRef.current = from;

    if (prefersReducedMotion()) {
      maskRef.current = chars.map((char) => forward || isSpace(char));
      paint();
      return;
    }

    const mask = maskRef.current;
    const order = forward ? revealOrder : [...revealOrder].reverse();
    runRef.current = {
      forward,
      iteration: 0,
      queue: sequential ? order.filter((index) => mask[index] !== forward) : [],
    };
    paint();
    ensureTicker();
  };

  const warm = () => {
    const heat = heatRef.current;
    const pointer = pointerRef.current;
    const box = pointer && rootRef.current ? rootRef.current.getBoundingClientRect() : null;
    const cool = 1 / Math.max(1, maxIterations);
    let active = false;

    chars.forEach((char, index) => {
      if (isSpace(char)) return;
      let target = 0;
      const center = centersRef.current[index];
      if (box && center) {
        const distance =
          Math.hypot(box.left + center.x - pointer!.x, box.top + center.y - pointer!.y) /
          Math.max(1, hoverRadius);
        if (distance < 1) target = 1 - distance * distance * (3 - 2 * distance);
      }
      const value = Math.max((heat[index] || 0) - cool, target);
      heat[index] = value > 0.001 ? value : 0;
      if (heat[index] > 0) active = true;
    });

    warmthRef.current = active;
  };

  const tick = () => {
    const run = runRef.current;
    if (run) {
      run.iteration += 1;
      let mask = maskRef.current;
      let done: boolean;

      if (sequential) {
        const index = run.queue.shift();
        if (index !== undefined) {
          mask = mask.slice();
          mask[index] = run.forward;
        }
        done = run.queue.length === 0;
      } else if (run.forward) {
        done = run.iteration >= maxIterations;
        if (done) mask = chars.map(() => true);
      } else {
        const shownLetters = mask.reduce<number[]>((list, shown, index) => {
          if (shown && !isSpace(chars[index])) list.push(index);
          return list;
        }, []);
        const hideCount = Math.max(
          1,
          Math.ceil(chars.filter((char) => !isSpace(char)).length / Math.max(1, maxIterations))
        );
        mask = mask.slice();
        for (let i = 0; i < hideCount && shownLetters.length; i += 1) {
          mask[shownLetters.splice(Math.floor(Math.random() * shownLetters.length), 1)[0]] = false;
        }
        done = shownLetters.length === 0 || run.iteration >= maxIterations;
        if (done) mask = chars.map((char) => isSpace(char));
      }

      maskRef.current = mask;
      if (done) runRef.current = null;
    }

    if (radiusActive) warm();
    else warmthRef.current = false;

    paint();
    if (!runRef.current && !warmthRef.current) {
      stopTicker();
      if (loop) schedule(restart, holdMs);
    }
  };

  const tickRef = useRef(tick);
  const trackRef = useRef(false);

  const measure = () => {
    const node = rootRef.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    centersRef.current = chars.map((char, index) => {
      const cell = cellsRef.current[index];
      if (isSpace(char) || !cell) return null;
      const rect = cell.getBoundingClientRect();
      return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
    });
  };

  useIsomorphicLayoutEffect(() => {
    tickRef.current = tick;
    paintRef.current = paint;
    startRef.current = start;
  });

  useIsomorphicLayoutEffect(() => {
    runRef.current = null;
    clearHold();
    stopTicker();
    playRef.current = false;
    const hidden = clickTrigger || (viewTrigger && !prefersReducedMotion());
    targetRef.current = !hidden;
    maskRef.current = chars.map((char) => !hidden || isSpace(char));
    heatRef.current = chars.map(() => 0);
    pointerRef.current = null;
    const next = initialFrame(chars, pool, hidden);
    shownRef.current = next.shown;
    squeezeRef.current = next.squeeze;
    setFrame(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animateOn, chars]);

  useEffect(
    () => () => {
      stopTicker();
      clearHold();
    },
    []
  );

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    let width = node.getBoundingClientRect().width;
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.width;
      if (Math.abs(next - width) < 0.5) return;
      width = next;
      metricsRef.current = memoryFonts.read(node);
      setFrame((previous) => ({
        ...previous,
        squeeze: shownRef.current.map((glyph, index) =>
          previous.revealed[index] ? 1 : fit(index, glyph)
        ),
      }));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (timerRef.current === null) return;
    stopTicker();
    ensureTicker();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  useEffect(() => {
    if (loop) return;
    clearHold();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        visibleRef.current = visible;
        if (!visible) return;
        if (viewTrigger && !playRef.current) {
          playRef.current = true;
          startRef.current(true);
        }
        const resume = pendingRef.current;
        pendingRef.current = null;
        resume?.();
        if (viewTrigger) observer.disconnect();
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      visibleRef.current = true;
    };
  }, [viewTrigger, chars, loop]);

  const revealedRef = useRef<boolean[]>(frame.revealed);

  useIsomorphicLayoutEffect(() => {
    const previous = revealedRef.current;
    revealedRef.current = frame.revealed;
    if (effect !== 'flip' || prefersReducedMotion()) return;
    // Animate only the letters whose state changed this frame, never the whole word.
    frame.revealed.forEach((revealed, index) => {
      if (previous[index] === revealed) return;
      const node = cellsRef.current[index];
      if (!node || typeof node.animate !== 'function' || isSpace(chars[index] ?? ' ')) return;
      if (!revealed) {
        node.animate(flipFrames(58 + Math.random() * 26, 0.3), {
          duration: Math.min(step * 0.92, 240),
          easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)',
        });
      } else {
        node.animate(flipFrames(90, 0), {
          duration: Math.min(Math.max(step * 7, 360), 760),
          easing: 'cubic-bezier(0.34, 1.45, 0.64, 1)',
        });
      }
    });
  }, [frame, effect, chars, step]);

  const trackPointer = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (prefersReducedMotion()) return;
    if (!pointerRef.current) measure();
    pointerRef.current = { x: event.clientX, y: event.clientY };
    ensureTicker();
  };

  const handleMouseEnter = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (radiusActive) {
      trackPointer(event);
      return;
    }
    if (runRef.current) return;
    start(true, chars.map((char) => isSpace(char)));
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (radiusActive) trackPointer(event);
  };

  const handleMouseLeave = () => {
    if (radiusActive) {
      pointerRef.current = null;
      return;
    }
    runRef.current = null;
    clearHold();
    targetRef.current = true;
    maskRef.current = chars.map(() => true);
    paint();
    stopTicker();
  };

  const handleClick = () => {
    if (clickMode === 'toggle') start(!targetRef.current);
    else if (!targetRef.current) start(true);
  };

  const groups = useMemo(() => {
    const result: ({ key: number; letters: number[] } | string)[] = [];
    let word: { key: number; letters: number[] } | null = null;
    chars.forEach((char, index) => {
      if (isSpace(char)) {
        result.push(char);
        word = null;
        return;
      }
      if (!word) {
        word = { key: index, letters: [] };
        result.push(word);
      }
      word.letters.push(index);
    });
    return result;
  }, [chars]);

  const tinted = Boolean(scrambleColor);
  const fading = effect === 'fade';
  const settling = tinted || fading;

  const squeezeStyle = (index: number): React.CSSProperties => {
    const squeeze = frame.squeeze[index] ?? 1;
    return {
      position: 'absolute',
      top: 0,
      left: '50%',
      transform: squeeze < 1 ? `translateX(-50%) scaleX(${squeeze})` : 'translateX(-50%)',
    };
  };

  const cellStyle = (index: number, revealed: boolean): React.CSSProperties => {
    const style: React.CSSProperties = revealed
      ? {} // character cells stay inline so line height, kerning and wrapping are untouched
      : { position: 'relative', display: 'inline-block' };
    if (settling) style.transition = revealed ? SETTLE : `color 0.12s linear, opacity ${step}ms linear`;
    if (tinted && !revealed) style.color = scrambleColor;
    if (fading) style.opacity = revealed ? 1 : (frame.dim[index] ?? FADE_FLOOR);
    return style;
  };

  const interactions = pointerTrigger
    ? { onMouseEnter: handleMouseEnter, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave }
    : clickTrigger
      ? { onClick: handleClick }
      : {};

  return (
    <span
      ref={rootRef}
      className={parentClassName || undefined}
      style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}
      {...interactions}
    >
      <span ref={axisRef} style={{ position: 'relative', display: 'inline-block' }}>
        <span
          style={{
            position: 'absolute',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap',
            border: 0,
          }}
        >
          {chars.join('')}
        </span>

        <span aria-hidden="true">
        {groups.map((group) =>
          typeof group === 'string' ? (
            group
          ) : (
            <span key={group.key} style={{ whiteSpace: 'nowrap' }}>
              {group.letters.map((index) => {
                const char = chars[index];
                const revealed = frame.revealed[index] ?? true;
                return (
                  <span
                    key={index}
                    ref={(node) => {
                      cellsRef.current[index] = node;
                    }}
                    className={revealed ? className || undefined : encryptedClassName || undefined}
                    style={cellStyle(index, revealed)}
                  >
                    {revealed ? (
                      char
                    ) : (
                      <>
                        <span style={{ visibility: 'hidden' }}>{char}</span>
                        <span style={squeezeStyle(index)}>{frame.shown[index] ?? char}</span>
                      </>
                    )}
                  </span>
                );
              })}
            </span>
          )
        )}
        </span>
      </span>
    </span>
  );
}
