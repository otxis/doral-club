import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../lib/assets';
import { EASES, gsap, usePrefersReducedMotion } from '../lib/motion';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLanguage();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

  const [isDone, setIsDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mistRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const waveCurtainRef = useRef<SVGSVGElement | null>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (completedRef.current) return;

    window.scrollTo(0, 0);
    lockScroll();

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      unlockScroll();
      setIsDone(true);
      onCompleteRef.current();
    };

    // Fail-safe so slow networks or backgrounded tabs can never stall the opening
    const safetyTimeout = window.setTimeout(finish, reducedMotion ? 900 : 4800);

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.4,
          delay: 0.2,
          ease: 'power2.out',
          onComplete: () => {
            window.clearTimeout(safetyTimeout);
            finish();
          },
        });
        return;
      }

      // 3-phase cinematic opening (~2.9s total, GPU-only transform & opacity)
      const tl = gsap.timeline({
        delay: 0.12,
        onComplete: () => {
          window.clearTimeout(safetyTimeout);
          finish();
        },
      });

      // Phase 1: Soft coastal mist bloom & logo reveal (0.0s -> 1.12s)
      tl.addLabel('reveal', 0)
        .fromTo(
          mistRef.current,
          { scale: 0.78, opacity: 0.15 },
          { scale: 1.03, opacity: 1, duration: 1.05, ease: EASES.Out },
          'reveal'
        )
        .fromTo(
          logoWrapRef.current,
          { opacity: 0, y: 18, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.94, ease: EASES.Out },
          'reveal+=0.18'
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, ease: EASES.InOut },
          'reveal+=0.5'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.58, ease: EASES.Out },
          'reveal+=0.68'
        )

        // Phase 2: Contemplative breathing pause over coastal waves (1.12s -> 2.08s)
        .addLabel('hold', 1.12)
        .to(
          mistRef.current,
          { scale: 1.08, duration: 0.96, ease: 'sine.inOut' },
          'hold'
        )

        // Phase 3: Wave curtain lift & organic reveal into Hero (2.08s -> 2.88s)
        .addLabel('exit', 2.08)
        .to(
          [logoWrapRef.current, lineRef.current, subtitleRef.current],
          {
            opacity: 0,
            y: -20,
            duration: 0.52,
            stagger: 0.04,
            ease: EASES.In,
          },
          'exit'
        )
        .to(
          mistRef.current,
          {
            scale: 1.32,
            opacity: 0.18,
            duration: 0.75,
            ease: EASES.diveIn,
          },
          'exit+=0.04'
        )
        .to(
          waveCurtainRef.current,
          {
            yPercent: -24,
            opacity: 0.88,
            duration: 0.68,
            ease: EASES.InOut,
          },
          'exit+=0.02'
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            opacity: 0.96,
            duration: 0.8,
            ease: EASES.diveIn,
          },
          'exit+=0.14'
        );
    }, rootRef);

    return () => {
      window.clearTimeout(safetyTimeout);
      ctx.revert();
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      if (!completedRef.current) {
        unlockScroll();
      }
    };
  }, [lockScroll, unlockScroll, reducedMotion]);

  if (isDone) return null;

  return (
    <div
      ref={rootRef}
      aria-label="Cargando El Doral San Antero"
      className="fixed inset-0 z-[100] grid place-items-center overflow-clip bg-[#4A3C35] will-change-transform"
    >
      {/* Ambient Coastal Wave Footage */}
      {!reducedMotion && ASSETS.videos.preloader && (
        <video
          ref={videoRef}
          src={ASSETS.videos.preloader}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-38 mix-blend-screen"
        />
      )}

      {/* Dark Cove & Daphne Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_75%_at_50%_48%,rgba(130,148,164,0.34)_0%,rgba(74,60,53,0.88)_65%,rgba(74,60,53,0.98)_100%)]"
      />

      {/* Draft of Mist Radial Aura — allows logo.webp to blend smoothly via multiply */}
      <div
        ref={mistRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-[min(92vw,680px)] w-[min(92vw,680px)] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, #DBD6CC 0%, #DBD6CC 40%, rgba(219,214,204,0.92) 52%, rgba(219,214,204,0.42) 66%, rgba(74,60,53,0) 78%)',
        }}
      />

      {/* Layered Organic Wave Mist Edge at Bottom */}
      <svg
        ref={waveCurtainRef}
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-32 w-full opacity-55 sm:h-44"
      >
        <path
          d="M0,128 C280,210 520,40 820,124 C1090,198 1280,96 1440,132 L1440,240 L0,240 Z"
          fill="#DBD6CC"
          fillOpacity="0.28"
        />
        <path
          d="M0,164 C340,94 640,224 980,148 C1200,100 1340,152 1440,170 L1440,240 L0,240 Z"
          fill="#DBD6CC"
          fillOpacity="0.45"
        />
      </svg>

      {/* Centered Brand Identity — no z-index isolation so mix-blend-multiply blends directly into #DBD6CC mist */}
      <div className="relative flex flex-col items-center px-6 text-center">
        <div ref={logoWrapRef} className="mix-blend-multiply will-change-transform">
          {ASSETS.logo ? (
            <img
              src={ASSETS.logo}
              alt={t.brand.name}
              loading="eager"
              decoding="sync"
              className="mx-auto w-[clamp(13.5rem,36vw,21rem)] max-w-full object-contain brightness-[1.07] contrast-[1.12] select-none"
              style={{
                maskImage: 'radial-gradient(ellipse 84% 82% at 50% 50%, #4A3C35 72%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 84% 82% at 50% 50%, #4A3C35 72%, transparent 100%)',
              }}
            />
          ) : (
            <span className="font-[var(--font-editorial)] text-4xl tracking-[0.08em] text-[#4A3C35]">
              EL DORAL
            </span>
          )}
        </div>

        <span
          ref={lineRef}
          className="mt-4 block h-[1px] w-24 origin-center bg-[#8A8074]/85 will-change-transform"
        />

        <p
          ref={subtitleRef}
          className="mt-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#4A3C35]/90 sm:text-[11px]"
        >
          {t.brand.preloaderLine}
        </p>
      </div>
    </div>
  );
}
