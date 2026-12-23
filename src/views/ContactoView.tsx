import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Download,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { ASSETS } from '../lib/assets';
import { EASES } from '../lib/motion';
import { useLanguage } from '../context/LanguageContext';
import { MaskLines } from '../components/ui/MaskReveal';
import type { AppView } from '../i18n/translations';

interface ContactoViewProps {
  onNavigate: (view: AppView) => void;
}

export function ContactoView({ onNavigate }: ContactoViewProps) {
  const { t } = useLanguage();
  const [showDossierNote, setShowDossierNote] = useState(false);
  const { blocks } = t.contacto;
  const dossier = ASSETS.dossierPdf;

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-clip bg-[#4A3C35] px-5 pb-12 pt-28 text-[#DBD6CC] sm:px-10 sm:pt-36 lg:px-16">
      {/* Subtle SW Daphne & Studio Clay Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_80%_18%,rgba(130,148,164,0.22)_0%,rgba(74,60,53,0)_68%),radial-gradient(ellipse_60%_50%_at_15%_85%,rgba(138,128,116,0.18)_0%,rgba(74,60,53,0)_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#9EA3A6]/24 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8294A4]">
              {t.contacto.eyebrow}
            </p>
            <MaskLines
              as="h1"
              immediate
              ready
              lines={t.contacto.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.4rem,5.2vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#DBD6CC]"
              lineClassName="last:italic last:text-[#DBD6CC]/85"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.8] text-[#DBD6CC]/80 sm:text-[15px]">
              {t.contacto.lead}
            </p>
          </div>
        </div>

        {/* 4 Clean Editorial Information Blocks */}
        <div className="grid grid-cols-1 divide-y divide-[#9EA3A6]/22 md:grid-cols-2 md:divide-y-0">
          {/* 01 · Ubicación */}
          <article className="flex flex-col justify-between py-10 md:border-b md:border-r md:border-[#9EA3A6]/22 md:pr-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8294A4]">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.location.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#9EA3A6]/55 tabular-nums">
                  {blocks.location.index}
                </span>
              </div>

              <p className="mt-5 font-[var(--font-editorial)] text-2xl font-normal leading-snug text-[#DBD6CC] sm:text-3xl">
                {blocks.location.primary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#DBD6CC]/82">
                {blocks.location.secondary}
              </p>
            </div>

            <p className="mt-6 border-t border-[#9EA3A6]/18 pt-4 text-xs text-[#9EA3A6]">
              {blocks.location.note}
            </p>
          </article>

          {/* 02 · Horarios de Sala de Ventas */}
          <article className="flex flex-col justify-between py-10 md:border-b md:border-[#9EA3A6]/22 md:pl-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8294A4]">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.hours.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#9EA3A6]/55 tabular-nums">
                  {blocks.hours.index}
                </span>
              </div>

              <dl className="mt-6 divide-y divide-[#9EA3A6]/18">
                {blocks.hours.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DBD6CC]/92">
                      {row.label}
                    </dt>
                    <dd className="font-[var(--font-editorial)] text-xl font-normal text-[#DBD6CC] sm:text-right sm:text-2xl">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-6 border-t border-[#9EA3A6]/18 pt-4 text-xs text-[#9EA3A6]">
              {blocks.hours.note}
            </p>
          </article>

          {/* 03 · Dirección Comercial — Gina Bustillo (Interactive Tel, WhatsApp & Email) */}
          <article className="flex flex-col justify-between py-10 md:border-r md:border-[#9EA3A6]/22 md:pr-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8294A4]">
                  <PhoneCall className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.lines.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#9EA3A6]/55 tabular-nums">
                  {blocks.lines.index}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9EA3A6]">
                  {blocks.lines.advisorRole}
                </p>
                <p className="mt-1 font-[var(--font-editorial)] text-3xl font-normal text-[#DBD6CC] sm:text-4xl">
                  {blocks.lines.advisorName}
                </p>
              </div>

              <dl className="mt-6 divide-y divide-[#9EA3A6]/18 border-t border-[#9EA3A6]/18">
                <div className="flex flex-col justify-between gap-1.5 py-3.5 sm:flex-row sm:items-center">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9EA3A6]">
                    {blocks.lines.phoneLabel}
                  </dt>
                  <dd>
                    <a
                      href={blocks.lines.phoneHref}
                      className="inline-flex items-center gap-2 text-base font-medium tracking-wide text-[#DBD6CC] transition-colors hover:text-[#8294A4] tabular-nums"
                    >
                      <span>{blocks.lines.phoneDisplay}</span>
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col justify-between gap-1.5 py-3.5 sm:flex-row sm:items-center">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9EA3A6]">
                    {blocks.lines.emailLabel}
                  </dt>
                  <dd>
                    <a
                      href={blocks.lines.emailHref}
                      className="inline-flex items-center gap-2 break-all text-sm font-medium text-[#DBD6CC] underline decoration-[#8A8074] underline-offset-4 transition-colors hover:text-[#8294A4] hover:decoration-[#8294A4]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#8294A4]" strokeWidth={1.5} />
                      <span>{blocks.lines.emailDisplay}</span>
                    </a>
                  </dd>
                </div>
              </dl>

              {/* Direct WhatsApp Interactive Button */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={blocks.lines.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#8294A4] bg-[#8294A4] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#4A3C35] transition-colors duration-300 hover:border-[#DBD6CC] hover:bg-[#DBD6CC] hover:text-[#4A3C35]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.lines.whatsappCta}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>

            <p className="mt-6 border-t border-[#9EA3A6]/18 pt-4 text-xs text-[#9EA3A6]">
              {blocks.lines.note}
            </p>
          </article>

          {/* 04 · Descarga de Dossier PDF (public/assets/docs/) */}
          <article className="flex flex-col justify-between py-10 md:pl-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8294A4]">
                  <FileText className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.dossier.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#9EA3A6]/55 tabular-nums">
                  {blocks.dossier.index}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#DBD6CC]/82">
                {blocks.dossier.description}
              </p>

              <div className="mt-7">
                {dossier ? (
                  <a
                    href={dossier.url}
                    download={dossier.filename}
                    className="group inline-flex items-center gap-3 rounded-full border border-[#DBD6CC]/40 bg-[#DBD6CC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#4A3C35] transition-colors duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>{blocks.dossier.downloadReadyCta}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowDossierNote((prev) => !prev)}
                    className="group inline-flex items-center gap-3 rounded-full border border-[#8294A4]/75 bg-[#8294A4]/18 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DBD6CC] transition-colors duration-300 hover:border-[#8294A4] hover:bg-[#8294A4] hover:text-[#4A3C35]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>{blocks.dossier.preparingCta}</span>
                  </button>
                )}

                <AnimatePresence>
                  {!dossier && showDossierNote && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.25, ease: EASES.editorialBezier }}
                      className="mt-3 border-l-2 border-[#8294A4] pl-3 text-xs leading-relaxed text-[#DBD6CC]/84"
                    >
                      {blocks.dossier.preparingToast}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-6 border-t border-[#9EA3A6]/18 pt-4 text-xs text-[#9EA3A6]">
              {dossier ? dossier.filename : blocks.dossier.preparingNote}
            </p>
          </article>
        </div>
      </div>

      {/* Editorial Brand Colophon (logo.webp blended seamlessly on SW Draft of Mist medallion) */}
      <footer className="relative z-10 mx-auto mt-14 w-full max-w-6xl border-t border-[#9EA3A6]/24 pt-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            {ASSETS.logo && (
              <div className="rounded-sm border border-[#8A8074]/35 bg-[#DBD6CC] px-4 py-2.5 shadow-[0_8px_24px_rgba(74,60,53,0.3)]">
                <img
                  src={ASSETS.logo}
                  alt={t.brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain mix-blend-multiply"
                />
              </div>
            )}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DBD6CC]">
                {t.brand.name}
              </p>
              <p className="mt-1 text-xs text-[#9EA3A6]">{t.brand.region}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('vista')}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DBD6CC]/88 transition-colors hover:text-[#8294A4]"
          >
            <span>{t.contacto.colophon.backToOverview}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-8 max-w-4xl text-[11px] leading-relaxed text-[#9EA3A6]/80">
          {t.contacto.colophon.disclaimer}
        </p>
      </footer>
    </section>
  );
}
