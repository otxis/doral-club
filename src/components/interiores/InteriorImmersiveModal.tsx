import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Image as ImageIcon,
  Layers,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ResidenceModel } from '../../data/residences';
import { useLanguage } from '../../context/LanguageContext';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { EASES, usePrefersReducedMotion } from '../../lib/motion';
import { SmartImage } from '../ui/SmartImage';

interface InteriorImmersiveModalProps {
  residence: ResidenceModel | null;
  onClose: () => void;
}

type ModalTab = 'gallery' | 'floorplan';

export function InteriorImmersiveModal({ residence, onClose }: InteriorImmersiveModalProps) {
  const { t } = useLanguage();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

  const [activeTab, setActiveTab] = useState<ModalTab>('gallery');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [planIdx, setPlanIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragStateRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    if (!residence) return;
    setActiveTab('gallery');
    setPhotoIdx(0);
    setPlanIdx(0);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [residence?.id]);

  useEffect(() => {
    if (!residence) return;
    lockScroll();
    return () => unlockScroll();
  }, [residence, lockScroll, unlockScroll]);

  const photos = residence?.photos ?? [];
  const plans = residence?.plans ?? [];

  const goNextPhoto = useCallback(() => {
    if (!photos.length) return;
    setPhotoIdx((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goPrevPhoto = useCallback(() => {
    if (!photos.length) return;
    setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    if (!residence) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (activeTab === 'gallery' && event.key === 'ArrowRight') {
        goNextPhoto();
      } else if (activeTab === 'gallery' && event.key === 'ArrowLeft') {
        goPrevPhoto();
      } else if (activeTab === 'floorplan' && (event.key === '+' || event.key === '=')) {
        setZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))));
      } else if (activeTab === 'floorplan' && event.key === '-') {
        setZoom((z) => {
          const next = Math.max(1, Number((z - 0.35).toFixed(2)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [residence, activeTab, goNextPhoto, goPrevPhoto, onClose]);

  const handleGalleryDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -65 || info.velocity.x < -400) {
      goNextPhoto();
    } else if (info.offset.x > 65 || info.velocity.x > 400) {
      goPrevPhoto();
    }
  };

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(3, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePlanPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const handlePlanPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const maxOffset = (zoom - 1) * 340;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStateRef.current.origX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragStateRef.current.origY + dy)),
    });
  };

  const handlePlanPointerUp = () => {
    dragStateRef.current.active = false;
  };

  const currentPhoto = photos[photoIdx];
  const currentPlan = plans[planIdx];

  return (
    <AnimatePresence>
      {residence && (
        <motion.div
          key="immersive-modal"
          role="dialog"
          aria-modal="true"
          aria-label={residence.name}
          data-lenis-prevent
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.92, filter: 'blur(10px)' }
          }
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.08, filter: 'blur(8px)' }
          }
          transition={{ duration: reducedMotion ? 0.22 : 0.48, ease: EASES.editorialBezier }}
          className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#082B31] text-[#F7F3EC]"
        >
          {/* Top Cinema Bar */}
          <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F3EC]/12 bg-[#0B3C44]/90 px-4 py-3 backdrop-blur-xl sm:px-8 sm:py-4">
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F3EC]/20 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F7F3EC] transition-colors hover:border-[#9E5A28] hover:bg-[#9E5A28]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span className="hidden sm:inline">{t.interiores.backToDeck}</span>
              </button>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                  {residence.code} · {residence.levels}
                </p>
                <h2 className="font-[var(--font-editorial)] text-xl font-normal leading-tight text-[#F7F3EC] sm:text-2xl">
                  {residence.name}
                </h2>
              </div>
            </div>

            {/* Mode Switcher: Gallery / Floorplan */}
            <div className="flex items-center gap-2">
              <div
                role="tablist"
                className="flex items-center rounded-full border border-[#F7F3EC]/16 bg-[#082B31]/80 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'gallery'}
                  onClick={() => setActiveTab('gallery')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors sm:px-4 ${
                    activeTab === 'gallery'
                      ? 'bg-[#F7F3EC] text-[#0B3C44]'
                      : 'text-[#F7F3EC]/75 hover:text-[#F7F3EC]'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{t.interiores.tabs.gallery}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'floorplan'}
                  onClick={() => {
                    setActiveTab('floorplan');
                    resetZoom();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors sm:px-4 ${
                    activeTab === 'floorplan'
                      ? 'bg-[#F7F3EC] text-[#0B3C44]'
                      : 'text-[#F7F3EC]/75 hover:text-[#F7F3EC]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{t.interiores.tabs.floorplan}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F3EC]/20 text-[#F7F3EC]/80 transition-colors hover:border-[#F7F3EC] hover:text-[#F7F3EC]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </header>

          {/* Main Content Area */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden">
            <AnimatePresence mode="wait">
              {activeTab === 'gallery' ? (
                <motion.div
                  key="tab-gallery"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full min-h-[520px] flex-col justify-between p-4 sm:p-6 lg:px-10 lg:py-6"
                >
                  {/* Large Horizontal Lightbox Stage */}
                  <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center">
                    <motion.div
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={handleGalleryDragEnd}
                      className="relative h-full max-h-[64dvh] w-full cursor-grab overflow-hidden border border-[#F7F3EC]/12 bg-[#061F24] active:cursor-grabbing"
                    >
                      <AnimatePresence mode="wait">
                        {currentPhoto && (
                          <motion.div
                            key={currentPhoto.id}
                            initial={{ opacity: 0, scale: 1.03 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.42, ease: EASES.editorialBezier }}
                            className="relative h-full w-full"
                          >
                            <SmartImage
                              src={currentPhoto.src}
                              alt={currentPhoto.title}
                              priority
                              darkFallback
                              className="h-full w-full object-contain sm:object-cover"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#061F24]/92 via-[#061F24]/45 to-transparent"
                            />
                            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-end sm:p-7">
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                                  {String(photoIdx + 1).padStart(2, '0')} /{' '}
                                  {String(photos.length).padStart(2, '0')}
                                </p>
                                <h3 className="mt-1 font-[var(--font-editorial)] text-2xl font-normal text-[#F7F3EC] sm:text-3xl">
                                  {currentPhoto.title}
                                </h3>
                                <p className="mt-1 max-w-xl text-xs text-[#F7F3EC]/78 sm:text-sm">
                                  {currentPhoto.caption}
                                </p>
                              </div>
                              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#F7F3EC]/55 sm:inline">
                                {t.interiores.swipeTip}
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Prev / Next Floating Lightbox Arrows */}
                      {photos.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={goPrevPhoto}
                            aria-label={t.interiores.prev}
                            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F7F3EC]/25 bg-[#0B3C44]/72 text-[#F7F3EC] backdrop-blur-md transition-all hover:border-[#9E5A28] hover:bg-[#9E5A28] sm:left-5 sm:h-11 sm:w-11"
                          >
                            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={goNextPhoto}
                            aria-label={t.interiores.next}
                            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F7F3EC]/25 bg-[#0B3C44]/72 text-[#F7F3EC] backdrop-blur-md transition-all hover:border-[#9E5A28] hover:bg-[#9E5A28] sm:right-5 sm:h-11 sm:w-11"
                          >
                            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                          </button>
                        </>
                      )}
                    </motion.div>
                  </div>

                  {/* Horizontal Filmstrip Thumbnail Rail */}
                  <div className="mx-auto mt-4 flex w-full max-w-6xl items-center justify-center gap-2.5 overflow-x-auto pb-1 sm:mt-5">
                    {photos.map((photo, idx) => {
                      const active = idx === photoIdx;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setPhotoIdx(idx)}
                          className={`group relative h-14 w-24 shrink-0 overflow-hidden border transition-all sm:h-16 sm:w-28 ${
                            active
                              ? 'border-[#9E5A28] opacity-100 ring-1 ring-[#9E5A28]'
                              : 'border-[#F7F3EC]/15 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <SmartImage
                            src={photo.src}
                            alt={photo.title}
                            darkFallback
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="tab-floorplan"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="mx-auto grid h-full max-w-7xl grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:px-10"
                >
                  {/* Interactive Zoomable Floorplan Canvas */}
                  <div className="flex flex-col lg:col-span-8">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      {/* Floor / Sheet Switcher Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {plans.map((plan, idx) => {
                          const active = idx === planIdx;
                          return (
                            <button
                              key={plan.id}
                              type="button"
                              onClick={() => {
                                setPlanIdx(idx);
                                resetZoom();
                              }}
                              className={`rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                                active
                                  ? 'border-[#9E5A28] bg-[#9E5A28] text-[#F7F3EC]'
                                  : 'border-[#F7F3EC]/20 bg-[#0B3C44]/60 text-[#F7F3EC]/75 hover:text-[#F7F3EC]'
                              }`}
                            >
                              {plan.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Zoom Toolbar */}
                      {currentPlan && (
                        <div className="flex items-center gap-1 rounded-full border border-[#F7F3EC]/18 bg-[#0B3C44]/85 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => adjustZoom(-0.4)}
                            disabled={zoom <= 1}
                            aria-label={t.interiores.zoomOut}
                            className="rounded-full p-1.5 text-[#F7F3EC] transition-opacity hover:bg-[#F7F3EC]/10 disabled:opacity-35"
                          >
                            <ZoomOut className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                          <span className="min-w-[3.2rem] text-center text-[11px] font-semibold tabular-nums">
                            {Math.round(zoom * 100)}%
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustZoom(0.4)}
                            disabled={zoom >= 3}
                            aria-label={t.interiores.zoomIn}
                            className="rounded-full p-1.5 text-[#F7F3EC] transition-opacity hover:bg-[#F7F3EC]/10 disabled:opacity-35"
                          >
                            <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={resetZoom}
                            aria-label={t.interiores.zoomReset}
                            className="ml-1 rounded-full border-l border-[#F7F3EC]/15 pl-2 pr-1.5 text-[#F7F3EC]/80 hover:text-[#F7F3EC]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Zoom & Pan Container */}
                    <div
                      onWheel={(e) => {
                        if (!currentPlan) return;
                        e.preventDefault();
                        adjustZoom(e.deltaY < 0 ? 0.25 : -0.25);
                      }}
                      onDoubleClick={() => {
                        if (!currentPlan) return;
                        if (zoom > 1) resetZoom();
                        else setZoom(2);
                      }}
                      onPointerDown={handlePlanPointerDown}
                      onPointerMove={handlePlanPointerMove}
                      onPointerUp={handlePlanPointerUp}
                      onPointerCancel={handlePlanPointerUp}
                      className={`relative flex min-h-[340px] flex-1 items-center justify-center overflow-hidden border border-[#F7F3EC]/14 bg-[#FAF6EE] p-4 sm:min-h-[480px] ${
                        zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                      }`}
                    >
                      {currentPlan?.src ? (
                        <div
                          style={{
                            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                            transition: dragStateRef.current.active
                              ? 'none'
                              : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                          className="flex h-full w-full items-center justify-center will-change-transform select-none"
                        >
                          <SmartImage
                            src={currentPlan.src}
                            alt={`${residence.name} — ${currentPlan.label}`}
                            draggable={false}
                            className="max-h-[60dvh] w-auto max-w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="flex max-w-sm flex-col items-center p-8 text-center text-[#1A1A18]">
                          <Compass className="h-8 w-8 text-[#9E5A28]" strokeWidth={1.5} />
                          <h4 className="mt-4 font-[var(--font-editorial)] text-2xl text-[#0B3C44]">
                            {t.interiores.planUnavailableTitle}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[#1A1A18]/70">
                            {t.interiores.planUnavailableBody}
                          </p>
                        </div>
                      )}
                    </div>

                    {currentPlan && (
                      <p className="mt-2.5 text-[11px] text-[#F7F3EC]/62">
                        {t.interiores.zoomHint}
                      </p>
                    )}
                  </div>

                  {/* Architectural Program Sidebar */}
                  <aside className="flex flex-col justify-between border border-[#F7F3EC]/14 bg-[#0B3C44]/75 p-6 lg:col-span-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                        {residence.levels}
                      </p>
                      <h3 className="mt-1.5 font-[var(--font-editorial)] text-3xl font-normal text-[#F7F3EC]">
                        {t.interiores.programTitle}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-[#F7F3EC]/74 sm:text-sm">
                        {residence.summary}
                      </p>

                      <ul className="mt-6 divide-y divide-[#F7F3EC]/12 border-t border-[#F7F3EC]/12">
                        {residence.program.map((line, i) => (
                          <li key={i} className="flex items-start gap-3 py-3 text-xs leading-relaxed text-[#F7F3EC]/88 sm:text-[13px]">
                            <span className="mt-0.5 text-[10px] font-bold text-[#9E5A28] tabular-nums">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('gallery')}
                      className="mt-6 w-full rounded-full border border-[#F7F3EC]/25 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7F3EC] transition-colors hover:border-[#9E5A28] hover:bg-[#9E5A28]"
                    >
                      {t.interiores.tabs.gallery}
                    </button>
                  </aside>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
