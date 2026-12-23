import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Layers, MapPin, MousePointerClick, X } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { EASES, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow, RevealBlock } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';

type PinCategory = 'club' | 'stages' | 'access';
type MasterplanLayerKey = 'base' | 'stages';

interface MasterplanPinDef {
  id: string;
  code: string;
  x: number;
  y: number;
  category: PinCategory;
  image?: string | null;
}

// Coordinates verified against the updated zenital masterplan (414b45b7)
const MASTERPLAN_PINS: MasterplanPinDef[] = [
  {
    id: 'porteria',
    code: '01',
    x: 62.3,
    y: 87.5,
    category: 'access',
    image: ASSETS.porteriaSunset ?? ASSETS.porteria,
  },
  { id: 'salon', code: '02', x: 42.2, y: 27.8, category: 'club', image: ASSETS.salonInterior },
  { id: 'piscina', code: '03', x: 47.6, y: 25.4, category: 'club', image: ASSETS.piscinaPrimary },
  { id: 'parque', code: '04', x: 56.2, y: 20.6, category: 'club', image: ASSETS.parqueInfantil },
  { id: 'deportiva', code: '05', x: 60.2, y: 15.2, category: 'club', image: null },
  { id: 'etapa1', code: '06', x: 66.8, y: 52.0, category: 'stages', image: ASSETS.aerea3d },
  { id: 'etapa2', code: '07', x: 45.8, y: 61.2, category: 'stages', image: null },
  { id: 'etapa3', code: '08', x: 23.2, y: 64.5, category: 'stages', image: null },
  { id: 'etapa4', code: '09', x: 29.2, y: 28.5, category: 'stages', image: null },
  { id: 'expansion', code: '10', x: 45.0, y: 10.5, category: 'access', image: null },
  { id: 'estacion', code: '11', x: 83.8, y: 83.5, category: 'access', image: ASSETS.estacionServicio },
];

export function MasterplanSection() {
  const { lang, t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();

  const [activeLayer, setActiveLayer] = useState<MasterplanLayerKey>('base');
  const [filter, setFilter] = useState<'all' | PinCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hasExploredPin, setHasExploredPin] = useState(false);

  const isImplantacion = activeLayer === 'base';

  const availableLayers = useMemo(() => {
    const entries: Array<{ key: MasterplanLayerKey; label: string; src: string }> = [];
    if (ASSETS.masterplanLayers.base) {
      entries.push({
        key: 'base',
        label: t.vista.masterplan.layers.base,
        src: ASSETS.masterplanLayers.base,
      });
    }
    if (ASSETS.masterplanLayers.stages) {
      entries.push({
        key: 'stages',
        label: t.vista.masterplan.layers.stages,
        src: ASSETS.masterplanLayers.stages,
      });
    }
    return entries;
  }, [t.vista.masterplan.layers]);

  const currentLayer =
    availableLayers.find((l) => l.key === activeLayer) ?? availableLayers[0];

  const visiblePins = useMemo(
    () => (filter === 'all' ? MASTERPLAN_PINS : MASTERPLAN_PINS.filter((p) => p.category === filter)),
    [filter]
  );

  const selectedPin = useMemo(
    () => (isImplantacion ? MASTERPLAN_PINS.find((p) => p.id === selectedId) ?? null : null),
    [isImplantacion, selectedId]
  );

  const selectedCopy = selectedPin ? t.vista.masterplan.pins[selectedPin.id] : null;

  const desktopCardPosition = useMemo(() => {
    if (!selectedPin) return '';
    const alignRight = selectedPin.x > 56;
    const alignBottom = selectedPin.y > 56;
    return [
      alignRight ? 'right-[calc(100%+18px)]' : 'left-[calc(100%+18px)]',
      alignBottom ? 'bottom-0' : 'top-0',
    ].join(' ');
  }, [selectedPin]);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
        setHoveredId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId]);

  const handleSelectLayer = (layer: MasterplanLayerKey) => {
    setActiveLayer(layer);
    setHoveredId(null);
    if (layer === 'stages') {
      setSelectedId(null);
    }
  };

  const handlePinClick = (pinId: string) => {
    setHasExploredPin(true);
    setSelectedId((prev) => (prev === pinId ? null : pinId));
  };

  return (
    <section
      data-chapter-index="4"
      data-telemetry="dark"
      className="relative overflow-x-clip bg-[#DBD6CC] px-4 py-24 text-[#4A3C35] sm:px-8 sm:py-32 lg:pl-24 lg:pr-14"
    >
      <PalmShadow side="left" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
              {t.vista.masterplan.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={t.vista.masterplan.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,4.1rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#4A3C35]"
              lineClassName="last:italic last:text-[#8A8074]"
            />
          </div>

          <RevealBlock delay={0.12} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A3C35]/80 sm:text-[15px]">
              {t.vista.masterplan.lead}
            </p>
            <p className="mt-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A8074]">
              <Compass className="h-3.5 w-3.5 shrink-0 text-[#8294A4]" strokeWidth={1.5} />
              <span>{t.vista.masterplan.hint}</span>
            </p>
          </RevealBlock>
        </div>

        {/* Strictly Mutually Exclusive Layer Selector + Implantación Category Filters */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-y border-[#8A8074]/25 py-4 lg:flex-row lg:items-center">
          {availableLayers.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A8074]">
                <Layers className="h-3.5 w-3.5 text-[#8294A4]" strokeWidth={1.5} />
                <span>{t.vista.masterplan.layersLabel}</span>
              </span>
              <div
                role="tablist"
                aria-label={t.vista.masterplan.layersLabel}
                className="flex flex-wrap items-center gap-1.5"
              >
                {availableLayers.map((layer) => {
                  const isActive = activeLayer === layer.key;
                  return (
                    <button
                      key={layer.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectLayer(layer.key)}
                      className={`rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-[background-color,border-color,color] duration-300 ${
                        isActive
                          ? 'border-[#8294A4] bg-[#8294A4] text-[#4A3C35]'
                          : 'border-[#8A8074]/40 bg-[#DBD6CC] text-[#4A3C35]/80 hover:border-[#8294A4] hover:bg-[#8294A4]/20'
                      }`}
                    >
                      {layer.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category Filters — strictly hidden when viewing Etapas 1–4 */}
          <AnimatePresence initial={false}>
            {isImplantacion && (
              <motion.div
                key="implantacion-filters"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: reducedMotion ? 0.12 : 0.24, ease: EASES.editorialBezier }}
                className="flex flex-wrap items-center gap-1.5"
              >
                {(['all', 'club', 'stages', 'access'] as const).map((key) => {
                  const active = filter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setFilter(key);
                        setSelectedId(null);
                      }}
                      className={`rounded-full border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.15em] transition-[background-color,border-color,color] duration-300 sm:text-[11px] ${
                        active
                          ? 'border-[#4A3C35] bg-[#4A3C35] text-[#DBD6CC]'
                          : 'border-[#8A8074]/40 bg-[#DBD6CC] text-[#4A3C35]/80 hover:border-[#8294A4] hover:bg-[#8294A4]/20 hover:text-[#4A3C35]'
                      }`}
                    >
                      {t.vista.masterplan.filters[key]}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Grand-Scale Interactive Masterplan Canvas */}
        <div
          className="relative overflow-hidden border border-[#8A8074]/35 bg-[#4A3C35]/10 shadow-[0_28px_70px_rgba(74,60,53,0.16)]"
          onClick={() => {
            if (selectedId) {
              setSelectedId(null);
              setHoveredId(null);
            }
          }}
        >
          <div className="relative aspect-[16/9] w-full select-none">
            {availableLayers.map((layer) => {
              const isLayerActive = layer.key === (currentLayer?.key ?? 'base');
              return (
                <div
                  key={layer.key}
                  aria-hidden={!isLayerActive}
                  className={`absolute inset-0 transition-opacity ease-out ${
                    reducedMotion ? 'duration-150' : 'duration-500'
                  } ${isLayerActive ? 'z-[1] opacity-100' : 'z-0 opacity-0'}`}
                >
                  <SmartImage
                    src={layer.src}
                    alt={`Masterplan El Doral San Antero — ${layer.label}`}
                    priority={layer.key === 'base'}
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}

            {/* Subtle Edge Vignette for Pin Contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_95%_95%_at_50%_50%,rgba(74,60,53,0)_58%,rgba(74,60,53,0.28)_100%)]"
            />

            {/* Subtle Explore Cue — disappears after first pin click */}
            <AnimatePresence>
              {isImplantacion && !hasExploredPin && !selectedId && (
                <motion.div
                  key="explore-cue"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: EASES.editorialBezier }}
                  className="doral-glass-soft pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#DBD6CC]/35 bg-[#4A3C35]/78 px-3 py-1.5 text-[10px] font-medium tracking-[0.08em] text-[#DBD6CC] sm:left-4 sm:top-4 sm:text-[11px]"
                >
                  <MousePointerClick className="h-3.5 w-3.5 text-[#8294A4]" strokeWidth={1.5} />
                  <span>{t.vista.masterplan.exploreCue}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Interactive Pins — strictly shown ONLY on Implantación */}
            <AnimatePresence>
              {isImplantacion &&
                visiblePins.map((pin) => {
                  const isSelected = selectedPin?.id === pin.id;
                  const isHovered = hoveredId === pin.id && !isSelected;
                  const showPulse = selectedPin === null || isSelected;
                  const pinCopy = t.vista.masterplan.pins[pin.id];
                  if (!pinCopy) return null;

                  return (
                    <motion.div
                      key={pin.id}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.26, ease: EASES.editorialBezier }}
                      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                        isSelected ? 'z-50' : isHovered ? 'z-30' : 'z-10'
                      }`}
                      onMouseEnter={() => setHoveredId(pin.id)}
                      onMouseLeave={() => setHoveredId((prev) => (prev === pin.id ? null : prev))}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => handlePinClick(pin.id)}
                        aria-label={`${pinCopy.title} — ${pinCopy.categoryLabel}`}
                        aria-expanded={isSelected}
                        className="group relative flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#DBD6CC] sm:h-9 sm:w-9"
                      >
                        {showPulse && (
                          <span
                            aria-hidden="true"
                            className={`animate-pin-radar pointer-events-none absolute inset-1 rounded-full ${
                              isSelected ? 'bg-[#8294A4]/80' : 'bg-[#DBD6CC]/62'
                            }`}
                          />
                        )}

                        <span
                          className={`relative flex h-6 w-6 items-center justify-center rounded-full border text-[9px] font-bold tracking-tight transition-[transform,background-color,color,border-color] duration-300 sm:h-7 sm:w-7 sm:text-[10px] ${
                            isSelected
                              ? 'scale-115 border-[#DBD6CC] bg-[#8294A4] text-[#4A3C35] shadow-[0_6px_18px_rgba(74,60,53,0.45)]'
                              : 'border-[#DBD6CC]/90 bg-[#4A3C35]/92 text-[#DBD6CC] group-hover:scale-110 group-hover:bg-[#8294A4] group-hover:text-[#4A3C35]'
                          }`}
                        >
                          {pin.code}
                        </span>
                      </button>

                      {/* Minimal Desktop Hover Tooltip (short name only) */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            key={`tip-${pin.id}`}
                            initial={{ opacity: 0, y: 4, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 2, scale: 0.96 }}
                            transition={{ duration: 0.16, ease: EASES.editorialBezier }}
                            className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-40 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-[#DBD6CC]/25 bg-[#4A3C35]/95 px-3 py-1 text-[11px] font-medium tracking-wide text-[#DBD6CC] shadow-[0_8px_20px_rgba(74,60,53,0.34)] md:block"
                          >
                            {pinCopy.title}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Desktop Click Detail Card */}
                      <AnimatePresence>
                        {isSelected && selectedCopy && (
                          <motion.div
                            key={`card-${pin.id}`}
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            transition={{ duration: 0.26, ease: EASES.editorialBezier }}
                            onClick={(e) => e.stopPropagation()}
                            className={`doral-glass pointer-events-auto absolute z-50 hidden w-72 border border-[#4A3C35]/28 bg-[#DBD6CC] text-left text-[#4A3C35] shadow-[0_24px_56px_rgba(74,60,53,0.36)] md:block ${desktopCardPosition}`}
                          >
                            {pin.image && (
                              <div className="relative h-32 w-full overflow-hidden bg-[#4A3C35]/12">
                                <SmartImage
                                  src={pin.image}
                                  alt={selectedCopy.title}
                                  className="h-full w-full object-cover"
                                />
                                <span className="doral-glass-soft absolute left-3 top-3 bg-[#4A3C35]/92 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#DBD6CC]">
                                  {selectedCopy.categoryLabel}
                                </span>
                              </div>
                            )}
                            <div className="p-4">
                              {!pin.image && (
                                <span className="inline-block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#4A3C35]/75">
                                  {selectedCopy.categoryLabel}
                                </span>
                              )}
                              <div className="mt-1 flex items-start justify-between gap-2">
                                <h3 className="font-[var(--font-editorial)] text-2xl font-medium leading-tight text-[#4A3C35]">
                                  {selectedCopy.title}
                                </h3>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedId(null);
                                    setHoveredId(null);
                                  }}
                                  aria-label={lang === 'es' ? 'Cerrar ficha' : 'Close card'}
                                  className="rounded-full p-1 text-[#4A3C35]/72 transition-colors hover:bg-[#4A3C35]/10 hover:text-[#4A3C35]"
                                >
                                  <X className="h-4 w-4" strokeWidth={1.5} />
                                </button>
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-[#4A3C35]/92">
                                {selectedCopy.description}
                              </p>
                              <div className="mt-3 flex items-center gap-1.5 border-t border-[#8A8074]/30 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A3C35]/80">
                                <MapPin className="h-3 w-3 shrink-0 text-[#4A3C35]" strokeWidth={1.5} />
                                <span>{selectedCopy.highlight}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Docked Detail Sheet (only open after tap) */}
        <AnimatePresence mode="wait">
          {isImplantacion && selectedPin && selectedCopy && (
            <motion.div
              key={selectedPin.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.26, ease: EASES.editorialBezier }}
              className="mt-4 overflow-hidden border border-[#8A8074]/35 bg-[#DBD6CC] shadow-[0_12px_30px_rgba(74,60,53,0.14)] md:hidden"
            >
              {selectedPin.image && (
                <div className="relative h-44 w-full overflow-hidden">
                  <SmartImage
                    src={selectedPin.image}
                    alt={selectedCopy.title}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label={lang === 'es' ? 'Cerrar ficha' : 'Close card'}
                    className="doral-glass-soft absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#DBD6CC]/35 bg-[#4A3C35]/85 text-[#DBD6CC]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              )}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A8074]">
                    {selectedPin.code} · {selectedCopy.categoryLabel}
                  </span>
                  {!selectedPin.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label={lang === 'es' ? 'Cerrar ficha' : 'Close card'}
                      className="rounded-full p-1 text-[#4A3C35]/72 transition-colors hover:text-[#4A3C35]"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
                <h3 className="mt-1.5 font-[var(--font-editorial)] text-2xl font-medium text-[#4A3C35]">
                  {selectedCopy.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A3C35]/84">
                  {selectedCopy.description}
                </p>
                <div className="mt-3 flex items-center gap-1.5 border-t border-[#8A8074]/25 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A3C35]/78">
                  <MapPin className="h-3 w-3 shrink-0 text-[#8294A4]" strokeWidth={1.5} />
                  <span>{selectedCopy.highlight}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
