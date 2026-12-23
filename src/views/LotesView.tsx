import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Map as MapIcon,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ASSETS } from '../lib/assets';
import { EASES } from '../lib/motion';
import { useLanguage } from '../context/LanguageContext';
import {
  BLOCK_IDS,
  BLOCK_SUMMARY_MAP,
  LOTS_DATA,
  TOTAL_LOTS,
  TOTAL_PLAN_AREA,
  type BlockId,
} from '../data/lots';
import type { AppView } from '../i18n/translations';
import { MaskLines, PalmShadow } from '../components/ui/MaskReveal';
import { SmartImage } from '../components/ui/SmartImage';

interface LotesViewProps {
  onNavigate: (view: AppView) => void;
}

export function LotesView({ onNavigate }: LotesViewProps) {
  const { lang, t } = useLanguage();
  const [selectedBlock, setSelectedBlock] = useState<'all' | BlockId>('all');
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    return () => {
      dragStateRef.current.active = false;
    };
  }, []);

  const locale = lang === 'es' ? 'es-CO' : 'en-US';
  const formatArea = (value: number, decimals = 0) =>
    value.toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  const normalizedQuery = query.trim().replace(/\D+/g, '');

  const filteredLots = useMemo(() => {
    return LOTS_DATA.filter((lot) => {
      if (selectedBlock !== 'all' && lot.block !== selectedBlock) return false;
      if (normalizedQuery && !String(lot.number).includes(normalizedQuery)) {
        return false;
      }
      return true;
    });
  }, [selectedBlock, normalizedQuery]);

  const hasMatchesInOtherBlock = useMemo(() => {
    if (!normalizedQuery || selectedBlock === 'all' || filteredLots.length > 0) {
      return false;
    }
    return LOTS_DATA.some((lot) => String(lot.number).includes(normalizedQuery));
  }, [normalizedQuery, selectedBlock, filteredLots.length]);

  const activeSummary = useMemo(() => {
    if (selectedBlock === 'all') {
      return {
        title: t.lotes.summary.allTitle,
        lotCount: TOTAL_LOTS,
        planArea: TOTAL_PLAN_AREA,
        minArea: Math.min(...LOTS_DATA.map((l) => l.area)),
        maxArea: Math.max(...LOTS_DATA.map((l) => l.area)),
      };
    }
    const blockSummary = BLOCK_SUMMARY_MAP[selectedBlock];
    const blockLots = LOTS_DATA.filter((l) => l.block === selectedBlock);
    return {
      title: `${t.lotes.controls.blockLabel} ${selectedBlock}`,
      lotCount: blockSummary.lotCount,
      planArea: blockSummary.planArea,
      minArea: Math.min(...blockLots.map((l) => l.area)),
      maxArea: Math.max(...blockLots.map((l) => l.area)),
    };
  }, [selectedBlock, t.lotes.controls.blockLabel, t.lotes.summary.allTitle]);

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(3.5, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const maxOffset = (zoom - 1) * 420;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStateRef.current.origX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragStateRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const lotsMapSrc = ASSETS.masterplanLayers.lots ?? ASSETS.masterplan;

  return (
    <section className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#DBD6CC] pt-24 text-[#4A3C35] sm:pt-32">
      <PalmShadow side="right" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 lg:px-14">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#8A8074]/30 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8A8074]">
              {t.lotes.eyebrow}
            </p>
            <MaskLines
              as="h1"
              immediate
              ready
              lines={t.lotes.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.8vw,4.3rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#4A3C35]"
              lineClassName="last:italic last:text-[#8A8074]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.78] text-[#4A3C35]/84 sm:text-[15px]">
              {t.lotes.lead}
            </p>
          </div>
        </div>

        {/* Wide Zoomable Numbered Lots Map (1–147) */}
        <div className="mt-10">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A8074]">
                <MapIcon className="h-3.5 w-3.5 text-[#8294A4]" strokeWidth={1.5} />
                <span>{t.lotes.map.eyebrow}</span>
              </p>
              <h2 className="mt-1 font-[var(--font-editorial)] text-2xl font-normal text-[#4A3C35] sm:text-3xl">
                {t.lotes.map.title}
              </h2>
            </div>

            {/* Simple Zoom Controls (+ / - / Reset) */}
            <div className="doral-glass-soft flex items-center gap-1 rounded-full border border-[#8A8074]/40 bg-[#4A3C35] px-2 py-1 text-[#DBD6CC]">
              <button
                type="button"
                onClick={() => adjustZoom(-0.5)}
                disabled={zoom <= 1}
                aria-label={t.lotes.map.zoomOut}
                className="rounded-full bg-[#8294A4]/25 p-1.5 text-[#DBD6CC] transition-colors hover:bg-[#8294A4] hover:text-[#4A3C35] disabled:opacity-35"
              >
                <ZoomOut className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="min-w-[3.25rem] text-center text-[11px] font-semibold tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => adjustZoom(0.5)}
                disabled={zoom >= 3.5}
                aria-label={t.lotes.map.zoomIn}
                className="rounded-full bg-[#8294A4]/25 p-1.5 text-[#DBD6CC] transition-colors hover:bg-[#8294A4] hover:text-[#4A3C35] disabled:opacity-35"
              >
                <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                disabled={zoom <= 1 && pan.x === 0 && pan.y === 0}
                aria-label={t.lotes.map.zoomReset}
                className="ml-1 rounded-full border-l border-[#9EA3A6]/35 pl-2 pr-1.5 text-[#DBD6CC]/80 transition-colors hover:text-[#8294A4] disabled:opacity-35"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div
            onDoubleClick={() => {
              if (zoom > 1) resetZoom();
              else setZoom(2);
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative aspect-[16/10] w-full overflow-hidden border border-[#8A8074]/40 bg-[#4A3C35]/10 shadow-[0_24px_60px_rgba(74,60,53,0.14)] select-none sm:aspect-[16/9] ${
              zoom > 1 ? 'touch-none cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
            }`}
          >
            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: isDragging
                  ? 'none'
                  : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="h-full w-full will-change-transform"
            >
              <SmartImage
                src={lotsMapSrc}
                alt={t.lotes.map.title}
                priority
                draggable={false}
                className="h-full w-full object-contain sm:object-cover"
              />
            </div>
          </div>

          <p className="mt-2.5 text-[11px] text-[#4A3C35]/72">{t.lotes.map.panHint}</p>
        </div>

        {/* Search + Block Filter Bar (Todas, A–M) */}
        <div className="mt-12 flex flex-col gap-4 border-y border-[#8A8074]/30 py-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Numeric Lot Search */}
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8074]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              inputMode="numeric"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.lotes.controls.searchPlaceholder}
              aria-label={t.lotes.controls.searchLabel}
              className="w-full rounded-full border border-[#8A8074]/45 bg-[#DBD6CC] py-2.5 pl-10 pr-9 text-xs font-medium tracking-wide text-[#4A3C35] placeholder:text-[#4A3C35]/50 focus:border-[#4A3C35] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.lotes.controls.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#4A3C35]/60 transition-colors hover:bg-[#4A3C35]/10 hover:text-[#4A3C35]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Block Pills */}
          <div
            role="tablist"
            aria-label={t.lotes.controls.blockLabel}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBlock === 'all'}
              onClick={() => setSelectedBlock('all')}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-[background-color,border-color,color] duration-200 ${
                selectedBlock === 'all'
                  ? 'border-[#4A3C35] bg-[#4A3C35] text-[#DBD6CC]'
                  : 'border-[#8A8074]/40 bg-[#DBD6CC] text-[#4A3C35]/85 hover:border-[#8294A4] hover:bg-[#8294A4]/24'
              }`}
            >
              {t.lotes.controls.allBlocks}
            </button>

            {BLOCK_IDS.map((blockId) => {
              const active = selectedBlock === blockId;
              return (
                <button
                  key={blockId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedBlock(blockId)}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-[background-color,border-color,color] duration-200 ${
                    active
                      ? 'border-[#8294A4] bg-[#8294A4] text-[#4A3C35]'
                      : 'border-[#8A8074]/40 bg-[#DBD6CC] text-[#4A3C35]/85 hover:border-[#8294A4] hover:bg-[#8294A4]/24'
                  }`}
                >
                  {t.lotes.controls.blockPrefix} {blockId}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Block Summary Band */}
        <div className="mt-8 border border-[#8A8074]/35 bg-[#4A3C35] p-6 text-[#DBD6CC] sm:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8294A4]">
                {t.lotes.summary.showingCount} {filteredLots.length} / {TOTAL_LOTS}{' '}
                {t.lotes.summary.lotsLabel.toLowerCase()}
              </p>
              <h3 className="mt-1.5 font-[var(--font-editorial)] text-3xl font-light text-[#DBD6CC] sm:text-4xl">
                {activeSummary.title}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:col-span-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9EA3A6]">
                  {t.lotes.summary.lotsLabel}
                </p>
                <p className="mt-1 font-[var(--font-editorial)] text-3xl font-light text-[#DBD6CC] tabular-nums">
                  {activeSummary.lotCount}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9EA3A6]">
                  {t.lotes.summary.totalAreaLabel}
                </p>
                <p className="mt-1 font-[var(--font-editorial)] text-2xl font-light text-[#DBD6CC] tabular-nums sm:text-3xl">
                  {formatArea(activeSummary.planArea, 2)} m²
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9EA3A6]">
                  {t.lotes.summary.rangeLabel}
                </p>
                <p className="mt-1 font-[var(--font-editorial)] text-2xl font-light text-[#DBD6CC] tabular-nums sm:text-3xl">
                  {formatArea(activeSummary.minArea)}–{formatArea(activeSummary.maxArea)} m²
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-[#9EA3A6]/22 pt-3 text-[11px] text-[#DBD6CC]/75">
            {t.lotes.summary.planNote}
          </p>
        </div>

        {/* Clean Editorial Schedule of Lots */}
        <div className="mt-8">
          {filteredLots.length > 0 ? (
            <motion.div
              key={`${selectedBlock}-${normalizedQuery}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: EASES.editorialBezier }}
              className="overflow-hidden border border-[#8A8074]/35 bg-[#DBD6CC]"
            >
              {/* Desktop/Tablet Multi-Column Header */}
              <div className="grid grid-cols-3 border-b border-[#8A8074]/30 bg-[#9EA3A6]/22 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A3C35] sm:px-6 md:hidden">
                <span>{t.lotes.table.lotCol}</span>
                <span className="text-center">{t.lotes.table.blockCol}</span>
                <span className="text-right">{t.lotes.table.areaCol}</span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-[#8A8074]/20 md:grid-cols-2 md:divide-y-0 lg:grid-cols-3 xl:grid-cols-4">
                {filteredLots.map((lot) => (
                  <article
                    key={lot.number}
                    className="grid grid-cols-3 items-center px-4 py-3.5 transition-colors hover:bg-[#8294A4]/16 sm:px-6 md:border-b md:border-r md:border-[#8A8074]/20"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8294A4]" />
                      <span className="font-[var(--font-editorial)] text-xl font-medium text-[#4A3C35] tabular-nums">
                        {String(lot.number).padStart(3, '0')}
                      </span>
                    </div>

                    <div className="text-center">
                      <span className="inline-block rounded-full border border-[#8A8074]/35 bg-[#9EA3A6]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A3C35]">
                        {t.lotes.controls.blockPrefix} {lot.block}
                      </span>
                    </div>

                    <div className="text-right text-sm font-medium text-[#4A3C35] tabular-nums">
                      {formatArea(lot.area)} m²
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="border border-[#8A8074]/35 bg-[#9EA3A6]/18 px-6 py-12 text-center">
              <h4 className="font-[var(--font-editorial)] text-2xl text-[#4A3C35]">
                {t.lotes.table.emptyTitle}
              </h4>
              <p className="mt-2 text-xs text-[#4A3C35]/78 sm:text-sm">
                {t.lotes.table.emptyBody}
              </p>
              {hasMatchesInOtherBlock && (
                <button
                  type="button"
                  onClick={() => setSelectedBlock('all')}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#4A3C35] bg-[#4A3C35] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DBD6CC] transition-colors hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
                >
                  {t.lotes.table.showAllBlocksCta}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Portal to Contacto & Interiores */}
      <div className="relative overflow-clip bg-[#4A3C35] px-5 py-16 text-[#DBD6CC] sm:px-10 sm:py-20 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_50%,rgba(130,148,164,0.22)_0%,rgba(74,60,53,0)_75%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8294A4]">
              {t.lotes.cta.eyebrow}
            </p>
            <h3 className="mt-2 max-w-xl font-[var(--font-editorial)] text-[clamp(1.85rem,3.6vw,3rem)] font-light leading-[1.08]">
              {t.lotes.cta.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#DBD6CC]/35 bg-[#DBD6CC] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#4A3C35] transition-colors duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
            >
              <span>{t.lotes.cta.contactButton}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('interiores')}
              className="inline-flex items-center gap-2 rounded-full border border-[#9EA3A6]/45 bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#DBD6CC] transition-colors duration-300 hover:border-[#8294A4] hover:bg-[#8294A4]/20"
            >
              <span>{t.lotes.cta.interiorsButton}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
