import { useRef } from 'react';
import { ArrowRight, Flame, Trees, Trophy } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { gsap, useGSAP, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow, ParallaxFrame } from '../ui/MaskReveal';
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
  const { editorialItems } = t.vista.amenities;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const floatingEls = sectionRef.current.querySelectorAll<HTMLElement>('[data-float-parallax]');
      floatingEls.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      data-chapter-index="5"
      data-telemetry="dark"
      className="relative overflow-x-clip bg-[#F7F3EC] text-[#1A1A18]"
    >
      <PalmShadow side="right" />

      {/* Section Intro */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-10 sm:pb-24 sm:pt-32 lg:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
              {t.vista.amenities.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={t.vista.amenities.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#1A1A18]"
              lineClassName="last:italic last:text-[#0B3C44]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#1A1A18]/76 sm:text-[15px]">
              {t.vista.amenities.lead}
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          01 — PISCINA PRINCIPAL & BOHÍO (Asymmetric Overlapping Parallax Pair)
         ===================================================================== */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-36 lg:pl-24 lg:pr-14">
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Monumental Primary Pool Frame */}
          <div className="lg:col-span-9">
            <ParallaxFrame className="aspect-[16/10] w-full shadow-[0_24px_60px_rgba(11,60,68,0.12)]">
              <SmartImage
                src={ASSETS.piscinaPrimary}
                alt={editorialItems.piscina.title}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>

          {/* Floating Editorial Column + Offset Secondary Pool Render */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:col-start-8 lg:-mt-40 lg:z-20">
            <div
              data-float-parallax
              className="border border-[#1A1A18]/10 bg-[#FAF6EE]/94 p-7 shadow-[0_24px_56px_rgba(11,60,68,0.14)] backdrop-blur-md sm:p-9 will-change-transform"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
                  {editorialItems.piscina.eyebrow}
                </span>
                <span className="font-[var(--font-editorial)] text-3xl font-light text-[#0B3C44]/35">
                  {editorialItems.piscina.index}
                </span>
              </div>
              <h3 className="mt-3 font-[var(--font-editorial)] text-3xl font-normal leading-tight text-[#0B3C44] sm:text-4xl">
                {editorialItems.piscina.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#1A1A18]/78">
                {editorialItems.piscina.body}
              </p>
            </div>

            {ASSETS.piscinaSecondary && (
              <div className="w-full sm:w-11/12 lg:ml-auto lg:w-full">
                <ParallaxFrame
                  className="aspect-[4/3] w-full shadow-[0_20px_50px_rgba(11,60,68,0.12)]"
                  travelDesktop={5.5}
                >
                  <SmartImage
                    src={ASSETS.piscinaSecondary}
                    alt={editorialItems.piscina.secondaryCaption}
                    className="h-full w-full object-cover"
                  />
                </ParallaxFrame>
                <p className="mt-3 text-[11px] tracking-wide text-[#1A1A18]/58">
                  {editorialItems.piscina.secondaryCaption}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================================
          02 — SALÓN SOCIAL (Staggered Interior / Exterior Architectural Diptych)
         ===================================================================== */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-36 lg:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Editorial Heading & Exterior Pavilion offset vertically */}
          <div className="flex flex-col gap-10 lg:col-span-5 lg:pt-12">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-[var(--font-editorial)] text-4xl font-light text-[#9E5A28]/70">
                  {editorialItems.salon.index}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0E5A64]">
                  {editorialItems.salon.eyebrow}
                </span>
              </div>
              <h3 className="mt-3 font-[var(--font-editorial)] text-[clamp(2rem,3.4vw,3.1rem)] font-normal leading-[1.06] text-[#1A1A18]">
                {editorialItems.salon.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-[1.78] text-[#1A1A18]/78">
                {editorialItems.salon.body}
              </p>
            </div>

            <div data-float-parallax className="will-change-transform">
              <ParallaxFrame className="aspect-[16/10] w-full shadow-[0_20px_48px_rgba(11,60,68,0.12)]" travelDesktop={6}>
                <SmartImage
                  src={ASSETS.salonExterior}
                  alt={editorialItems.salon.secondaryCaption}
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
              <p className="mt-3 text-[11px] tracking-wide text-[#1A1A18]/58">
                {editorialItems.salon.secondaryCaption}
              </p>
            </div>
          </div>

          {/* Dominant Woven-Cane Interior Lounge Frame */}
          <div className="lg:col-span-7">
            <ParallaxFrame className="aspect-[4/3] w-full shadow-[0_26px_64px_rgba(11,60,68,0.14)] lg:aspect-[5/4]">
              <SmartImage
                src={ASSETS.salonInterior}
                alt={editorialItems.salon.title}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>
        </div>
      </div>

      {/* =====================================================================
          03 — PARQUE INFANTIL (Offset Right Canvas with Breathing Left Margin)
         ===================================================================== */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-36 lg:pl-24 lg:pr-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4 lg:pb-8">
            <span className="block font-[var(--font-editorial)] text-6xl font-light leading-none text-[#9E5A28]/30">
              {editorialItems.parque.index}
            </span>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
              {editorialItems.parque.eyebrow}
            </p>
            <h3 className="mt-2 font-[var(--font-editorial)] text-3xl font-normal leading-tight text-[#0B3C44] sm:text-4xl">
              {editorialItems.parque.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#1A1A18]/78">
              {editorialItems.parque.body}
            </p>
          </div>

          <div className="lg:col-span-8">
            <ParallaxFrame className="aspect-[16/10] w-full shadow-[0_24px_60px_rgba(11,60,68,0.12)]">
              <SmartImage
                src={ASSETS.parqueInfantil}
                alt={editorialItems.parque.title}
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>
        </div>
      </div>

      {/* =====================================================================
          04 — PORTERÍA MONUMENTAL (Full-Bleed Panoramic Cut + Service Vignette)
         ===================================================================== */}
      <div className="relative z-10 pb-24 sm:pb-32">
        <div className="relative h-[68dvh] min-h-[460px] w-full overflow-clip bg-[#0B3C44]">
          <ParallaxFrame className="h-full w-full" scale={1.16} travelDesktop={8}>
            <SmartImage
              src={ASSETS.porteria}
              alt={editorialItems.porteria.title}
              className="h-full w-full object-cover object-center"
            />
          </ParallaxFrame>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B3C44]/82 via-[#0B3C44]/22 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-7xl px-5 pb-10 sm:px-10 sm:pb-14 lg:pl-24 lg:pr-14">
            <div className="max-w-xl text-[#F7F3EC]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
                {editorialItems.porteria.index} · {editorialItems.porteria.eyebrow}
              </p>
              <h3 className="mt-2 font-[var(--font-editorial)] text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight">
                {editorialItems.porteria.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EC]/85">
                {editorialItems.porteria.body}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle Offset Arrival Convenience Vignette (Estación de Servicio *0C14E35F* — single render) */}
        {ASSETS.estacionServicio && (
          <div className="relative z-20 mx-auto -mt-10 max-w-7xl px-5 sm:px-10 lg:pl-24 lg:pr-14">
            <div className="ml-auto grid max-w-3xl grid-cols-1 items-center gap-6 border border-[#1A1A18]/12 bg-[#FAF6EE] p-5 shadow-[0_24px_56px_rgba(11,60,68,0.12)] sm:grid-cols-12 sm:p-6">
              <div className="overflow-hidden sm:col-span-5">
                <SmartImage
                  src={ASSETS.estacionServicio}
                  alt={editorialItems.porteria.serviceTitle}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="sm:col-span-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                  {t.vista.location.serviceNoteTitle}
                </p>
                <h4 className="mt-1.5 font-[var(--font-editorial)] text-2xl font-medium text-[#0B3C44]">
                  {editorialItems.porteria.serviceTitle}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#1A1A18]/75 sm:text-sm">
                  {editorialItems.porteria.serviceBody}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          COMPLEMENTARY OPEN-AIR AMENITIES (Clean Thin-Stroke Icon Hairline Grid)
         ===================================================================== */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 sm:px-10 sm:pb-32 lg:pl-24 lg:pr-14">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#1A1A18]/14 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
              {t.vista.amenities.openAirEyebrow}
            </p>
            <h3 className="mt-2 font-[var(--font-editorial)] text-[clamp(1.9rem,3.2vw,2.9rem)] font-normal text-[#0B3C44]">
              {t.vista.amenities.openAirTitle}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#1A1A18]/12 border-b border-[#1A1A18]/14 md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.vista.amenities.noRenderItems.map((item) => {
            const Icon = NO_RENDER_ICONS[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between py-8 transition-colors duration-300 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0B3C44]/20 bg-[#FAF6EE] text-[#0B3C44] transition-all duration-300 group-hover:border-[#9E5A28] group-hover:bg-[#0B3C44] group-hover:text-[#F7F3EC]">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-[var(--font-editorial)] text-2xl font-light text-[#9E5A28]/70 tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0E5A64]">
                    {item.tag}
                  </p>
                  <h4 className="mt-1.5 font-[var(--font-editorial)] text-3xl font-normal text-[#1A1A18]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#1A1A18]/74">
                    {item.description}
                  </p>
                </div>

                <span className="mt-6 block h-[1px] w-10 bg-[#9E5A28]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#9E5A28]" />
              </article>
            );
          })}
        </div>
      </div>

      {/* Editorial Next-View Portal to Interiores */}
      <div className="relative overflow-clip bg-[#0B3C44] px-6 py-20 text-[#F7F3EC] sm:px-10 sm:py-24 lg:pl-24 lg:pr-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_50%,rgba(14,90,100,0.45)_0%,rgba(11,60,68,0)_75%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E5A28]">
              {t.vista.amenities.nextPortalEyebrow}
            </p>
            <h3 className="mt-3 max-w-2xl font-[var(--font-editorial)] text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.06]">
              {t.vista.amenities.nextPortalTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('interiores')}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-[#F7F3EC]/30 bg-[#F7F3EC] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B3C44] transition-all duration-300 hover:border-[#9E5A28] hover:bg-[#9E5A28] hover:text-[#F7F3EC]"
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
