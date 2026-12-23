import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Flame, Sun, Sunset, Trees, Trophy } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { EASES, gsap, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow, ParallaxFrame, RevealBlock } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';
import type { AppView } from '../../i18n/translations';

interface AmenitiesSectionProps {
  onNavigate: (view: AppView) => void;
}

const NO_RENDER_ICONS = {
  bbq: Flame,
  picnic: Trees,
  deportiva: Trophy,
} as const;

export function AmenitiesSection({ onNavigate }: AmenitiesSectionProps) {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [porteriaMode, setPorteriaMode] = useState<'day' | 'dusk'>('day');
  const { editorialItems } = t.vista.amenities;

  const hasPorteriaSunset = Boolean(ASSETS.porteriaSunset);
  const activePorteriaImg =
    porteriaMode === 'dusk' && ASSETS.porteriaSunset ? ASSETS.porteriaSunset : ASSETS.porteria;

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (reducedMotion || !root) return;

    const mm = gsap.matchMedia();

    // Desktop-only counter-parallax for rich vertical depth without mobile overhead
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const floatingEls = root.querySelectorAll<HTMLElement>('[data-float-parallax]');
        floatingEls.forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: 10 },
            {
              yPercent: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-chapter-index="6"
      data-telemetry="dark"
      className="relative overflow-x-clip bg-[#DBD6CC] text-[#4A3C35]"
    >
      <PalmShadow side="right" />

      {/* Section Intro */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-10 sm:pb-24 sm:pt-32 lg:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
              {t.vista.amenities.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={t.vista.amenities.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#4A3C35]"
              lineClassName="last:italic last:text-[#8A8074]"
            />
          </div>
          <RevealBlock delay={0.12} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A3C35]/82 sm:text-[15px]">
              {t.vista.amenities.lead}
            </p>
          </RevealBlock>
        </div>
      </div>

      {/* 01 — PISCINA PRINCIPAL & BOHÍO */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-36 lg:pl-24 lg:pr-14">
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-9">
            <ParallaxFrame
              className="aspect-[16/10] w-full shadow-[0_24px_60px_rgba(74,60,53,0.16)]"
              travelDesktop={11}
            >
              <SmartImage
                src={ASSETS.piscinaPrimary}
                alt={editorialItems.piscina.title}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8 lg:-mt-40 lg:z-20">
            <div
              data-float-parallax
              className="doral-glass-soft border border-[#8A8074]/30 bg-[#DBD6CC]/95 p-7 shadow-[0_24px_56px_rgba(74,60,53,0.16)] sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
                  {editorialItems.piscina.eyebrow}
                </span>
                <span className="font-[var(--font-editorial)] text-3xl font-light text-[#8A8074]/60">
                  {editorialItems.piscina.index}
                </span>
              </div>
              <h3 className="mt-3 font-[var(--font-editorial)] text-3xl font-normal leading-tight text-[#4A3C35] sm:text-4xl">
                {editorialItems.piscina.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#4A3C35]/84">
                {editorialItems.piscina.body}
              </p>
            </div>

            {ASSETS.piscinaSecondary && (
              <div className="w-full sm:w-11/12 lg:ml-auto lg:w-full">
                <ParallaxFrame
                  className="aspect-[4/3] w-full shadow-[0_20px_50px_rgba(74,60,53,0.16)]"
                  travelDesktop={9}
                >
                  <SmartImage
                    src={ASSETS.piscinaSecondary}
                    alt={editorialItems.piscina.secondaryCaption}
                    className="h-full w-full object-cover"
                  />
                </ParallaxFrame>
                <p className="mt-3 text-[11px] tracking-wide text-[#4A3C35]/68">
                  {editorialItems.piscina.secondaryCaption}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 02 — SALÓN SOCIAL */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-36 lg:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-10 lg:col-span-5 lg:pt-12">
            <RevealBlock>
              <div className="flex items-baseline gap-4">
                <span className="font-[var(--font-editorial)] text-4xl font-light text-[#8A8074]">
                  {editorialItems.salon.index}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
                  {editorialItems.salon.eyebrow}
                </span>
              </div>
              <h3 className="mt-3 font-[var(--font-editorial)] text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.06] text-[#4A3C35]">
                {editorialItems.salon.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-[1.78] text-[#4A3C35]/84">
                {editorialItems.salon.body}
              </p>
            </RevealBlock>

            <div data-float-parallax>
              <ParallaxFrame
                className="aspect-[16/10] w-full shadow-[0_20px_48px_rgba(74,60,53,0.16)]"
                travelDesktop={9}
              >
                <SmartImage
                  src={ASSETS.salonExterior}
                  alt={editorialItems.salon.secondaryCaption}
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
              <p className="mt-3 text-[11px] tracking-wide text-[#4A3C35]/68">
                {editorialItems.salon.secondaryCaption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ParallaxFrame
              className="aspect-[4/3] w-full shadow-[0_26px_64px_rgba(74,60,53,0.18)] lg:aspect-[5/4]"
              travelDesktop={11}
            >
              <SmartImage
                src={ASSETS.salonInterior}
                alt={editorialItems.salon.title}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>
        </div>
      </div>

      {/* 03 — PARQUE INFANTIL */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-36 lg:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <RevealBlock className="lg:col-span-4 lg:pb-8">
            <span className="block font-[var(--font-editorial)] text-6xl font-light leading-none text-[#8A8074]/50">
              {editorialItems.parque.index}
            </span>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
              {editorialItems.parque.eyebrow}
            </p>
            <h3 className="mt-2 font-[var(--font-editorial)] text-3xl font-normal leading-tight text-[#4A3C35] sm:text-4xl">
              {editorialItems.parque.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#4A3C35]/84">
              {editorialItems.parque.body}
            </p>
          </RevealBlock>

          <div className="lg:col-span-8">
            <ParallaxFrame
              className="aspect-[16/10] w-full shadow-[0_24px_60px_rgba(74,60,53,0.16)]"
              travelDesktop={11}
            >
              <SmartImage
                src={ASSETS.parqueInfantil}
                alt={editorialItems.parque.title}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>
        </div>
      </div>

      {/* 04 — PORTERÍA MONUMENTAL (Full-Bleed Panoramic Cut + Day/Sunset Toggle) */}
      <div className="relative z-10 pb-24 sm:pb-32">
        <div className="relative h-[68dvh] min-h-[440px] w-full overflow-clip bg-[#4A3C35]">
          <ParallaxFrame className="h-full w-full" scale={1.16} travelDesktop={11}>
            <AnimatePresence initial={false}>
              <motion.div
                key={porteriaMode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0.15 : 0.52,
                  ease: EASES.editorialBezier,
                }}
                className="absolute inset-0"
              >
                <SmartImage
                  src={activePorteriaImg}
                  alt={editorialItems.porteria.title}
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </ParallaxFrame>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                'linear-gradient(180deg, rgba(74,60,53,0) 0%, rgba(74,60,53,0.28) 52%, rgba(74,60,53,0.88) 100%)',
            }}
          />

          <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 pb-10 sm:px-10 sm:pb-14 md:flex-row md:items-end lg:pl-24 lg:pr-14">
            <div className="max-w-xl text-[#DBD6CC]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8294A4]">
                {editorialItems.porteria.index} · {editorialItems.porteria.eyebrow}
              </p>
              <h3 className="mt-2 font-[var(--font-editorial)] text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
                {editorialItems.porteria.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#DBD6CC]/88">
                {editorialItems.porteria.body}
              </p>
            </div>

            {hasPorteriaSunset && (
              <div
                role="tablist"
                aria-label={editorialItems.porteria.title}
                className="doral-glass-soft inline-flex self-start rounded-full border border-[#DBD6CC]/30 bg-[#4A3C35]/72 p-1 md:self-end"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={porteriaMode === 'day'}
                  onClick={() => setPorteriaMode('day')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    porteriaMode === 'day'
                      ? 'bg-[#DBD6CC] text-[#4A3C35]'
                      : 'text-[#DBD6CC]/80 hover:text-[#DBD6CC]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{editorialItems.porteria.dayLabel}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={porteriaMode === 'dusk'}
                  onClick={() => setPorteriaMode('dusk')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    porteriaMode === 'dusk'
                      ? 'bg-[#8294A4] text-[#4A3C35]'
                      : 'text-[#DBD6CC]/80 hover:text-[#DBD6CC]'
                  }`}
                >
                  <Sunset className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{editorialItems.porteria.duskLabel}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* COMPLEMENTARY OPEN-AIR AMENITIES */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-32 lg:pl-24 lg:pr-14">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#8A8074]/35 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
              {t.vista.amenities.openAirEyebrow}
            </p>
            <h3 className="mt-2 font-[var(--font-editorial)] text-[clamp(1.9rem,3.2vw,2.9rem)] font-normal text-[#4A3C35]">
              {t.vista.amenities.openAirTitle}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#8A8074]/30 border-b border-[#8A8074]/35 md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.vista.amenities.noRenderItems.map((item) => {
            const Icon = NO_RENDER_ICONS[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between py-8 transition-colors duration-300 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8294A4]/60 bg-[#9EA3A6]/20 text-[#4A3C35] transition-[background-color,border-color,color] duration-300 group-hover:border-[#4A3C35] group-hover:bg-[#4A3C35] group-hover:text-[#DBD6CC]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-[var(--font-editorial)] text-2xl font-light text-[#8A8074] tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A8074]">
                    {item.tag}
                  </p>
                  <h4 className="mt-1.5 font-[var(--font-editorial)] text-3xl font-normal text-[#4A3C35]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A3C35]/80">
                    {item.description}
                  </p>
                </div>

                <span className="mt-6 block h-[1px] w-10 bg-[#8294A4] transition-[width] duration-500 group-hover:w-20" />
              </article>
            );
          })}
        </div>
      </div>

      {/* Editorial Next-View Portal to Interiores */}
      <div className="relative overflow-clip bg-[#4A3C35] px-6 py-20 text-[#DBD6CC] sm:px-10 sm:py-24 lg:pl-24 lg:pr-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_50%,rgba(130,148,164,0.22)_0%,rgba(74,60,53,0)_75%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8294A4]">
              {t.vista.amenities.nextPortalEyebrow}
            </p>
            <h3 className="mt-3 max-w-2xl font-[var(--font-editorial)] text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.06]">
              {t.vista.amenities.nextPortalTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('interiores')}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-[#DBD6CC]/35 bg-[#DBD6CC] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3C35] transition-[background-color,border-color,color] duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
          >
            <span>{t.vista.amenities.nextPortalCta}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
