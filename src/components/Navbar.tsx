import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { AppView } from '../i18n/translations';
import { EASES } from '../lib/motion';

interface NavbarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  hidden?: boolean;
}

const VIEWS: AppView[] = ['vista', 'lotes', 'interiores', 'contacto'];

export function Navbar({ activeView, onSelectView, hidden = false }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const isDarkSurface = activeView === 'contacto';

  return (
    <motion.header
      initial={false}
      animate={{
        y: hidden ? -90 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.45, ease: EASES.editorialBezier }}
      className="pointer-events-none fixed inset-x-0 top-3.5 z-40 px-2 sm:top-5 sm:px-6"
    >
      <nav
        aria-label={t.nav.ariaMain}
        className={`doral-glass pointer-events-auto mx-auto flex w-full max-w-4xl items-center justify-between gap-1 rounded-full border px-1.5 py-1.5 transition-[background-color,border-color,color] duration-500 sm:gap-3 sm:px-3.5 sm:py-2 ${
          isDarkSurface
            ? 'border-[#DBD6CC]/20 bg-[#4A3C35]/84 text-[#DBD6CC] shadow-[0_14px_36px_rgba(74,60,53,0.42)]'
            : 'border-[#8A8074]/30 bg-[#DBD6CC]/90 text-[#4A3C35] shadow-[0_14px_36px_rgba(74,60,53,0.14)]'
        }`}
      >
        {/* Left Subtle Wordmark (dot only on <420px, ED monogram on 420–639px, full name on >=640px) */}
        <button
          type="button"
          onClick={() => onSelectView('vista')}
          className="group flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1 text-left transition-opacity hover:opacity-80 sm:gap-2 sm:px-2.5 sm:py-1.5"
          aria-label={t.brand.name}
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#8294A4]" />
          <span className="hidden font-[var(--font-editorial)] text-xs font-semibold tracking-[0.03em] uppercase min-[420px]:inline sm:hidden">
            ED
          </span>
          <span className="hidden font-[var(--font-editorial)] text-base font-semibold tracking-[0.06em] uppercase sm:inline">
            El Doral
          </span>
          <span
            className={`hidden text-[10px] uppercase tracking-[0.2em] md:inline ${
              isDarkSurface ? 'text-[#DBD6CC]/65' : 'text-[#4A3C35]/60'
            }`}
          >
            San Antero
          </span>
        </button>

        {/* Center 4 Views */}
        <div
          role="tablist"
          aria-label={t.nav.ariaMain}
          className="flex min-w-0 items-center gap-0.5 sm:gap-1"
        >
          {VIEWS.map((view) => {
            const isActive = activeView === view;
            const label = t.nav[view];

            return (
              <button
                key={view}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectView(view)}
                className={`relative shrink-0 rounded-full px-1.5 py-1.5 text-[9.5px] font-medium tracking-[0.03em] uppercase transition-colors min-[400px]:px-2 min-[400px]:text-[10px] sm:px-3.5 sm:py-2 sm:text-xs sm:tracking-[0.15em] ${
                  isActive
                    ? isDarkSurface
                      ? 'text-[#4A3C35]'
                      : 'text-[#DBD6CC]'
                    : isDarkSurface
                      ? 'text-[#DBD6CC]/80 hover:text-[#DBD6CC]'
                      : 'text-[#4A3C35]/76 hover:text-[#4A3C35]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className={`absolute inset-0 rounded-full ${
                      isDarkSurface ? 'bg-[#DBD6CC]' : 'bg-[#4A3C35]'
                    }`}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Language Toggle ES / EN */}
        <div
          role="group"
          aria-label="Language selector"
          className={`flex shrink-0 items-center rounded-full border p-0.5 text-[9px] font-semibold tracking-[0.1em] sm:text-[11px] sm:tracking-[0.14em] ${
            isDarkSurface
              ? 'border-[#DBD6CC]/20 bg-[#8A8074]/25'
              : 'border-[#8A8074]/30 bg-[#9EA3A6]/28'
          }`}
        >
          {(['es', 'en'] as const).map((code) => {
            const selected = lang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={selected}
                className={`rounded-full px-1.5 py-1 uppercase transition-colors sm:px-2.5 ${
                  selected
                    ? 'bg-[#8294A4] text-[#4A3C35]'
                    : isDarkSurface
                      ? 'text-[#DBD6CC]/72 hover:text-[#DBD6CC]'
                      : 'text-[#4A3C35]/72 hover:text-[#4A3C35]'
                }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}
