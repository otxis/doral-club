import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { AppView } from '../i18n/translations';
import { EASES } from '../lib/motion';

interface NavbarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  hidden?: boolean;
}

const VIEWS: AppView[] = ['vista', 'interiores', 'contacto'];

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
      className="pointer-events-none fixed inset-x-0 top-3.5 z-40 px-3 sm:top-5 sm:px-6"
    >
      <nav
        aria-label={t.nav.ariaMain}
        className={`pointer-events-auto mx-auto flex w-full max-w-3xl items-center justify-between gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-colors duration-500 sm:gap-4 sm:px-3.5 sm:py-2 ${
          isDarkSurface
            ? 'border-[#F7F3EC]/18 bg-[#0B3C44]/78 text-[#F7F3EC] shadow-[0_14px_40px_rgba(0,0,0,0.28)]'
            : 'border-[#1A1A18]/12 bg-[#F7F3EC]/86 text-[#1A1A18] shadow-[0_14px_40px_rgba(11,60,68,0.12)]'
        }`}
      >
        {/* Left Subtle Wordmark (compact monogram on <640px to guarantee zero clipping at 360-390px) */}
        <button
          type="button"
          onClick={() => onSelectView('vista')}
          className="group flex shrink-0 items-center gap-1.5 rounded-full px-1.5 py-1 text-left transition-opacity hover:opacity-80 sm:gap-2 sm:px-2.5 sm:py-1.5"
          aria-label={t.brand.name}
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#9E5A28]" />
          <span className="font-[var(--font-editorial)] text-sm font-semibold tracking-[0.04em] uppercase sm:hidden">
            ED
          </span>
          <span className="hidden font-[var(--font-editorial)] text-base font-semibold tracking-[0.06em] uppercase sm:inline">
            El Doral
          </span>
          <span
            className={`hidden text-[10px] uppercase tracking-[0.2em] md:inline ${
              isDarkSurface ? 'text-[#F7F3EC]/60' : 'text-[#1A1A18]/50'
            }`}
          >
            San Antero
          </span>
        </button>

        {/* Center 3 Views */}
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
                className={`relative shrink-0 rounded-full px-2.5 py-1.5 text-[10px] font-medium tracking-[0.08em] uppercase transition-colors sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em] ${
                  isActive
                    ? isDarkSurface
                      ? 'text-[#0B3C44]'
                      : 'text-[#F7F3EC]'
                    : isDarkSurface
                      ? 'text-[#F7F3EC]/78 hover:text-[#F7F3EC]'
                      : 'text-[#1A1A18]/72 hover:text-[#1A1A18]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className={`absolute inset-0 rounded-full ${
                      isDarkSurface ? 'bg-[#F7F3EC]' : 'bg-[#0B3C44]'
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
              ? 'border-[#F7F3EC]/18 bg-[#0E5A64]/45'
              : 'border-[#1A1A18]/12 bg-[#EFE9DD]/85'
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
                    ? 'bg-[#9E5A28] text-[#F7F3EC]'
                    : isDarkSurface
                      ? 'text-[#F7F3EC]/70 hover:text-[#F7F3EC]'
                      : 'text-[#1A1A18]/65 hover:text-[#1A1A18]'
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
