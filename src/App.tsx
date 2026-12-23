import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SmoothScrollProvider, useSmoothScroll } from './context/SmoothScrollContext';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { VistaView } from './views/VistaView';
import { LotesView } from './views/LotesView';
import { InterioresView } from './views/InterioresView';
import { ContactoView } from './views/ContactoView';
import { EASES, usePrefersReducedMotion } from './lib/motion';
import type { AppView } from './i18n/translations';

function DoralExperience() {
  const { t } = useLanguage();
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('vista');
  const [modalOpen, setModalOpen] = useState(false);
  const { scrollToTop, refreshScroll } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
    scrollToTop(true);
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      scrollToTop(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeView, scrollToTop]);

  const handleSelectView = useCallback(
    (nextView: AppView) => {
      if (nextView === activeView) {
        scrollToTop(false);
        return;
      }
      setModalOpen(false);
      setActiveView(nextView);
      window.scrollTo(0, 0);
      scrollToTop(true);
    },
    [activeView, scrollToTop]
  );

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    refreshScroll();
  }, [refreshScroll]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#4A3C35] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-[#DBD6CC]"
      >
        {t.nav.skipToContent}
      </a>

      <Preloader onComplete={handlePreloaderComplete} />

      <Navbar
        activeView={activeView}
        onSelectView={handleSelectView}
        hidden={!preloaderDone || modalOpen}
      />

      <main id="main-content" className="relative min-h-[100dvh] w-full">
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            window.scrollTo(0, 0);
            scrollToTop(true);
            refreshScroll();
          }}
        >
          {/* Opacity-only transition prevents ancestor CSS transform from breaking ScrollTrigger pinning & fixed elements */}
          <motion.div
            key={activeView}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.18 : 0.36, ease: EASES.editorialBezier }}
            className="w-full"
          >
            {activeView === 'vista' && (
              <VistaView preloaderDone={preloaderDone} onNavigate={handleSelectView} />
            )}
            {activeView === 'lotes' && <LotesView onNavigate={handleSelectView} />}
            {activeView === 'interiores' && (
              <InterioresView onModalStateChange={setModalOpen} />
            )}
            {activeView === 'contacto' && (
              <ContactoView onNavigate={handleSelectView} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <DoralExperience />
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}

export default App;
