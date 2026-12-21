import { useRef } from 'react';
import { EASES, gsap, useGSAP, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';

export function StatsBandSection() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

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
        { y: 26, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: EASES.Out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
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
          duration: 1.55,
          delay: idx * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 82%',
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
    },
    { scope: sectionRef, dependencies: [t.vista.stats.eyebrow, reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      data-chapter-index="2"
      data-telemetry="light"
      className="relative overflow-clip bg-[#0B3C44] px-6 py-20 text-[#F7F3EC] sm:px-10 sm:py-28 lg:pl-24 lg:pr-14"
    >
      {/* Subtle Marine Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_75%_at_75%_25%,rgba(14,90,100,0.48)_0%,rgba(11,60,68,0)_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 flex items-center justify-between gap-4 border-b border-[#F7F3EC]/15 pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E5A28]">
            {t.vista.stats.eyebrow}
          </p>
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC]/55 sm:inline">
            {t.brand.region}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
          {t.vista.stats.items.map((stat, idx) => (
            <div
              key={stat.label}
              data-stat-card
              className="group relative flex flex-col border-l border-[#F7F3EC]/15 pl-6 transition-colors duration-300 hover:border-[#9E5A28]/70"
            >
              <span className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#9E5A28] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span
                data-stat-target={stat.value}
                data-stat-suffix={stat.suffix}
                className="font-[var(--font-editorial)] text-[clamp(3.1rem,5.2vw,4.5rem)] font-light leading-none tracking-[-0.02em] text-[#F7F3EC] tabular-nums"
              >
                {reducedMotion ? `${stat.value}${stat.suffix}` : `0${stat.suffix}`}
              </span>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F3EC]">
                {stat.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#F7F3EC]/65">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
