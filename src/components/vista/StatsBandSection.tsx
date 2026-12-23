import { useLayoutEffect, useRef } from 'react';
import { EASES, gsap, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';

export function StatsBandSection() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const counters = root.querySelectorAll<HTMLElement>('[data-stat-target]');
      const items = root.querySelectorAll<HTMLElement>('[data-stat-card]');

      if (reducedMotion) {
        counters.forEach((el) => {
          const target = Number(el.dataset.statTarget || 0);
          const suffix = el.dataset.statSuffix || '';
          el.textContent = `${target}${suffix}`;
        });
        return;
      }

      gsap.fromTo(
        items,
        { y: 30, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: EASES.Out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
        }
      );

      counters.forEach((el, idx) => {
        const target = Number(el.dataset.statTarget || 0);
        const suffix = el.dataset.statSuffix || '';
        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: target,
          duration: 1.6,
          delay: idx * 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counterObj.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = `${target}${suffix}`;
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [t.vista.stats.eyebrow, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-chapter-index="2"
      data-telemetry="light"
      className="relative overflow-clip bg-[#4A3C35] px-6 py-20 text-[#DBD6CC] sm:px-10 sm:py-28 lg:pl-24 lg:pr-14"
    >
      {/* Subtle SW Daphne Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_75%_at_75%_25%,rgba(130,148,164,0.22)_0%,rgba(74,60,53,0)_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 flex items-center justify-between gap-4 border-b border-[#9EA3A6]/24 pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8294A4]">
            {t.vista.stats.eyebrow}
          </p>
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#9EA3A6] sm:inline">
            {t.brand.region}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
          {t.vista.stats.items.map((stat, idx) => (
            <div
              key={stat.label}
              data-stat-card
              className="group relative flex flex-col border-l border-[#9EA3A6]/26 pl-6 transition-colors duration-300 hover:border-[#8294A4]"
            >
              <span className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#8294A4] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span
                data-stat-target={stat.value}
                data-stat-suffix={stat.suffix}
                className="font-[var(--font-editorial)] text-[clamp(3.1rem,5.2vw,4.5rem)] font-light leading-none tracking-[-0.02em] text-[#DBD6CC] tabular-nums"
              >
                {reducedMotion ? `${stat.value}${stat.suffix}` : `0${stat.suffix}`}
              </span>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#DBD6CC]">
                {stat.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#DBD6CC]/72">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
