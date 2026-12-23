import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, usePrefersReducedMotion } from '../lib/motion';

interface SmoothScrollContextValue {
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollToTop: (immediate?: boolean) => void;
  refreshScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);
  const rafRefreshRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const isCoarseTouchOnly =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    // Native hardware momentum scrolling on touch phones/tablets & reduced-motion
    if (reducedMotion || isCoarseTouchOnly) {
      lenisRef.current = null;
      return () => {
        if (lockCountRef.current > 0) {
          document.documentElement.style.overflow = '';
          lockCountRef.current = 0;
        }
      };
    }

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
      touchMultiplier: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      infinite: false,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    if (lockCountRef.current > 0) {
      lenis.stop();
    }

    return () => {
      if (rafRefreshRef.current !== null) {
        cancelAnimationFrame(rafRefreshRef.current);
        rafRefreshRef.current = null;
      }
      gsap.ticker.remove(onTick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      if (lockCountRef.current > 0) {
        document.documentElement.style.overflow = '';
        lockCountRef.current = 0;
      }
    };
  }, [reducedMotion]);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    document.documentElement.style.overflow = 'hidden';
    lenisRef.current?.stop();
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
    }
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate, duration: immediate ? 0 : 1.25 });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const refreshScroll = useCallback(() => {
    if (rafRefreshRef.current !== null) {
      cancelAnimationFrame(rafRefreshRef.current);
    }
    rafRefreshRef.current = requestAnimationFrame(() => {
      rafRefreshRef.current = null;
      ScrollTrigger.refresh();
    });
  }, []);

  const value = useMemo(
    () => ({ lockScroll, unlockScroll, scrollToTop, refreshScroll }),
    [lockScroll, unlockScroll, scrollToTop, refreshScroll]
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
}
