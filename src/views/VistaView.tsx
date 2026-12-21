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
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.clearTimeout(refreshId);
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
