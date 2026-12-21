import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, MoveHorizontal } from 'lucide-react';
import { ASSETS } from '../lib/assets';
import { EASES, usePrefersReducedMotion } from '../lib/motion';
import { useLanguage } from '../context/LanguageContext';
import { getResidences, type ResidenceModel } from '../data/residences';
import { SmartImage } from '../components/ui/SmartImage';
import { PalmShadow } from '../components/ui/MaskReveal';
import { InteriorImmersiveModal } from '../components/interiores/InteriorImmersiveModal';

interface InterioresViewProps {
  onModalStateChange: (isOpen: boolean) => void;
}

export function InterioresView({ onModalStateChange }: InterioresViewProps) {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const residences = useMemo(() => getResidences(t), [t]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomingIn, setZoomingIn] = useState(false);
  const [openResidenceId, setOpenResidenceId] = useState<string | null>(null);
  const zoomTimerRef = useRef<number | null>(null);

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-260, 0, 260], [-6.5, 0, 6.5]);

  const activeResidence = residences[activeIndex];
  const openResidence = useMemo(
    () => residences.find((r) => r.id === openResidenceId) ?? null,
    [residences, openResidenceId]
  );

  useEffect(() => {
    onModalStateChange(Boolean(openResidenceId) || zoomingIn);
    return () => {
      onModalStateChange(false);
    };
  }, [openResidenceId, zoomingIn, onModalStateChange]);

  useEffect(() => {
    return () => {
      if (zoomTimerRef.current) window.clearTimeout(zoomTimerRef.current);
    };
  }, []);

  const goNext = useCallback(() => {
    if (zoomingIn || openResidenceId) return;
    setActiveIndex((prev) => (prev + 1) % residences.length);
  }, [residences.length, zoomingIn, openResidenceId]);

  const goPrev = useCallback(() => {
    if (zoomingIn || openResidenceId) return;
    setActiveIndex((prev) => (prev - 1 + residences.length) % residences.length);
  }, [residences.length, zoomingIn, openResidenceId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openResidenceId || zoomingIn) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, openResidenceId, zoomingIn]);

  // "GTA-style" Cinematic Zoom Dive into the active card center
  const handleEnterResidence = (residence: ResidenceModel) => {
    if (zoomingIn) return;
    if (reducedMotion) {
      setOpenResidenceId(residence.id);
      return;
    }
    setZoomingIn(true);
    zoomTimerRef.current = window.setTimeout(() => {
      setOpenResidenceId(residence.id);
      setZoomingIn(false);
    }, 580);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -85 || info.velocity.x < -420) {
      goNext();
    } else if (info.offset.x > 85 || info.velocity.x > 420) {
      goPrev();
    }
  };

  const deckOrder = useMemo(() => {
    const items: Array<{ residence: ResidenceModel; depth: number }> = [];
    for (let offset = residences.length - 1; offset >= 0; offset--) {
      const idx = (activeIndex + offset) % residences.length;
      items.push({ residence: residences[idx], depth: offset });
    }
    return items;
  }, [residences, activeIndex]);

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-clip bg-[#DBD6CC] px-4 pb-10 pt-24 text-[#4A3C35] sm:px-8 sm:pt-28 lg:px-14">
      {/* Subtle Ambient Motion Backdrop */}
      {!reducedMotion && ASSETS.videos.interiores && !openResidenceId && (
        <video
          src={ASSETS.videos.interiores}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07] mix-blend-multiply"
        />
      )}

      <PalmShadow side="left" />

      {/* Top Editorial Header & Typology Selector */}
      <motion.div
        animate={{
          opacity: zoomingIn ? 0 : 1,
          y: zoomingIn ? -16 : 0,
        }}
        transition={{ duration: 0.35, ease: EASES.editorialBezier }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between gap-5 md:flex-row md:items-end"
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A8074] sm:text-[11px]">
            {t.interiores.eyebrow}
          </p>
          <h1 className="mt-1.5 font-[var(--font-editorial)] text-[clamp(2.1rem,4.4vw,3.8rem)] font-light leading-[1.02] text-[#4A3C35]">
            {t.interiores.title}
          </h1>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#4A3C35]/78 sm:text-sm">
            {t.interiores.subtitle}
          </p>
        </div>

        {/* Direct Typology Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {residences.map((item, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                  selected
                    ? 'border-[#4A3C35] bg-[#4A3C35] text-[#DBD6CC]'
                    : 'border-[#8A8074]/40 bg-[#9EA3A6]/20 text-[#4A3C35]/82 hover:border-[#8294A4] hover:bg-[#8294A4]/24 hover:text-[#4A3C35]'
                }`}
              >
                {item.name.replace(/^(Vivienda |Residence )/, '')}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Center Stage: 1-by-1 Large Physical Swipeable Card Deck */}
      <div className="relative z-20 mx-auto my-6 flex w-full max-w-6xl flex-1 items-center justify-center sm:my-8">
        <div className="relative h-[520px] w-full max-w-[1040px] sm:h-[570px] lg:h-[620px]">
          <AnimatePresence initial={false}>
            {deckOrder.map(({ residence, depth }) => {
              const isFront = depth === 0;
              const stackScale = depth === 0 ? 1 : depth === 1 ? 0.94 : 0.88;
              const stackY = depth === 0 ? 0 : depth === 1 ? 22 : 42;
              const stackRotate = depth === 0 ? 0 : depth === 1 ? 1.5 : -1.4;
              const stackOpacity = depth === 0 ? 1 : depth === 1 ? 0.72 : 0.4;

              const isTargetZooming = isFront && zoomingIn;

              return (
                <motion.article
                  key={residence.id}
                  style={{
                    zIndex: 30 - depth * 10,
                    x: isFront ? dragX : 0,
                    rotate: isFront ? dragRotate : stackRotate,
                  }}
                  drag={isFront && !zoomingIn ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  initial={false}
                  animate={
                    isTargetZooming
                      ? {
                          scale: 1.08,
                          y: 0,
                          opacity: 1,
                        }
                      : zoomingIn
                        ? {
                            scale: stackScale * 0.92,
                            y: stackY + 18,
                            opacity: 0,
                          }
                        : {
                            scale: stackScale,
                            y: stackY,
                            opacity: stackOpacity,
                          }
                  }
                  transition={
                    isTargetZooming
                      ? { duration: 0.56, ease: EASES.gtaDiveBezier }
                      : { type: 'spring', stiffness: 320, damping: 32 }
                  }
                  className={`absolute inset-0 overflow-hidden border border-[#8A8074]/35 bg-[#4A3C35] shadow-[0_32px_80px_rgba(74,60,53,0.28)] ${
                    isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  {/* Full-Bleed Architectural Facade with GTA Dive Transform */}
                  <motion.div
                    animate={
                      isTargetZooming
                        ? {
                            scale: 2.35,
                            filter: 'blur(9px) brightness(1.14)',
                            opacity: 0.15,
                          }
                        : {
                            scale: 1,
                            filter: 'blur(0px) brightness(1)',
                            opacity: 1,
                          }
                    }
                    transition={{ duration: 0.58, ease: EASES.gtaDiveBezier }}
                    className="absolute inset-0 origin-center will-change-transform"
                  >
                    <SmartImage
                      src={residence.cover}
                      alt={residence.name}
                      priority={isFront}
                      darkFallback
                      draggable={false}
                      className="h-full w-full object-cover object-center select-none"
                    />
                  </motion.div>

                  {/* SW Dark Cove Editorial Scrim */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: isTargetZooming ? 0 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(74,60,53,0.36) 0%, rgba(74,60,53,0.10) 38%, rgba(74,60,53,0.72) 74%, rgba(74,60,53,0.94) 100%)',
                    }}
                  />

                  {/* Card Foreground Content */}
                  <motion.div
                    animate={{
                      opacity: isTargetZooming ? 0 : 1,
                      scale: isTargetZooming ? 1.12 : 1,
                    }}
                    transition={{ duration: 0.28, ease: EASES.editorialBezier }}
                    className="relative z-10 flex h-full flex-col justify-between p-6 text-[#DBD6CC] sm:p-10"
                  >
                    {/* Card Top Metadata */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#DBD6CC]/28 bg-[#4A3C35]/62 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8294A4]" />
                        {residence.levels}
                      </span>

                      <span className="font-[var(--font-editorial)] text-2xl font-light tracking-wider text-[#DBD6CC]/88 tabular-nums sm:text-3xl">
                        {residence.code}
                      </span>
                    </div>

                    {/* Card Bottom Identity & Primary GTA Portal Trigger */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                      <div className="lg:col-span-8">
                        <h2 className="font-[var(--font-editorial)] text-[clamp(2.2rem,5vw,4.3rem)] font-light leading-[0.98] text-[#DBD6CC]">
                          {residence.name}
                        </h2>
                        <p className="mt-2.5 max-w-xl text-sm font-light leading-relaxed text-[#DBD6CC]/90 sm:text-base">
                          {residence.tagline}
                        </p>

                        {/* Spec Chips */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {residence.specs.map((spec) => (
                            <span
                              key={spec}
                              className="border border-[#DBD6CC]/25 bg-[#4A3C35]/60 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#DBD6CC]/92 backdrop-blur-sm sm:text-[11px]"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-start lg:col-span-4 lg:justify-end">
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => handleEnterResidence(residence)}
                          className="group relative inline-flex items-center gap-3 rounded-full border border-[#DBD6CC]/45 bg-[#DBD6CC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3C35] shadow-[0_14px_34px_rgba(74,60,53,0.38)] transition-all duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35] sm:px-7"
                        >
                          <Expand
                            className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                            strokeWidth={1.5}
                          />
                          <span>{t.interiores.enterCta}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>

                  {/* Optical Portal Flash Overlay during GTA Zoom Dive */}
                  {isTargetZooming && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.35, 0.94] }}
                      transition={{ duration: 0.56, ease: EASES.gtaDiveBezier }}
                      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(219,214,204,0.28)_0%,rgba(74,60,53,0.96)_72%)]"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#DBD6CC]">
                        {t.interiores.enteringLabel}
                      </span>
                    </motion.div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Deck Navigation Controls */}
      <motion.div
        animate={{ opacity: zoomingIn ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 pt-6"
      >
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#4A3C35]/72">
          <MoveHorizontal className="h-4 w-4 text-[#8294A4]" strokeWidth={1.5} />
          <span>{t.interiores.dragHint}</span>
        </div>

        {/* Prev / Progress / Next */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-2 rounded-full border border-[#8A8074]/40 bg-[#9EA3A6]/18 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A3C35] transition-all hover:border-[#4A3C35] hover:bg-[#4A3C35] hover:text-[#DBD6CC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t.interiores.prev}</span>
          </button>

          <span className="min-w-[4rem] text-center text-xs font-semibold tracking-[0.18em] text-[#4A3C35] tabular-nums">
            {activeResidence.code}
          </span>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-2 rounded-full border border-[#8A8074]/40 bg-[#9EA3A6]/18 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A3C35] transition-all hover:border-[#4A3C35] hover:bg-[#4A3C35] hover:text-[#DBD6CC]"
          >
            <span>{t.interiores.next}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>

      {/* Fullscreen Immersive Interior Gallery & Blurred Floorplan Modal */}
      <InteriorImmersiveModal
        residence={openResidence}
        onClose={() => setOpenResidenceId(null)}
      />
    </section>
  );
}
