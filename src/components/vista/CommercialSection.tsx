import { useLayoutEffect, useRef } from 'react';
import { Car, Fuel, Navigation, Store } from 'lucide-react';
import { ASSETS } from '../../lib/assets';
import { EASES, gsap, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow, ParallaxFrame, RevealBlock } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';

const COMMERCIAL_ICONS = {
  station: Fuel,
  retail: Store,
  parking: Car,
  route90: Navigation,
} as const;

export function CommercialSection() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const plaqueRef = useRef<HTMLDivElement | null>(null);
  const { commercial } = t.vista;

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (reducedMotion || !root) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const cards = root.querySelectorAll<HTMLElement>('[data-commercial-pill]');
      const grid = root.querySelector<HTMLElement>('[data-commercial-grid]');
      if (cards.length && grid) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: EASES.Out,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, root);

    mm.add('(min-width: 1024px)', () => {
      if (!plaqueRef.current) return;
      const plaqueCtx = gsap.context(() => {
        gsap.fromTo(
          plaqueRef.current,
          { yPercent: 12 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: plaqueRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }, root);
      return () => plaqueCtx.revert();
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-chapter-index="3"
      data-telemetry="dark"
      className="relative overflow-x-clip border-b border-[#8A8074]/25 bg-[#DBD6CC] px-5 py-24 text-[#4A3C35] sm:px-10 sm:py-32 lg:pl-24 lg:pr-14"
    >
      {/* Subtle Morning Fog Architectural Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_18%_25%,rgba(158,163,166,0.22)_0%,rgba(219,214,204,0)_72%)]"
      />
      <PalmShadow side="right" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Editorial Heading */}
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
              {commercial.eyebrow}
            </p>
            <MaskLines
              as="h2"
              lines={commercial.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.3rem,4.9vw,4.4rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#4A3C35]"
              lineClassName="last:italic last:text-[#8A8074]"
            />
          </div>

          <RevealBlock delay={0.12} className="lg:col-span-5">
            <p className="text-sm leading-[1.8] text-[#4A3C35]/82 sm:text-[15px]">
              {commercial.lead}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 border border-[#8294A4]/60 bg-[#8294A4]/18 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A3C35]">
              <Navigation className="h-3.5 w-3.5 text-[#4A3C35]" strokeWidth={1.5} />
              <span>{commercial.corridorTag}</span>
            </div>
          </RevealBlock>
        </div>

        {/* Grand-Scale Parallax Showcase (*0C14E35F*) + Overlapping Dark Cove Architectural Plaque */}
        <div className="relative">
          <ParallaxFrame
            className="aspect-[16/9] min-h-[280px] w-full border border-[#8A8074]/30 shadow-[0_30px_75px_rgba(74,60,53,0.18)] sm:min-h-[440px]"
            scale={1.18}
            travelDesktop={11}
          >
            <SmartImage
              src={ASSETS.estacionServicio}
              alt={commercial.titleLines.join(' ')}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(74,60,53,0.1) 0%, rgba(74,60,53,0) 45%, rgba(74,60,53,0.58) 100%)',
              }}
            />
          </ParallaxFrame>

          {/* Overlapping Editorial Valorization Callout */}
          <div
            ref={plaqueRef}
            className="relative z-20 mt-4 border border-[#8A8074]/40 bg-[#4A3C35] p-6 text-[#DBD6CC] shadow-[0_24px_60px_rgba(74,60,53,0.28)] sm:p-8 lg:-mt-20 lg:ml-auto lg:mr-8 lg:max-w-xl"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8294A4]">
              {commercial.captionEyebrow}
            </p>
            <h3 className="mt-2 font-[var(--font-editorial)] text-2xl font-normal leading-tight text-[#DBD6CC] sm:text-3xl">
              {commercial.captionTitle}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#DBD6CC]/82 sm:text-sm">
              {commercial.captionBody}
            </p>
          </div>
        </div>

        {/* 4 Clean Architectural Feature Tags (Hairline Grid) */}
        <div
          data-commercial-grid
          className="mt-10 grid grid-cols-1 divide-y divide-[#8A8074]/25 border-b border-t border-[#8A8074]/30 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {commercial.features.map((item) => {
            const Icon = COMMERCIAL_ICONS[item.id];
            return (
              <article
                key={item.id}
                data-commercial-pill
                className="group flex flex-col justify-between p-6 transition-colors duration-300 hover:bg-[#9EA3A6]/18 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8294A4]/60 bg-[#8294A4]/20 text-[#4A3C35] transition-colors duration-300 group-hover:bg-[#8294A4]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                    </span>
                    <span className="font-[var(--font-editorial)] text-2xl font-light text-[#8A8074] tabular-nums">
                      {item.index}
                    </span>
                  </div>
                  <h4 className="mt-5 font-[var(--font-editorial)] text-2xl font-medium leading-snug text-[#4A3C35]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A3C35]/78">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-5 block h-[1px] w-10 bg-[#8294A4] transition-[width] duration-300 group-hover:w-16" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
