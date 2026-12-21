import { useRef } from 'react';
import { ASSETS } from '../../lib/assets';
import { EASES, gsap, useGSAP, usePrefersReducedMotion } from '../../lib/motion';
import { useLanguage } from '../../context/LanguageContext';
import { MaskLines, PalmShadow } from '../ui/MaskReveal';
import { SmartImage } from '../ui/SmartImage';

export function AerialManifestoSection() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current || !frameRef.current || !imgRef.current) return;

      const getStartClip = () =>
        window.innerWidth >= 960
          ? 'inset(26% 12% 9% 12% round 3px)'
          : 'inset(27% 6% 14% 6% round 3px)';

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 1.35)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        frameRef.current,
        { clipPath: getStartClip },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: EASES.InOut, duration: 0.65 },
        0
      ).fromTo(
        imgRef.current,
        { scale: 1.02 },
        { scale: 1.12, ease: 'none', duration: 0.95 },
        0.05
      );

      if (headRef.current) {
        tl.to(headRef.current, { y: -28, opacity: 0, ease: 'none', duration: 0.24 }, 0);
      }

      if (captionRef.current) {
        tl.fromTo(
          captionRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, ease: EASES.Out, duration: 0.36 },
          0.52
        );
      }
    },
    { scope: stageRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      data-chapter-index="1"
      data-telemetry="dark"
      className="relative overflow-x-clip bg-[#DBD6CC] text-[#4A3C35]"
    >
      {/* Editorial Architectural Manifesto with Soft Beach Background (VERT_playa) */}
      <div className="relative overflow-clip px-6 pb-16 pt-24 sm:px-10 sm:pb-24 sm:pt-32 lg:pl-24 lg:pr-14">
        {ASSETS.manifestoBeach && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
              <SmartImage
                src={ASSETS.manifestoBeach}
                alt=""
                className="h-full w-full object-cover object-[center_58%] opacity-85"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(219,214,204,0.72) 0%, rgba(219,214,204,0.22) 32%, rgba(219,214,204,0.28) 72%, rgba(219,214,204,0.88) 100%), radial-gradient(ellipse 68% 62% at 28% 52%, rgba(219,214,204,0.42) 0%, rgba(219,214,204,0.06) 100%)',
              }}
            />
          </>
        )}

        <PalmShadow side="right" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A8074]">
                {t.vista.manifesto.eyebrow}
              </p>
              <MaskLines
                as="h2"
                lines={t.vista.manifesto.lines}
                className="font-[var(--font-editorial)] text-[clamp(2.35rem,5vw,4.5rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#4A3C35]"
                lineClassName="nth-[2]:italic nth-[2]:text-[#8A8074]"
              />
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <span className="mb-4 block h-[1px] w-12 bg-[#8A8074]" />
              <p className="text-sm leading-[1.8] text-[#4A3C35]/84 sm:text-[15px]">
                {t.vista.manifesto.body}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Clip-Path Architectural Expansion — Aérea 3D Conjunto */}
      <div
        ref={stageRef}
        className="relative h-[100dvh] min-h-[580px] w-full overflow-clip bg-gradient-to-b from-[#DBD6CC] via-[#9EA3A6]/30 to-[#4A3C35]/20"
      >
        <div
          ref={headRef}
          className="relative z-10 px-6 pb-8 pt-20 text-center sm:pt-22 will-change-transform"
        >
          <div className="mx-auto inline-block rounded-sm border border-[#8A8074]/25 bg-[#DBD6CC]/92 px-6 py-3 backdrop-blur-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8A8074] sm:text-[11px]">
              {t.vista.manifesto.aerialEyebrow}
            </p>
            <h3 className="mt-1.5 font-[var(--font-editorial)] text-[clamp(1.75rem,3.3vw,2.75rem)] font-normal leading-tight text-[#4A3C35]">
              {t.vista.manifesto.aerialTitle}
            </h3>
          </div>
        </div>

        <div
          ref={frameRef}
          className="absolute inset-0 z-[5] overflow-clip will-change-[clip-path]"
          style={
            reducedMotion
              ? { clipPath: 'inset(0% 0% 0% 0%)' }
              : { clipPath: 'inset(26% 12% 9% 12% round 3px)' }
          }
        >
          <div ref={imgRef} className="h-full w-full will-change-transform">
            <SmartImage
              src={ASSETS.aerea3d}
              alt={t.vista.manifesto.aerialTitle}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(74,60,53,0.18) 0%, rgba(74,60,53,0) 46%, rgba(74,60,53,0.62) 100%)',
            }}
          />
        </div>

        {/* Floating Editorial Glass Caption */}
        <div
          ref={captionRef}
          className={`absolute bottom-6 right-5 z-20 max-w-md border border-[#8A8074]/35 bg-[#DBD6CC]/92 p-5 text-left backdrop-blur-xl sm:bottom-10 sm:right-12 sm:p-6 ${
            reducedMotion ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A8074]">
            {t.vista.manifesto.aerialEyebrow}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#4A3C35]/88 sm:text-sm">
            {t.vista.manifesto.aerialCaption}
          </p>
        </div>
      </div>
    </section>
  );
}
