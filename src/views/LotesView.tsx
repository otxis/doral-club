import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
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
  type LotRecord,
} from '../data/lots';
import {
  LOT_COORDINATES,
  LOT_MAP_HEIGHT,
  LOT_MAP_WIDTH,
} from '../data/lotCoordinates';
import type { AppView } from '../i18n/translations';
import { MaskLines, PalmShadow } from '../components/ui/MaskReveal';
import { SmartImage } from '../components/ui/SmartImage';

interface LotesViewProps {
  onNavigate: (view: AppView) => void;
}

const INITIAL_VISIBLE_LOTS = 10;
const VISIBLE_LOTS_STEP = 20;

export function LotesView({ onNavigate }: LotesViewProps) {
  const { lang, t } = useLanguage();
  const [selectedBlock, setSelectedBlock] = useState<'all' | BlockId>('all');
  const [hoveredBlock, setHoveredBlock] = useState<BlockId | null>(null);
  const [hoveredLot, setHoveredLot] = useState<LotRecord | null>(null);
  const [pinnedLot, setPinnedLot] = useState<LotRecord | null>(null);
  const [activeLot, setActiveLot] = useState<LotRecord | null>(null);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_LOTS);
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

  const isFiltered = selectedBlock !== 'all' || normalizedQuery.length > 0;
  const displayedLots = useMemo(
    () => (isFiltered ? filteredLots : filteredLots.slice(0, visibleCount)),
    [filteredLots, isFiltered, visibleCount]
  );
  const remainingCount = Math.max(0, filteredLots.length - displayedLots.length);

  const matchingLotNumbers = useMemo(
    () => new Set(filteredLots.map((lot) => lot.number)),
    [filteredLots]
  );

  // Floating selection card data (Lote, Manzana, Área en m² — no prices or quote buttons)
  const floatingCardData = useMemo(() => {
    const focusLot = hoveredLot ?? pinnedLot ?? activeLot;
    if (focusLot) {
      return {
        lotValue: `${t.lotes.floatingCard.lotLabel} ${String(focusLot.number).padStart(3, '0')}`,
        blockValue: `${t.lotes.controls.blockLabel} ${focusLot.block}`,
        areaValue: `${formatArea(focusLot.area)} m²`,
        canClose: Boolean(pinnedLot && focusLot.number === pinnedLot.number && !hoveredLot),
      };
    }

    if (hoveredBlock) {
      const summary = BLOCK_SUMMARY_MAP[hoveredBlock];
      return {
        lotValue: `${summary.lotCount} ${t.lotes.summary.lotsLabel.toLowerCase()}`,
        blockValue: `${t.lotes.controls.blockLabel} ${hoveredBlock}`,
        areaValue: `${formatArea(summary.planArea, 2)} m²`,
        canClose: false,
      };
    }

    if (normalizedQuery && filteredLots.length === 1) {
      const lot = filteredLots[0];
      return {
        lotValue: `${t.lotes.floatingCard.lotLabel} ${String(lot.number).padStart(3, '0')}`,
        blockValue: `${t.lotes.controls.blockLabel} ${lot.block}`,
        areaValue: `${formatArea(lot.area)} m²`,
        canClose: false,
      };
    }

    if (selectedBlock !== 'all') {
      const summary = BLOCK_SUMMARY_MAP[selectedBlock];
      return {
        lotValue: `${summary.lotCount} ${t.lotes.summary.lotsLabel.toLowerCase()}`,
        blockValue: `${t.lotes.controls.blockLabel} ${selectedBlock}`,
        areaValue: `${formatArea(summary.planArea, 2)} m²`,
        canClose: false,
      };
    }

    return null;
  }, [
    hoveredLot,
    pinnedLot,
    activeLot,
    hoveredBlock,
    normalizedQuery,
    filteredLots,
    selectedBlock,
    t.lotes.controls.blockLabel,
    t.lotes.floatingCard.lotLabel,
    t.lotes.summary.lotsLabel,
    locale,
  ]);

  const activeSummary = useMemo(() => {
    if (selectedBlock === 'all') {
      return {
        title: t.lotes.summary.allTitle,
        lotCount: TOTAL_LOTS,
        planArea: TOTAL_PLAN_AREA,
      };
    }
    const blockSummary = BLOCK_SUMMARY_MAP[selectedBlock];
    return {
      title: `${t.lotes.controls.blockLabel} ${selectedBlock}`,
      lotCount: blockSummary.lotCount,
      planArea: blockSummary.planArea,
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
    const maxOffset = (zoom - 1) * 520;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragStateRef.current.origX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragStateRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleSelectBlock = (block: 'all' | BlockId) => {
    setSelectedBlock(block);
    setActiveLot(null);
    setPinnedLot(null);
    if (block === 'all') {
      setVisibleCount(INITIAL_VISIBLE_LOTS);
    }
  };

  const lotsMapSrc = ASSETS.masterplanLayers.lots ?? ASSETS.masterplan;

  return (
    <section className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#DBD6CC] pt-20 text-[#4A3C35] sm:pt-24">
      <PalmShadow side="right" />

      {/* 1. Compact Editorial Header */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-5 sm:px-6 md:px-8">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8A8074] sm:text-[11px]">
              {t.lotes.eyebrow}
            </p>
            <MaskLines
              as="h1"
              immediate
              ready
              lines={[`${t.lotes.titleLines[0]} ${t.lotes.titleLines[1]}`]}
              className="mt-1 font-[var(--font-editorial)] text-[clamp(1.85rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#4A3C35]"
            />
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#4A3C35]/80 sm:text-sm md:text-right">
            {t.lotes.map.panHint}
          </p>
        </div>
      </div>

      {/* 2. Full-Width Protagonist Numbered Map (1–147) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3 sm:px-6 md:px-8">
        <div className="relative h-[50dvh] min-h-[300px] w-full overflow-hidden border border-[#8A8074]/35 bg-[#DBD6CC] shadow-[0_22px_58px_rgba(74,60,53,0.12)] sm:h-[60dvh] lg:h-[66dvh] lg:min-h-[520px]">
          {/* Interactive Zoom/Pan Stage with Pixel-Locked 147-Lot Hotspots */}
          <div
            onDoubleClick={() => {
              if (zoom > 1) resetZoom();
              else setZoom(2);
            }}
            onClick={() => {
              if (pinnedLot) setPinnedLot(null);
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`flex h-full w-full items-center justify-center select-none ${
              zoom > 1 ? 'touch-none cursor-grab active:cursor-grabbing' : 'cursor-default'
            }`}
          >
            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                transition: isDragging
                  ? 'none'
                  : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="flex h-full w-full items-center justify-center will-change-transform"
            >
              {/* Shared aspect-ratio box guarantees zero hotspot drift across any width or zoom */}
              <div
                style={{ aspectRatio: `${LOT_MAP_WIDTH} / ${LOT_MAP_HEIGHT}` }}
                className="relative max-h-full w-full"
              >
                <SmartImage
                  src={lotsMapSrc}
                  alt={t.lotes.map.title}
                  priority
                  draggable={false}
                  className="h-full w-full object-fill"
                />

                {/* 147 Interactive Lot Hotspots */}
                <div className="pointer-events-none absolute inset-0">
                  {LOTS_DATA.map((lot) => {
                    const coord = LOT_COORDINATES[lot.number];
                    if (!coord) return null;
                    const isHovered = hoveredLot?.number === lot.number;
                    const isPinned = pinnedLot?.number === lot.number;
                    const isRowActive = activeLot?.number === lot.number;
                    const isMatch = matchingLotNumbers.has(lot.number);
                    const isEmphasized = isHovered || isPinned || isRowActive;
                    const isDimmed = isFiltered && !isMatch && !isEmphasized;

                    return (
                      <button
                        key={lot.number}
                        type="button"
                        onMouseEnter={() => setHoveredLot(lot)}
                        onMouseLeave={() =>
                          setHoveredLot((prev) => (prev?.number === lot.number ? null : prev))
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          setPinnedLot((prev) => (prev?.number === lot.number ? null : lot));
                          setActiveLot(lot);
                        }}
                        aria-label={`${t.lotes.floatingCard.lotLabel} ${String(lot.number).padStart(3, '0')} · ${t.lotes.controls.blockLabel} ${lot.block} · ${formatArea(lot.area)} m²`}
                        style={{
                          left: `${coord.x}%`,
                          top: `${coord.y}%`,
                        }}
                        className={`pointer-events-auto absolute h-[4.4%] w-[1.75%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background-color,box-shadow,transform,opacity] duration-150 focus-visible:outline-none ${
                          isEmphasized
                            ? 'z-20 scale-125 bg-[#8294A4]/32 shadow-[0_0_0_2px_#DBD6CC,0_0_0_4px_#8294A4]'
                            : isFiltered && isMatch
                              ? 'z-10 bg-[#8294A4]/20 shadow-[0_0_0_1.5px_#DBD6CC,0_0_0_2.5px_#8294A4]'
                              : isDimmed
                                ? 'bg-[#4A3C35]/48 opacity-90'
                                : 'bg-transparent hover:bg-[#8294A4]/28 hover:shadow-[0_0_0_1.5px_#DBD6CC]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Floating Zoom Controls (Top-Right) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="doral-glass-soft absolute right-3 top-3 z-20 flex items-center gap-1 rounded-full border border-[#DBD6CC]/28 bg-[#4A3C35]/90 px-2 py-1 text-[#DBD6CC] sm:right-4 sm:top-4"
          >
            <button
              type="button"
              onClick={() => adjustZoom(-0.5)}
              disabled={zoom <= 1}
              aria-label={t.lotes.map.zoomOut}
              className="rounded-full bg-[#8294A4]/25 p-1.5 text-[#DBD6CC] transition-colors hover:bg-[#8294A4] hover:text-[#4A3C35] disabled:opacity-35"
            >
              <ZoomOut className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <span className="min-w-[3.1rem] text-center text-[11px] font-semibold tabular-nums">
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
              className="ml-0.5 rounded-full border-l border-[#9EA3A6]/35 p-1.5 pl-2 text-[#DBD6CC]/82 transition-colors hover:text-[#8294A4] disabled:opacity-35"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Floating Selection Card (Bottom-Left — Lote, Manzana, Área m²) */}
          <AnimatePresence>
            {floatingCardData && (
              <motion.div
                key={`${floatingCardData.blockValue}-${floatingCardData.lotValue}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2, ease: EASES.editorialBezier }}
                onClick={(e) => e.stopPropagation()}
                className="doral-glass absolute bottom-3 left-3 z-20 hidden rounded-sm border border-[#8A8074]/40 bg-[#DBD6CC]/95 px-5 py-3.5 text-[#4A3C35] shadow-[0_14px_34px_rgba(74,60,53,0.18)] sm:bottom-4 sm:left-4 sm:block"
              >
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8074]">
                      {t.lotes.floatingCard.lotLabel}
                    </p>
                    <p className="mt-0.5 font-[var(--font-editorial)] text-xl font-medium leading-tight text-[#4A3C35] tabular-nums">
                      {floatingCardData.lotValue}
                    </p>
                  </div>
                  <div className="h-8 w-[1px] bg-[#8A8074]/30" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8074]">
                      {t.lotes.floatingCard.blockLabel}
                    </p>
                    <p className="mt-0.5 font-[var(--font-editorial)] text-xl font-medium leading-tight text-[#4A3C35]">
                      {floatingCardData.blockValue}
                    </p>
                  </div>
                  <div className="h-8 w-[1px] bg-[#8A8074]/30" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8074]">
                      {t.lotes.floatingCard.areaLabel}
                    </p>
                    <p className="mt-0.5 font-[var(--font-editorial)] text-xl font-medium leading-tight text-[#4A3C35] tabular-nums">
                      {floatingCardData.areaValue}
                    </p>
                  </div>
                  {floatingCardData.canClose && (
                    <button
                      type="button"
                      onClick={() => {
                        setPinnedLot(null);
                        setActiveLot(null);
                      }}
                      aria-label={lang === 'es' ? 'Cerrar ficha' : 'Close card'}
                      className="rounded-full p-1 text-[#4A3C35]/70 transition-colors hover:bg-[#4A3C35]/10 hover:text-[#4A3C35]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Floating Selection Summary Bar */}
        <AnimatePresence>
          {floatingCardData && (
            <motion.div
              key={`mob-${floatingCardData.blockValue}-${floatingCardData.lotValue}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2, ease: EASES.editorialBezier }}
              className="mt-2.5 flex items-center justify-between gap-2 border border-[#8A8074]/40 bg-[#DBD6CC]/95 px-4 py-2.5 text-[#4A3C35] sm:hidden"
            >
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A8074]">
                  {t.lotes.floatingCard.lotLabel}
                </p>
                <p className="font-[var(--font-editorial)] text-lg font-medium tabular-nums">
                  {floatingCardData.lotValue}
                </p>
              </div>
              <div className="text-center">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A8074]">
                  {t.lotes.floatingCard.blockLabel}
                </p>
                <p className="font-[var(--font-editorial)] text-lg font-medium">
                  {floatingCardData.blockValue}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A8074]">
                  {t.lotes.floatingCard.areaLabel}
                </p>
                <p className="font-[var(--font-editorial)] text-lg font-medium tabular-nums">
                  {floatingCardData.areaValue}
                </p>
              </div>
              {floatingCardData.canClose && (
                <button
                  type="button"
                  onClick={() => {
                    setPinnedLot(null);
                    setActiveLot(null);
                  }}
                  aria-label={lang === 'es' ? 'Cerrar ficha' : 'Close card'}
                  className="ml-1 rounded-full p-1 text-[#4A3C35]/70 transition-colors hover:bg-[#4A3C35]/10 hover:text-[#4A3C35]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Single-Row Clean Filter Bar & Compact Summary */}
      <div className="relative z-10 mx-auto mt-7 w-full max-w-[1440px] px-4 pb-16 sm:px-6 md:px-8">
        <div className="flex flex-col gap-3 border-y border-[#8A8074]/30 py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Numeric Lot Search */}
          <div className="relative w-full shrink-0 lg:w-64">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8074]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              inputMode="numeric"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveLot(null);
              }}
              placeholder={t.lotes.controls.searchPlaceholder}
              aria-label={t.lotes.controls.searchLabel}
              className="min-h-[40px] w-full rounded-full border border-[#8A8074]/45 bg-[#DBD6CC] py-2 pl-10 pr-9 text-xs font-medium tracking-wide text-[#4A3C35] placeholder:text-[#4A3C35]/52 focus:border-[#4A3C35] focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveLot(null);
                }}
                aria-label={t.lotes.controls.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#4A3C35]/65 transition-colors hover:bg-[#4A3C35]/10 hover:text-[#4A3C35]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Touch-Friendly Horizontal Scrollable Manzana Chips */}
          <div
            role="tablist"
            aria-label={t.lotes.controls.blockLabel}
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:justify-end lg:pb-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBlock === 'all'}
              onClick={() => handleSelectBlock('all')}
              className={`min-h-[38px] shrink-0 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-[background-color,border-color,color] duration-200 ${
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
                  onMouseEnter={() => setHoveredBlock(blockId)}
                  onMouseLeave={() => setHoveredBlock((prev) => (prev === blockId ? null : prev))}
                  onClick={() => handleSelectBlock(blockId)}
                  className={`min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-[background-color,border-color,color] duration-200 ${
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

        {/* Compact Summary Strip */}
        <div className="mt-5 flex flex-col justify-between gap-4 border border-[#8A8074]/35 bg-[#4A3C35] px-5 py-4 text-[#DBD6CC] sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8294A4]">
              {t.lotes.summary.showingCount} {displayedLots.length} / {filteredLots.length}{' '}
              {t.lotes.summary.lotsLabel.toLowerCase()}
            </p>
            <h2 className="mt-0.5 font-[var(--font-editorial)] text-2xl font-light text-[#DBD6CC] sm:text-3xl">
              {activeSummary.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-baseline gap-6 sm:gap-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9EA3A6]">
                {t.lotes.summary.lotsLabel}
              </p>
              <p className="font-[var(--font-editorial)] text-2xl font-light text-[#DBD6CC] tabular-nums sm:text-3xl">
                {activeSummary.lotCount}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9EA3A6]">
                {t.lotes.summary.totalAreaLabel}
              </p>
              <p className="font-[var(--font-editorial)] text-2xl font-light text-[#DBD6CC] tabular-nums sm:text-3xl">
                {formatArea(activeSummary.planArea, 2)} m²
              </p>
            </div>
          </div>
        </div>

        {/* 4. Minimalist Editorial Paginated Table (NO dense 4-col grid, NO status/quote buttons) */}
        <div className="mt-6">
          {displayedLots.length > 0 ? (
            <div className="overflow-x-auto border-t border-[#8A8074]/30">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#8A8074]/35 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8074] sm:text-[11px]">
                    <th scope="col" className="py-3.5 pl-2 pr-4 sm:pl-4">
                      {t.lotes.table.blockAndLotCol}
                    </th>
                    <th scope="col" className="py-3.5 px-4 text-right sm:text-left">
                      {t.lotes.table.areaCol}
                    </th>
                    <th scope="col" className="hidden py-3.5 pl-4 pr-2 text-right sm:table-cell sm:pr-4">
                      {t.lotes.table.referenceCol}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayedLots.map((lot) => {
                    const isActiveRow = activeLot?.number === lot.number;
                    return (
                      <tr
                        key={lot.number}
                        onMouseEnter={() => setActiveLot(lot)}
                        onClick={() =>
                          setActiveLot((prev) => (prev?.number === lot.number ? null : lot))
                        }
                        className={`cursor-pointer border-b border-[#8A8074]/30 transition-colors duration-200 ${
                          isActiveRow ? 'bg-[#8294A4]/18' : 'hover:bg-[#9EA3A6]/18'
                        }`}
                      >
                        <td className="py-4 pl-2 pr-4 sm:pl-4">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <span className="inline-flex items-center gap-2 font-[var(--font-editorial)] text-xl font-medium text-[#4A3C35] sm:text-2xl">
                              <span
                                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                  isActiveRow ? 'bg-[#4A3C35]' : 'bg-[#8294A4]'
                                }`}
                              />
                              {t.lotes.controls.blockLabel} {lot.block}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A8074] tabular-nums sm:text-[13px]">
                              {t.lotes.floatingCard.lotLabel}{' '}
                              {String(lot.number).padStart(3, '0')}
                            </span>
                          </div>
                          <p className="mt-1 pl-3.5 text-[11px] text-[#4A3C35]/65 sm:hidden">
                            {t.lotes.table.referenceValue}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-4 py-4 text-right font-[var(--font-editorial)] text-xl font-medium text-[#4A3C35] tabular-nums sm:text-left sm:text-2xl">
                          {formatArea(lot.area)} m²
                        </td>

                        <td className="hidden py-4 pl-4 pr-2 text-right text-xs tracking-wide text-[#4A3C35]/72 sm:table-cell sm:pr-4 sm:text-sm">
                          {t.lotes.table.referenceValue}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* VER MÁS LOTES Progressive Disclosure Button */}
              {!isFiltered && remainingCount > 0 && (
                <div className="mt-8 flex flex-col items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + VISIBLE_LOTS_STEP)}
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#4A3C35] bg-[#4A3C35] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#DBD6CC] transition-colors duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
                  >
                    <span>{t.lotes.table.showMoreCta}</span>
                    <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <p className="text-[11px] text-[#4A3C35]/68 tabular-nums">
                    {remainingCount} {t.lotes.table.remainingSuffix}
                  </p>
                </div>
              )}

              <p className="mt-6 text-[11px] text-[#4A3C35]/65">{t.lotes.summary.planNote}</p>
            </div>
          ) : (
            <div className="border border-[#8A8074]/35 bg-[#9EA3A6]/18 px-6 py-12 text-center">
              <h3 className="font-[var(--font-editorial)] text-2xl text-[#4A3C35]">
                {t.lotes.table.emptyTitle}
              </h3>
              <p className="mt-2 text-xs text-[#4A3C35]/78 sm:text-sm">
                {t.lotes.table.emptyBody}
              </p>
              {hasMatchesInOtherBlock && (
                <button
                  type="button"
                  onClick={() => handleSelectBlock('all')}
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
        <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 md:flex-row md:items-end">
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
