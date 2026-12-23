import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { EASES, gsap, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow, RevealBlock } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';

export function AerialManifestoSection() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();

  const manifestoRef = useRef<HTMLDivElement | null>(null);
  const beachBgRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);

  const aerialItems = useMemo(
    () =>
      t.vista.manifesto.aerialViews
        .map((view) => ({
          ...view,
          src: ASSETS.aerialGallery[view.id],
        }))
        .filter((item) => Boolean(item.src)),
    [t.vista.manifesto.aerialViews]
  );

  const [activeAerialIdx, setActiveAerialIdx] = useState(0);
  const currentAerial = aerialItems[activeAerialIdx] ?? aerialItems[0];

  // Beach background parallax on desktop
  useLayoutEffect(() => {
    const wrap = manifestoRef.current;
    const bg = beachBgRef.current;
    if (reducedMotion || !wrap || !bg) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          bg,
          { yPercent: -9, scale: 1.15 },
          {
            yPercent: 9,
            scale: 1.15,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }, wrap);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  // Aerial 3D expansion — pinned clip-path on desktop (>=1024px), unpinned smooth entrance on mobile/tablet
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const img = imgRef.current;
    if (reducedMotion || !stage || !frame || !img) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 1.25)}`,
            pin: true,
            pinSpacing: true,
            scrub: 1.1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          frame,
          { clipPath: 'inset(24% 11% 10% 11% round 3px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: EASES.InOut, duration: 0.65 },
          0
        ).fromTo(
          img,
          { scale: 1.04 },
          { scale: 1.12, ease: 'none', duration: 0.95 },
          0.05
        );

        if (headRef.current) {
          tl.to(headRef.current, { y: -28, opacity: 0, ease: 'none', duration: 0.24 }, 0);
        }

        if (captionRef.current) {
          tl.fromTo(
            captionRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, ease: EASES.Out, duration: 0.34 },
            0.48
          );
        }
      }, stage);

      return () => ctx.revert();
    });

    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        gsap.set(frame, { clipPath: 'none' });
        if (captionRef.current) {
          gsap.set(captionRef.current, { opacity: 1, y: 0 });
        }
        gsap.fromTo(
          img,
          { scale: 1.05 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }, stage);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const goPrevAerial = () => {
    setActiveAerialIdx((prev) => (prev - 1 + aerialItems.length) % aerialItems.length);
  };

  const goNextAerial = () => {
    setActiveAerialIdx((prev) => (prev + 1) % aerialItems.length);
  };

  return (
    <section
      data-chapter-index="1"
      data-telemetry="dark"
      className="relative overflow-x-clip bg-[#DBD6CC] text-[#4A3C35]"
    >
      {/* Editorial Architectural Manifesto with Beach Background (VERT_playa) */}
      <div
        ref={manifestoRef}
        className="relative overflow-clip px-6 pb-16 pt-24 sm:px-10 sm:pb-24 sm:pt-32 lg:pl-24 lg:pr-14"
      >
        {ASSETS.manifestoBeach && (
          <>
            <div
              ref={beachBgRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
            >
              <SmartImage
                src={ASSETS.manifestoBeach}
                alt=""
                className="h-full w-full object-cover object-[center_58%] opacity-85"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(219,214,204,0.72) 0%, rgba(219,214,204,0.22) 32%, rgba(219,214,204,0.28) 72%, rgba(219,214,204,0.88) 100%), radial-gradient(ellipse 68% 62% at 28% 52%, rgba(219,214,204,0.42) 0%, rgba(219,214,204,0.06) 100%)',
              }}
            />
          </>
        )}

        <PalmShadow side="right" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
                {t.vista.manifesto.eyebrow}
              </p>
              <MaskLines
                as="h2"
                lines={t.vista.manifesto.lines}
                className="font-[var(--font-editorial)] text-[clamp(2.35rem,5vw,4.5rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#4A3C35]"
                lineClassName="nth-[2]:italic nth-[2]:text-[#8A8074]"
              />
            </div>

            <RevealBlock delay={0.14} className="lg:col-span-4 lg:pb-2">
              <span className="mb-4 block h-[1px] w-12 bg-[#8A8074]" />
              <p className="text-sm leading-[1.8] text-[#4A3C35]/88 sm:text-[15px]">
                {t.vista.manifesto.body}
              </p>
            </RevealBlock>
          </div>
        </div>
      </div>

      {/* Aerial 3D Architectural Showcase + Horizontal Views Gallery */}
      <div
        ref={stageRef}
        className="relative flex min-h-[540px] w-full flex-col justify-between overflow-clip bg-gradient-to-b from-[#DBD6CC] via-[#9EA3A6]/30 to-[#4A3C35]/20 lg:h-[100dvh] lg:min-h-[620px]"
      >
        <div
          ref={headRef}
          className="relative z-10 px-6 pb-6 pt-12 text-center lg:pb-8 lg:pt-20"
        >
          <div className="doral-glass-soft mx-auto inline-block rounded-sm border border-[#8A8074]/25 bg-[#DBD6CC]/92 px-6 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A8074] sm:text-[11px]">
              {t.vista.manifesto.aerialEyebrow}
            </p>
            <h3 className="mt-1.5 font-[var(--font-editorial)] text-[clamp(1.7rem,3.3vw,2.75rem)] font-normal leading-tight text-[#4A3C35]">
              {t.vista.manifesto.aerialTitle}
            </h3>
          </div>
        </div>

        {/* Full-bleed expanding frame on desktop / crisp 16:10 canvas on mobile */}
        <div
          ref={frameRef}
          className="relative aspect-[16/10] w-full overflow-clip sm:aspect-[16/9] lg:absolute lg:inset-0 lg:z-[5] lg:aspect-auto"
        >
          <div ref={imgRef} className="relative h-full w-full will-change-transform">
            {aerialItems.map((item, idx) => {
              const isActive = idx === activeAerialIdx;
              return (
                <div
                  key={item.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-[opacity,transform] ease-out ${
                    reducedMotion ? 'duration-200' : 'duration-500'
                  } ${isActive ? 'z-[1] scale-100 opacity-100' : 'z-0 scale-[1.03] opacity-0'}`}
                >
                  <SmartImage
                    src={item.src}
                    alt={item.label}
                    priority={idx === 0}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              );
            })}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                'linear-gradient(180deg, rgba(74,60,53,0.16) 0%, rgba(74,60,53,0) 44%, rgba(74,60,53,0.72) 100%)',
            }}
          />
        </div>

        {/* Horizontal Aerial Views Switcher & Floating Editorial Caption */}
        <div
          ref={captionRef}
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 pb-10 pt-5 sm:px-10 lg:pointer-events-auto lg:absolute lg:inset-x-0 lg:bottom-8 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:px-12 lg:pb-0 lg:pt-0 lg:pl-24"
        >
          {/* Horizontal Perspective Selector Bar */}
          {aerialItems.length > 1 && (
            <div className="min-w-0 flex-1 space-y-2.5">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#4A3C35] lg:text-[#DBD6CC]">
                {t.vista.manifesto.aerialGalleryLabel}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrevAerial}
                  aria-label={t.interiores.prev}
                  className="doral-glass-soft flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8A8074]/45 bg-[#DBD6CC]/92 text-[#4A3C35] transition-colors hover:border-[#8294A4] hover:bg-[#8294A4]"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <div
                  role="tablist"
                  aria-label={t.vista.manifesto.aerialGalleryLabel}
                  className="no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible"
                >
                  {aerialItems.map((item, idx) => {
                    const active = idx === activeAerialIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveAerialIdx(idx)}
                        className={`doral-glass-soft shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] transition-[background-color,border-color,color] duration-300 ${
                          active
                            ? 'border-[#4A3C35] bg-[#4A3C35] text-[#DBD6CC]'
                            : 'border-[#8A8074]/45 bg-[#DBD6CC]/92 text-[#4A3C35] hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')} · {item.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goNextAerial}
                  aria-label={t.interiores.next}
                  className="doral-glass-soft flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8A8074]/45 bg-[#DBD6CC]/92 text-[#4A3C35] transition-colors hover:border-[#8294A4] hover:bg-[#8294A4]"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          )}

          {/* Active Aerial Perspective Caption */}
          <div className="doral-glass w-full max-w-sm shrink-0 border border-[#8A8074]/35 bg-[#DBD6CC]/95 p-4 text-left sm:p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A8074]">
              {currentAerial?.label ?? t.vista.manifesto.aerialEyebrow}
            </p>
            <AnimatePresence mode="wait">
              <motion.p
                key={currentAerial?.id ?? 'default'}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.28, ease: EASES.editorialBezier }}
                className="mt-1.5 text-xs leading-relaxed text-[#4A3C35]/88 sm:text-sm"
              >
                {currentAerial?.caption ?? t.vista.manifesto.aerialCaption}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
