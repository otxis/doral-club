import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { gsap, usePrefersReducedMotion } from '../../lib/motion';
import { useViewportVideo } from '../../lib/useViewportVideo';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';
import type { AppView } from '../../i18n/translations';

interface HeroSectionProps {
  preloaderDone: boolean;
  onNavigate: (view: AppView) => void;
}

export function HeroSection({ preloaderDone, onNavigate }: HeroSectionProps) {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const exitVeilRef = useRef<HTMLDivElement | null>(null);

  const fallbackImg = ASSETS.piscinaPrimary ?? ASSETS.porteria;
  const posterImg = ASSETS.porteria ?? ASSETS.piscinaPrimary ?? undefined;
  const showVideo = Boolean(ASSETS.videos.hero) && !videoFailed && !reducedMotion;

  // Pause Hero video automatically when scrolled out of viewport or tab hidden
  useViewportVideo(videoRef, showVideo);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (reducedMotion || !section) return;

    const mm = gsap.matchMedia();

    // Desktop (>=1024px): Cinematic pinned zoom-out & coastal mist dissolve
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.05,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        if (mediaLayerRef.current) {
          tl.fromTo(
            mediaLayerRef.current,
            { scale: 1 },
            { scale: 1.16, ease: 'none', duration: 1 },
            0
          );
        }
        if (contentRef.current) {
          tl.to(contentRef.current, { y: -54, opacity: 0, ease: 'none', duration: 0.56 }, 0.06);
        }
        if (cueRef.current) {
          tl.to(cueRef.current, { y: 20, opacity: 0, ease: 'none', duration: 0.4 }, 0.04);
        }
        if (exitVeilRef.current) {
          tl.fromTo(
            exitVeilRef.current,
            { opacity: 0 },
            { opacity: 1, ease: 'none', duration: 0.52 },
            0.48
          );
        }
      }, section);

      return () => ctx.revert();
    });

    // Mobile & Tablet (<1024px): Unpinned native scroll with ultra-light compositor parallax
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        if (mediaLayerRef.current) {
          gsap.fromTo(
            mediaLayerRef.current,
            { yPercent: 0 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-chapter-index="0"
      data-telemetry="light"
      className="relative h-[100dvh] min-h-[580px] w-full overflow-clip bg-[#4A3C35] text-[#DBD6CC]"
    >
      {/* Full-Bleed Ambient Media Layer */}
      <div ref={mediaLayerRef} className="absolute inset-0 z-0 will-change-transform">
        {showVideo ? (
          <video
            ref={videoRef}
            src={ASSETS.videos.hero ?? undefined}
            poster={posterImg}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <SmartImage
            src={fallbackImg}
            alt={t.brand.name}
            priority
            darkFallback
            className={`h-full w-full object-cover object-center ${
              reducedMotion ? '' : 'animate-ken-burns'
            }`}
          />
        )}
      </div>

      {/* Multi-stop SW Dark Cove Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(74,60,53,0.58) 0%, rgba(74,60,53,0.24) 38%, rgba(74,60,53,0.44) 70%, rgba(74,60,53,0.82) 100%), radial-gradient(ellipse 74% 52% at 50% 48%, rgba(74,60,53,0.38) 0%, rgba(74,60,53,0) 100%)',
        }}
      />

      {/* Editorial Foreground Stage */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-6 pb-8 pt-28 text-center sm:px-10 sm:pb-12 sm:pt-32">
        <div className="h-2" aria-hidden="true" />

        <div ref={contentRef} className="mx-auto flex max-w-4xl flex-col items-center">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#DBD6CC]/90 sm:text-xs">
            {t.vista.hero.eyebrow}
          </p>

          <MaskLines
            as="h1"
            immediate
            ready={preloaderDone}
            delay={0.08}
            lines={t.vista.hero.headlineLines}
            className="font-[var(--font-editorial)] text-[clamp(3.15rem,8.6vw,7.4rem)] font-light leading-[0.94] tracking-[-0.015em] text-[#DBD6CC] drop-shadow-[0_4px_28px_rgba(74,60,53,0.5)]"
            lineClassName="last:italic last:font-normal"
          />

          <span
            aria-hidden="true"
            className="my-5 block h-[1px] w-16 bg-[#8294A4] sm:my-7 sm:w-20"
          />

          <p className="max-w-xl text-sm font-light leading-relaxed text-[#DBD6CC]/92 sm:text-base">
            {t.vista.hero.tagline}
          </p>

          <button
            type="button"
            onClick={() => onNavigate('interiores')}
            className="doral-glass-soft group mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#DBD6CC]/38 bg-[#4A3C35]/48 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#DBD6CC] transition-[background-color,border-color,color] duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
          >
            <span>{t.vista.hero.exploreResidences}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* Animated Vertical Scroll Indicator */}
        <div
          ref={cueRef}
          className="flex flex-col items-center gap-2.5 text-[#DBD6CC]/85"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.26em]">
            {t.vista.hero.scrollCue}
          </span>
          <div className="relative h-10 w-[1px] overflow-hidden bg-[#DBD6CC]/28">
            <span className="animate-scroll-drop block h-5 w-full bg-[#8294A4]" />
          </div>
        </div>
      </div>

      {/* Draft of Mist Exit Veil (scrubbed on desktop scroll into Manifesto) */}
      <div
        ref={exitVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(219,214,204,0.34) 0%, rgba(219,214,204,0.86) 68%, #DBD6CC 100%)',
        }}
      />
    </section>
  );
}
