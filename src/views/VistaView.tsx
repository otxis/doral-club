import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../lib/motion';
import { ScrollTelemetry } from '../components/ScrollTelemetry';
import { HeroSection } from '../components/vista/HeroSection';
import { AerialManifestoSection } from '../components/vista/AerialManifestoSection';
import { StatsBandSection } from '../components/vista/StatsBandSection';
import { CommercialSection } from '../components/vista/CommercialSection';
import { MasterplanSection } from '../components/vista/MasterplanSection';
import { LocationSection } from '../components/vista/LocationSection';
import { AmenitiesSection } from '../components/vista/AmenitiesSection';
import type { AppView } from '../i18n/translations';

interface VistaViewProps {
  preloaderDone: boolean;
  onNavigate: (view: AppView) => void;
}

export function VistaView({ preloaderDone, onNavigate }: VistaViewProps) {
  const vistaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = vistaRef.current;
    if (!root) return;

    let isMounted = true;
    let refreshTimer: number | null = null;

    const scheduleRefresh = (delay = 160) => {
      if (!isMounted) return;
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        refreshTimer = null;
        if (isMounted) {
          ScrollTrigger.refresh();
        }
      }, delay);
    };

    scheduleRefresh(180);

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => {
      if (isMounted) scheduleRefresh(80);
    });

    const onImgLoad = () => scheduleRefresh(180);
    const pendingImgs = Array.from(root.querySelectorAll<HTMLImageElement>('img')).filter(
      (img) => !img.complete && img.loading !== 'lazy'
    );
    pendingImgs.forEach((img) => img.addEventListener('load', onImgLoad, { once: true }));

    return () => {
      isMounted = false;
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      pendingImgs.forEach((img) => img.removeEventListener('load', onImgLoad));
    };
  }, [preloaderDone]);

  return (
    <div ref={vistaRef} className="relative w-full">
      <ScrollTelemetry scopeRef={vistaRef} />
      <HeroSection preloaderDone={preloaderDone} onNavigate={onNavigate} />
      <AerialManifestoSection />
      <StatsBandSection />
      <CommercialSection />
      <MasterplanSection />
      <LocationSection />
      <AmenitiesSection onNavigate={onNavigate} />
    </div>
  );
}
