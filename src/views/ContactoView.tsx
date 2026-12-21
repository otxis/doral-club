import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Download, FileText, MapPin, PhoneCall } from 'lucide-react';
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
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-clip bg-[#0B3C44] px-5 pb-12 pt-28 text-[#F7F3EC] sm:px-10 sm:pt-36 lg:px-16">
      {/* Subtle Marine Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_80%_18%,rgba(14,90,100,0.48)_0%,rgba(11,60,68,0)_68%),radial-gradient(ellipse_60%_50%_at_15%_85%,rgba(158,90,40,0.12)_0%,rgba(11,60,68,0)_70%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#F7F3EC]/16 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E5A28]">
              {t.contacto.eyebrow}
            </p>
            <MaskLines
              as="h1"
              immediate
              ready
              lines={t.contacto.titleLines}
              className="font-[var(--font-editorial)] text-[clamp(2.4rem,5.2vw,4.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#F7F3EC]"
              lineClassName="last:italic last:text-[#F7F3EC]/85"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.8] text-[#F7F3EC]/76 sm:text-[15px]">
              {t.contacto.lead}
            </p>
          </div>
        </div>

        {/* 4 Clean Editorial Information Blocks */}
        <div className="grid grid-cols-1 divide-y divide-[#F7F3EC]/14 md:grid-cols-2 md:divide-y-0">
          {/* 01 · Ubicación */}
          <article className="flex flex-col justify-between py-10 md:border-b md:border-r md:border-[#F7F3EC]/14 md:pr-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.location.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#F7F3EC]/35 tabular-nums">
                  {blocks.location.index}
                </span>
              </div>

              <p className="mt-5 font-[var(--font-editorial)] text-2xl font-normal leading-snug text-[#F7F3EC] sm:text-3xl">
                {blocks.location.primary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EC]/78">
                {blocks.location.secondary}
              </p>
            </div>

            <p className="mt-6 border-t border-[#F7F3EC]/10 pt-4 text-xs italic text-[#F7F3EC]/54">
              {blocks.location.placeholder}
            </p>
          </article>

          {/* 02 · Horarios de Sala de Ventas */}
          <article className="flex flex-col justify-between py-10 md:border-b md:border-[#F7F3EC]/14 md:pl-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.hours.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#F7F3EC]/35 tabular-nums">
                  {blocks.hours.index}
                </span>
              </div>

              <dl className="mt-6 divide-y divide-[#F7F3EC]/10">
                {blocks.hours.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F3EC]/88">
                      {row.label}
                    </dt>
                    <dd className="text-xs text-[#F7F3EC]/68 sm:text-right sm:text-sm">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-6 border-t border-[#F7F3EC]/10 pt-4 text-xs italic text-[#F7F3EC]/54">
              {blocks.hours.placeholder}
            </p>
          </article>

          {/* 03 · Líneas de Atención */}
          <article className="flex flex-col justify-between py-10 md:border-r md:border-[#F7F3EC]/14 md:pr-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                  <PhoneCall className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.lines.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#F7F3EC]/35 tabular-nums">
                  {blocks.lines.index}
                </span>
              </div>

              <dl className="mt-6 divide-y divide-[#F7F3EC]/10">
                {blocks.lines.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F3EC]/88">
                      {row.label}
                    </dt>
                    <dd className="text-xs text-[#F7F3EC]/68 sm:text-right sm:text-sm">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-6 border-t border-[#F7F3EC]/10 pt-4 text-xs italic text-[#F7F3EC]/54">
              {blocks.lines.placeholder}
            </p>
          </article>

          {/* 04 · Descarga de Dossier PDF (public/assets/docs/) */}
          <article className="flex flex-col justify-between py-10 md:pl-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E5A28]">
                  <FileText className="h-4 w-4" strokeWidth={1.5} />
                  <span>{blocks.dossier.title}</span>
                </span>
                <span className="font-[var(--font-editorial)] text-2xl font-light text-[#F7F3EC]/35 tabular-nums">
                  {blocks.dossier.index}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#F7F3EC]/80">
                {blocks.dossier.description}
              </p>

              <div className="mt-7">
                {dossier ? (
                  <a
                    href={dossier.url}
                    download={dossier.filename}
                    className="group inline-flex items-center gap-3 rounded-full border border-[#F7F3EC]/35 bg-[#F7F3EC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B3C44] transition-all duration-300 hover:border-[#9E5A28] hover:bg-[#9E5A28] hover:text-[#F7F3EC]"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    <span>{blocks.dossier.downloadReadyCta}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowDossierNote((prev) => !prev)}
                    className="group inline-flex items-center gap-3 rounded-full border border-[#9E5A28]/70 bg-[#0E5A64]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F3EC] transition-all duration-300 hover:border-[#9E5A28] hover:bg-[#9E5A28]"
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
                      className="mt-3 border-l-2 border-[#9E5A28] pl-3 text-xs leading-relaxed text-[#F7F3EC]/82"
                    >
                      {blocks.dossier.preparingToast}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-6 border-t border-[#F7F3EC]/10 pt-4 text-xs italic text-[#F7F3EC]/54">
              {dossier ? dossier.filename : blocks.dossier.preparingNote}
            </p>
          </article>
        </div>
      </div>

      {/* Editorial Brand Colophon (logo.webp blended seamlessly on warm sand medallion) */}
      <footer className="relative z-10 mx-auto mt-14 w-full max-w-6xl border-t border-[#F7F3EC]/16 pt-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            {ASSETS.logo && (
              <div className="rounded-sm bg-[#FAF6EE] px-4 py-2.5 shadow-sm">
                <img
                  src={ASSETS.logo}
                  alt={t.brand.name}
                  loading="lazy"
                  className="h-12 w-auto object-contain mix-blend-multiply"
                />
              </div>
            )}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F3EC]">
                {t.brand.name}
              </p>
              <p className="mt-1 text-xs text-[#F7F3EC]/62">{t.brand.region}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('vista')}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EC]/85 transition-colors hover:text-[#9E5A28]"
          >
            <span>{t.contacto.colophon.backToOverview}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-8 max-w-4xl text-[11px] leading-relaxed text-[#F7F3EC]/45">
          {t.contacto.colophon.disclaimer}
        </p>
      </footer>
    </section>
  );
}
