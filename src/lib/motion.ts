import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

const registeredCustomEases = new Set<string>();

try {
  gsap.registerPlugin(CustomEase);
  const curves: Record<string, string> = {
    doralInOut: '0.75,0,0.25,1',
    doralOut: '0.25,1,0.5,1',
    doralIn: '0.5,0,0.75,0',
    doralDiveIn: '0.6,0,0,1',
  };
  Object.entries(curves).forEach(([name, curve]) => {
    try {
      CustomEase.create(name, curve);
      registeredCustomEases.add(name);
    } catch {
      // Fallback handled by resolveEase
    }
  });
} catch {
  // Fallback handled by resolveEase
}

function resolveEase(customName: string, fallback: string): string {
  return registeredCustomEases.has(customName) ? customName : fallback;
}

export const EASES = {
  Out: resolveEase('doralOut', 'power3.out'),
  InOut: resolveEase('doralInOut', 'power3.inOut'),
  In: resolveEase('doralIn', 'power3.in'),
  diveIn: resolveEase('doralDiveIn', 'power4.inOut'),
  editorialBezier: [0.22, 1, 0.36, 1] as const,
  gtaDiveBezier: [0.6, 0, 0.08, 1] as const,
};

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export { gsap, ScrollTrigger, useGSAP };
