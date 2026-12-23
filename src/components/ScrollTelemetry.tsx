import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ScrollTrigger, gsap, usePrefersReducedMotion } from '../lib/motion';
import { useLanguage } from '../context/LanguageContext';

interface ScrollTelemetryProps {
  scopeRef: React.RefObject<HTMLElement | null>;
}

export function ScrollTelemetry({ scopeRef }: ScrollTelemetryProps) {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightInk, setIsLightInk] = useState(true);
  const [nearEnd, setNearEnd] = useState(false);

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope || reducedMotion) return;

    const mm = gsap.matchMedia();

    // Only register telemetry ScrollTriggers on desktop where the sidebar is visible (lg:flex)
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        if (fillRef.current) {
          gsap.fromTo(
            fillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: scope,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: (self) => {
                  setNearEnd(self.progress >= 0.92);
                },
              },
            }
          );
        }

        const sections = scope.querySelectorAll<HTMLElement>('[data-chapter-index]');
        sections.forEach((section) => {
          const idx = Number(section.dataset.chapterIndex || 0);
          const light = section.dataset.telemetry === 'light';
          const triggerEl = section.parentElement?.classList.contains('pin-spacer')
            ? section.parentElement
            : section;

          ScrollTrigger.create({
            trigger: triggerEl,
            start: 'top center',
            end: 'bottom center',
            refreshPriority: -5,
            invalidateOnRefresh: true,
            onEnter: () => {
              setActiveIndex(idx);
              setIsLightInk(light);
            },
            onEnterBack: () => {
              setActiveIndex(idx);
              setIsLightInk(light);
            },
          });
        });
      }, scope);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, reducedMotion]);

  const total = t.telemetry.chapters.length;
  const currentNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(total).padStart(2, '0');

  return (
    <aside
      aria-hidden="true"
      className={`pointer-events-none fixed left-3.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 transition-colors duration-300 lg:left-6 lg:flex ${
        isLightInk
          ? 'text-[#DBD6CC] drop-shadow-[0_1px_12px_rgba(74,60,53,0.88)]'
          : 'text-[#4A3C35] drop-shadow-[0_1px_10px_rgba(219,214,204,0.92)]'
      }`}
    >
      <div className="flex items-baseline gap-0.5 text-[10px] font-semibold tracking-[0.12em] tabular-nums">
        <span>{currentNum}</span>
        <span className="opacity-45">/</span>
        <span className="opacity-55">{totalNum}</span>
      </div>

      <div
        className={`relative h-28 w-[1px] overflow-hidden transition-colors duration-300 ${
          isLightInk ? 'bg-[#DBD6CC]/25' : 'bg-[#4A3C35]/20'
        }`}
      >
        <span
          ref={fillRef}
          className={`block h-full w-full origin-top scale-y-0 will-change-transform transition-colors duration-300 ${
            isLightInk ? 'bg-[#8294A4]' : 'bg-[#4A3C35]'
          }`}
        />
      </div>

      <div
        className={`flex flex-col items-center gap-1.5 transition-opacity duration-300 ${
          nearEnd ? 'opacity-0' : 'opacity-90'
        }`}
      >
        <span className="[writing-mode:vertical-rl] rotate-180 text-[9px] font-semibold uppercase tracking-[0.24em]">
          {t.telemetry.chapters[activeIndex] ?? t.telemetry.scroll}
        </span>
        <ChevronDown className="h-3 w-3 opacity-75" strokeWidth={1.5} />
      </div>
    </aside>
  );
}
