import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { SmoothScrollProvider, useSmoothScroll } from './context/SmoothScrollContext';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { VistaView } from './views/VistaView';
import { InterioresView } from './views/InterioresView';
import { ContactoView } from './views/ContactoView';
import { EASES, usePrefersReducedMotion } from './lib/motion';
import type { AppView } from './i18n/translations';

function DoralExperience() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('vista');
  const [modalOpen, setModalOpen] = useState(false);
  const { scrollToTop, refreshScroll } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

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
          <motion.div
            key={activeView}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reducedMotion ? 0.2 : 0.44, ease: EASES.editorialBezier }}
            className="w-full"
          >
            {activeView === 'vista' && (
              <VistaView preloaderDone={preloaderDone} onNavigate={handleSelectView} />
            )}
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
