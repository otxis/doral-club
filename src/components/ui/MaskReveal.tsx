import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { EASES, gsap, usePrefersReducedMotion } from '../../lib/motion';

interface MaskLinesProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  lineClassName?: string;
  immediate?: boolean;
  ready?: boolean;
  delay?: number;
}

export function MaskLines({
  lines,
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  immediate = false,
  ready = true,
  delay = 0,
}: MaskLinesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const linesKey = lines.join('|');

  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const inners = root.querySelectorAll('.split-line-inner');
      if (!inners.length) return;

      if (reducedMotion) {
        gsap.set(inners, { yPercent: 0, opacity: 1 });
        return;
      }

      if (immediate) {
        if (!ready) {
          gsap.set(inners, { yPercent: 112, opacity: 0.01 });
          return;
        }
        gsap.fromTo(
          inners,
          { yPercent: 112, opacity: 0.01 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            delay,
            stagger: 0.12,
            ease: EASES.Out,
            clearProps: 'transform,opacity',
          }
        );
        return;
      }

      gsap.fromTo(
        inners,
        { yPercent: 112, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.02,
          delay,
          stagger: 0.12,
          ease: EASES.Out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [linesKey, ready, immediate, delay, reducedMotion]);

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className="split-line">
            <span className={`split-line-inner ${lineClassName}`}>{line}</span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 28,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.92,
          delay,
          ease: EASES.Out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  scale?: number;
  travelDesktop?: number;
  travelMobile?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  scale = 1.18,
  travelDesktop = 11,
  travelMobile = 3.5,
}: ParallaxFrameProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const media = mediaRef.current;
    if (reducedMotion || !wrapper || !media) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        media,
        { yPercent: -travelDesktop, scale },
        {
          yPercent: travelDesktop,
          scale,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        media,
        { yPercent: -travelMobile, scale: 1.07 },
        {
          yPercent: travelMobile,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [reducedMotion, scale, travelDesktop, travelMobile]);

  return (
    <div ref={wrapperRef} className={`relative overflow-clip ${className}`}>
      <div ref={mediaRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

export function PalmShadow({ side = 'right' }: { side?: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 420"
      fill="none"
      className={`pointer-events-none select-none absolute top-[-6%] z-0 hidden w-[clamp(18rem,40vw,36rem)] opacity-[0.05] lg:block lg:blur-[3px] ${
        side === 'right'
          ? 'right-[-6%] origin-top-right palm-breeze-right'
          : 'left-[-8%] origin-top-left palm-breeze-left -scale-x-100'
      }`}
    >
      <path
        d="M410 10C315 58 215 112 115 215"
        stroke="#4A3C35"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M365 38C305 18 242 20 185 45" stroke="#4A3C35" strokeWidth="14" strokeLinecap="round" />
      <path d="M332 62C265 48 195 62 128 102" stroke="#4A3C35" strokeWidth="16" strokeLinecap="round" />
      <path d="M294 92C225 88 152 112 88 164" stroke="#4A3C35" strokeWidth="15" strokeLinecap="round" />
      <path d="M250 128C185 134 118 168 62 232" stroke="#4A3C35" strokeWidth="13" strokeLinecap="round" />
      <path d="M204 166C148 184 96 226 54 294" stroke="#4A3C35" strokeWidth="11" strokeLinecap="round" />
      <path d="M342 54C358 122 350 194 316 264" stroke="#4A3C35" strokeWidth="14" strokeLinecap="round" />
      <path d="M300 84C314 152 296 226 252 298" stroke="#4A3C35" strokeWidth="14" strokeLinecap="round" />
      <path d="M258 120C264 190 236 262 184 334" stroke="#4A3C35" strokeWidth="12" strokeLinecap="round" />
      <path d="M214 156C212 222 178 286 128 352" stroke="#4A3C35" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}
