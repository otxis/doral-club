import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, MapPin, X } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { EASES } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';

type PinCategory = 'club' | 'stages' | 'access';

interface MasterplanPinDef {
  id: string;
  code: string;
  x: number;
  y: number;
  category: PinCategory;
  image?: string | null;
}

const MASTERPLAN_PINS: MasterplanPinDef[] = [
  { id: 'porteria', code: '01', x: 25.8, y: 16.8, category: 'access', image: ASSETS.porteria },
  { id: 'salon', code: '02', x: 33.5, y: 32.8, category: 'club', image: ASSETS.salonInterior },
  { id: 'piscina', code: '03', x: 41.2, y: 30.5, category: 'club', image: ASSETS.piscinaPrimary },
  { id: 'parque', code: '04', x: 51.2, y: 26.8, category: 'club', image: ASSETS.parqueInfantil },
  { id: 'deportiva', code: '05', x: 55.4, y: 23.2, category: 'club', image: null },
  { id: 'etapa1', code: '06', x: 38.5, y: 49.0, category: 'stages', image: ASSETS.aerea3d },
  { id: 'etapa2', code: '07', x: 58.5, y: 39.5, category: 'stages', image: null },
  { id: 'etapa3', code: '08', x: 62.5, y: 63.5, category: 'stages', image: null },
  { id: 'etapa4', code: '09', x: 14.8, y: 64.5, category: 'stages', image: null },
  { id: 'expansion', code: '10', x: 16.5, y: 33.5, category: 'access', image: null },
  { id: 'estacion', code: '11', x: 82.5, y: 80.0, category: 'access', image: ASSETS.estacionServicio },
];

export function MasterplanSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | PinCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>('piscina');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visiblePins = useMemo(
    () => (filter === 'all' ? MASTERPLAN_PINS : MASTERPLAN_PINS.filter((p) => p.category === filter)),
    [filter]
  );

  const activePinId = hoveredId ?? selectedId;
  const activePin = useMemo(
    () => MASTERPLAN_PINS.find((p) => p.id === activePinId) ?? null,
    [activePinId]
  );

  const activeCopy = activePin ? t.vista.masterplan.pins[activePin.id] : null;

  // Smart desktop popover placement so the floating card never clips outside the map
  const desktopCardPosition = useMemo(() => {
    if (!activePin) return '';
    const alignRight = activePin.x > 58;
    const alignBottom = activePin.y > 58;
    return [
      alignRight ? 'right-[calc(100%+18px)]' : 'left-[calc(100%+18px)]',
      alignBottom ? 'bottom-0' : 'top-0',
    ].join(' ');
  }, [activePin]);

  return (
    <section
      data-chapter-index="3"
      data-telemetry="dark"
      className="relative overflow-x-clip bg-[#F7F3EC] px-4 py-24 text-[#1A1A18] sm:px-8 sm:py-32 lg:pl-24 lg:pr-14"
    >
      <PalmShadow side="left" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
              {t.vista.masterplan.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={t.vista.masterplan.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,4.1rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#1A1A18]"
              lineClassName="last:italic last:text-[#0B3C44]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#1A1A18]/75 sm:text-[15px]">
              {t.vista.masterplan.lead}
            </p>
            <p className="mt-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#0E5A64]">
              <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              <span>{t.vista.masterplan.hint}</span>
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {(['all', 'club', 'stages', 'access'] as const).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  if (key !== 'all') {
                    const firstMatch = MASTERPLAN_PINS.find((p) => p.category === key);
                    if (firstMatch) setSelectedId(firstMatch.id);
                  }
                }}
                className={`rounded-full border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                  active
                    ? 'border-[#0B3C44] bg-[#0B3C44] text-[#F7F3EC]'
                    : 'border-[#1A1A18]/15 bg-[#F7F3EC] text-[#1A1A18]/75 hover:border-[#9E5A28] hover:text-[#1A1A18]'
                }`}
              >
                {t.vista.masterplan.filters[key]}
              </button>
            );
          })}
        </div>

        {/* Grand-Scale Interactive Masterplan Canvas */}
        <div className="relative overflow-hidden border border-[#1A1A18]/12 bg-[#0B3C44]/8 shadow-[0_28px_70px_rgba(11,60,68,0.12)]">
          <div className="relative aspect-[16/9] w-full select-none">
            <SmartImage
              src={ASSETS.masterplan}
              alt="Masterplan El Doral San Antero"
              className="h-full w-full object-cover"
            />

            {/* Subtle Edge Vignette for Pin Contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_95%_95%_at_50%_50%,rgba(11,60,68,0)_58%,rgba(11,60,68,0.28)_100%)]"
            />

            {/* Interactive Pulsing Pins */}
            {visiblePins.map((pin) => {
              const isSelected = activePin?.id === pin.id;
              const pinCopy = t.vista.masterplan.pins[pin.id];
              if (!pinCopy) return null;

              return (
                <div
                  key={pin.id}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isSelected ? 'z-30' : 'z-20'
                  }`}
                  onMouseEnter={() => setHoveredId(pin.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId((prev) => (prev === pin.id ? null : pin.id))}
                    aria-label={`${pinCopy.title} — ${pinCopy.categoryLabel}`}
                    aria-expanded={isSelected}
                    className="group relative flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#F7F3EC] sm:h-9 sm:w-9"
                  >
                    {/* Pulsing Copper/Marine Radar Ring */}
                    <span
                      aria-hidden="true"
                      className={`animate-pin-radar pointer-events-none absolute inset-1 rounded-full ${
                        isSelected ? 'bg-[#9E5A28]/70' : 'bg-[#F7F3EC]/60'
                      }`}
                    />

                    {/* Pin Core */}
                    <span
                      className={`relative flex h-6 w-6 items-center justify-center rounded-full border text-[9px] font-bold tracking-tight transition-all duration-300 sm:h-7 sm:w-7 sm:text-[10px] ${
                        isSelected
                          ? 'scale-115 border-[#F7F3EC] bg-[#9E5A28] text-[#F7F3EC] shadow-[0_6px_18px_rgba(158,90,40,0.55)]'
                          : 'border-[#F7F3EC]/90 bg-[#0B3C44]/92 text-[#F7F3EC] group-hover:scale-110 group-hover:bg-[#9E5A28]'
                      }`}
                    >
                      {pin.code}
                    </span>
                  </button>

                  {/* Desktop Floating Minimalist Card */}
                  <AnimatePresence>
                    {isSelected && activeCopy && (
                      <motion.div
                        key={pin.id}
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.28, ease: EASES.editorialBezier }}
                        className={`pointer-events-auto absolute hidden w-72 border border-[#1A1A18]/12 bg-[#F7F3EC]/94 text-left text-[#1A1A18] shadow-[0_24px_56px_rgba(11,60,68,0.28)] backdrop-blur-xl md:block ${desktopCardPosition}`}
                      >
                        {pin.image && (
                          <div className="relative h-32 w-full overflow-hidden bg-[#0B3C44]/10">
                            <SmartImage
                              src={pin.image}
                              alt={activeCopy.title}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute left-3 top-3 bg-[#0B3C44]/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EC] backdrop-blur-md">
                              {activeCopy.categoryLabel}
                            </span>
                          </div>
                        )}
                        <div className="p-4">
                          {!pin.image && (
                            <span className="inline-block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                              {activeCopy.categoryLabel}
                            </span>
                          )}
                          <div className="mt-1 flex items-start justify-between gap-2">
                            <h3 className="font-[var(--font-editorial)] text-2xl font-medium leading-tight text-[#0B3C44]">
                              {activeCopy.title}
                            </h3>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedId(null);
                                setHoveredId(null);
                              }}
                              aria-label="Cerrar ficha"
                              className="p-0.5 text-[#1A1A18]/45 transition-colors hover:text-[#1A1A18]"
                            >
                              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#1A1A18]/78">
                            {activeCopy.description}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 border-t border-[#1A1A18]/10 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E5A28]">
                            <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.5} />
                            <span>{activeCopy.highlight}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Docked Glass Detail Sheet (unobstructed touch experience) */}
        <AnimatePresence mode="wait">
          {activePin && activeCopy && (
            <motion.div
              key={activePin.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.28, ease: EASES.editorialBezier }}
              className="mt-4 overflow-hidden border border-[#1A1A18]/12 bg-[#FAF6EE] shadow-md md:hidden"
            >
              {activePin.image && (
                <div className="h-44 w-full overflow-hidden">
                  <SmartImage
                    src={activePin.image}
                    alt={activeCopy.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                    {activePin.code} · {activeCopy.categoryLabel}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#0E5A64]">
                    {activeCopy.highlight}
                  </span>
                </div>
                <h3 className="mt-1.5 font-[var(--font-editorial)] text-2xl font-medium text-[#0B3C44]">
                  {activeCopy.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#1A1A18]/80">
                  {activeCopy.description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Executive Quick-Select Zone Ledger */}
        <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {visiblePins.map((pin) => {
            const copy = t.vista.masterplan.pins[pin.id];
            if (!copy) return null;
            const isSelected = activePin?.id === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                className={`flex items-center gap-2 border px-3 py-2.5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-[#0B3C44] bg-[#0B3C44] text-[#F7F3EC]'
                    : 'border-[#1A1A18]/12 bg-[#FAF6EE]/70 text-[#1A1A18]/80 hover:border-[#9E5A28]/60 hover:bg-[#FAF6EE]'
                }`}
              >
                <span
                  className={`text-[10px] font-bold tabular-nums ${
                    isSelected ? 'text-[#9E5A28]' : 'text-[#9E5A28]'
                  }`}
                >
                  {pin.code}
                </span>
                <span className="truncate text-[11px] font-medium tracking-wide">
                  {copy.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
