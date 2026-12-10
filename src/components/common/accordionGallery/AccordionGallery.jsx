/* eslint-disable @next/next/no-img-element */
'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

import './AccordionGallery.css';

const DEFAULT_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M8 7H17V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-1.046-.014-1.898-2.782.62-3.369-1.21-3.369-1.21-.455-1.184-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.072 1.531 1.056 1.531 1.056.892 1.566 2.341 1.114 2.91.852.091-.662.35-1.114.636-1.37-2.22-.259-4.555-1.14-4.555-5.072 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.942-2.339 4.81-4.566 5.064.359.318.678.944.678 1.903 0 1.374-.012 2.482-.012 2.82 0 .273.18.59.688.49C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
  </svg>
);

const AccordionGallery = ({
  items = DEFAULT_ITEMS,
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  onChange,
  className = ''
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const descRefs = useRef([]);
  const actionRefs = useRef([]);
  const tlRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const m = window.matchMedia('(max-width: 520px), (pointer: coarse)');
    const update = () => setNarrow(m.matches);
    update();
    m.addEventListener?.('change', update);
    m.addListener?.(update);
    return () => {
      m.removeEventListener?.('change', update);
      m.removeListener?.(update);
    };
  }, []);

  const vertical = orientation === 'vertical';
  const verticalLayout = vertical || narrow;
  const effectiveTrigger = narrow ? 'click' : trigger;
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)));

  const setActiveIndex = useCallback((next) => {
    setActive((prev) => {
      const value = typeof next === 'function' ? next(prev) : next;
      if (value !== prev) onChange?.(value);
      return value;
    });
  }, [onChange]);

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const applyLayout = useCallback(
    animate => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];
        const desc = descRefs.current[i];
        const actions = actionRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = verticalLayout ? { rotateX: -rot } : { rotateY: rot };

        tl.to(panel, { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease }, 0);

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: verticalLayout ? 0 : isActive ? 0 : shift,
              y: verticalLayout ? (isActive ? 0 : shift) : 0,
              '--ag-gray': gray,
              '--ag-dim': isActive ? 0 : 0.35,
              duration: dur,
              ease
            },
            0
          );
        }

        if (showLabels && bar && text) {
          if (isActive) {
            tl.to([bar, text], { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger }, 0);
          } else {
            tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0);
          }
        }

        if (desc) {
          tl.to(desc, isActive
            ? { opacity: 1, y: 0, duration: dur, ease, delay: prefersReduced ? 0 : stagger }
            : { opacity: 0, y: 10, duration: dur * 0.45, ease }, 0);
        }
        if (actions) {
          tl.to(actions, isActive
            ? { opacity: 1, y: 0, duration: dur, ease, delay: prefersReduced ? 0 : stagger * 1.5, pointerEvents: 'auto' }
            : { opacity: 0, y: 10, duration: dur * 0.35, ease, pointerEvents: 'none' }, 0);
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      expandRatio,
      duration,
      ease,
      verticalLayout,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced
    ]
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const total = verticalLayout ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      mediaSizeRef.current = size;
      el.style.setProperty('--ag-media-size', `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, expandRatio, verticalLayout]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const handleEnter = i => {
    if (effectiveTrigger === 'hover') setActiveIndex(i);
  };

  const handleClick = (i, e) => {
    if (e.target.closest('.ag-panel__action')) return;
    if (effectiveTrigger === 'click' || i !== active) {
      e.preventDefault();
      setActiveIndex(i);
    }
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + count) % count);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${verticalLayout ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--ag-accent': accentColor,
        '--ag-overlay': overlayColor,
        '--ag-text': textColor,
        '--ag-gap': `${gap}px`,
        '--ag-radius': `${radius}px`,
        height: verticalLayout ? `${Math.round(height * (narrow ? 1.3 : 1.6))}px` : `${height}px`
      }}
      role="list"
      aria-label="Project gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        return (
          <div
            key={i}
            ref={el => (panelRefs.current[i] = el)}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
            style={{ borderRadius: `${radius}px` }}
            onClick={e => handleClick(i, e)}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => setActiveIndex(i)}
            onKeyDown={e => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
          >
            <span className="ag-panel__frame">
              <span className="ag-panel__media" ref={el => (mediaRefs.current[i] = el)}>
                <img src={item.image} alt={item.alt || item.label || ''} draggable="false" />
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
            </span>
            {showLabels && (
              <span className="ag-panel__label">
                <span className="ag-panel__label-top">
                  <span className="ag-panel__bar" ref={el => (barRefs.current[i] = el)} aria-hidden="true" />
                  <span className="ag-panel__text" ref={el => (textRefs.current[i] = el)}>
                    {item.label}
                  </span>
                </span>
                {item.description && (
                  <span className="ag-panel__desc" ref={el => (descRefs.current[i] = el)}>
                    {item.description}
                  </span>
                )}
                {(item.liveUrl || item.githubUrl) && (
                  <span className="ag-panel__actions" ref={el => (actionRefs.current[i] = el)}>
                    {item.liveUrl && (
                      <a
                        className="ag-panel__action bg-white! text-black!"
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${item.label} live demo`}
                        title="Live demo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowIcon />
                      </a>
                    )}
                    {item.githubUrl && (
                      <a
                        className="ag-panel__action"
                        href={item.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${item.label} source code`}
                        title="Source code"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GithubIcon />
                      </a>
                    )}
                  </span>
                )}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
