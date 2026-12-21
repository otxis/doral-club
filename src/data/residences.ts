import { ASSETS } from '../lib/assets';
import type { TranslationSchema } from '../i18n/translations';

export type ResidenceId = 'tipoA' | 'tipoA2' | 'tipoB';

export interface ResidencePhoto {
  id: string;
  src: string | null;
  title: string;
  caption: string;
}

export interface ResidencePlanOption {
  id: string;
  label: string;
  src: string | null;
}

export interface ResidenceModel {
  id: ResidenceId;
  code: string;
  name: string;
  levels: string;
  tagline: string;
  summary: string;
  specs: string[];
  program: string[];
  cover: string | null;
  photos: ResidencePhoto[];
  plans: ResidencePlanOption[];
}

export function getResidences(t: TranslationSchema): ResidenceModel[] {
  const r = t.interiores.residences;

  return [
    {
      id: 'tipoA',
      code: r.tipoA.code,
      name: r.tipoA.name,
      levels: r.tipoA.levels,
      tagline: r.tipoA.tagline,
      summary: r.tipoA.summary,
      specs: r.tipoA.specs,
      program: r.tipoA.program,
      cover: ASSETS.tipoA.fachada,
      photos: [
        {
          id: 'a-fachada',
          src: ASSETS.tipoA.fachada,
          title: r.tipoA.photos.fachada.title,
          caption: r.tipoA.photos.fachada.caption,
        },
        {
          id: 'a-cocina',
          src: ASSETS.tipoA.cocinaComedor,
          title: r.tipoA.photos.cocinaComedor.title,
          caption: r.tipoA.photos.cocinaComedor.caption,
        },
        {
          id: 'a-terraza',
          src: ASSETS.tipoA.salaExterna,
          title: r.tipoA.photos.salaExterna.title,
          caption: r.tipoA.photos.salaExterna.caption,
        },
        {
          id: 'a-piscina',
          src: ASSETS.tipoA.terrazaPiscina,
          title: r.tipoA.photos.terrazaPiscina.title,
          caption: r.tipoA.photos.terrazaPiscina.caption,
        },
        {
          id: 'a-habitacion',
          src: ASSETS.tipoA.habitacion,
          title: r.tipoA.photos.habitacion.title,
          caption: r.tipoA.photos.habitacion.caption,
        },
        {
          id: 'a-bano',
          src: ASSETS.tipoA.bano,
          title: r.tipoA.photos.bano.title,
          caption: r.tipoA.photos.bano.caption,
        },
      ],
      plans: [
        { id: 'a-clean', label: r.tipoA.plans.clean, src: ASSETS.tipoA.planClean },
        { id: 'a-sheet', label: r.tipoA.plans.sheet, src: ASSETS.tipoA.planSheet },
      ].filter((p) => p.src !== null),
    },
    {
      id: 'tipoA2',
      code: r.tipoA2.code,
      name: r.tipoA2.name,
      levels: r.tipoA2.levels,
      tagline: r.tipoA2.tagline,
      summary: r.tipoA2.summary,
      specs: r.tipoA2.specs,
      program: r.tipoA2.program,
      cover: ASSETS.tipoA2.fachada,
      photos: [
        {
          id: 'a2-fachada',
          src: ASSETS.tipoA2.fachada,
          title: r.tipoA2.photos.fachada.title,
          caption: r.tipoA2.photos.fachada.caption,
        },
        {
          id: 'a2-doble-altura',
          src: ASSETS.tipoA2.dobleAltura,
          title: r.tipoA2.photos.dobleAltura.title,
          caption: r.tipoA2.photos.dobleAltura.caption,
        },
        {
          id: 'a2-mezzanine',
          src: ASSETS.tipoA2.mezzanineTv,
          title: r.tipoA2.photos.mezzanineTv.title,
          caption: r.tipoA2.photos.mezzanineTv.caption,
        },
        {
          id: 'a2-habitacion',
          src: ASSETS.tipoA2.habitacion,
          title: r.tipoA2.photos.habitacion.title,
          caption: r.tipoA2.photos.habitacion.caption,
        },
        {
          id: 'a2-bano',
          src: ASSETS.tipoA2.bano,
          title: r.tipoA2.photos.bano.title,
          caption: r.tipoA2.photos.bano.caption,
        },
      ],
      plans: [
        { id: 'a2-sheet', label: r.tipoA2.plans.sheet, src: ASSETS.tipoA2.planSheet },
        { id: 'a2-lvl1', label: r.tipoA2.plans.level1, src: ASSETS.tipoA2.planLevel1 },
        { id: 'a2-lvl2', label: r.tipoA2.plans.level2, src: ASSETS.tipoA2.planLevel2 },
      ].filter((p) => p.src !== null),
    },
    {
      id: 'tipoB',
      code: r.tipoB.code,
      name: r.tipoB.name,
      levels: r.tipoB.levels,
      tagline: r.tipoB.tagline,
      summary: r.tipoB.summary,
      specs: r.tipoB.specs,
      program: r.tipoB.program,
      cover: ASSETS.tipoB.fachada,
      photos: [
        {
          id: 'b-fachada',
          src: ASSETS.tipoB.fachada,
          title: r.tipoB.photos.fachada.title,
          caption: r.tipoB.photos.fachada.caption,
        },
        {
          id: 'b-comedor-sala',
          src: ASSETS.tipoB.comedorSala,
          title: r.tipoB.photos.comedorSala.title,
          caption: r.tipoB.photos.comedorSala.caption,
        },
        {
          id: 'b-cocina',
          src: ASSETS.tipoB.cocinaComedor,
          title: r.tipoB.photos.cocinaComedor.title,
          caption: r.tipoB.photos.cocinaComedor.caption,
        },
        {
          id: 'b-habitacion',
          src: ASSETS.tipoB.habitacion,
          title: r.tipoB.photos.habitacion.title,
          caption: r.tipoB.photos.habitacion.caption,
        },
        {
          id: 'b-bano',
          src: ASSETS.tipoB.bano,
          title: r.tipoB.photos.bano.title,
          caption: r.tipoB.photos.bano.caption,
        },
      ],
      plans: [
        { id: 'b-clean', label: r.tipoB.plans.clean, src: ASSETS.tipoB.planClean },
        { id: 'b-sheet', label: r.tipoB.plans.sheet, src: ASSETS.tipoB.planSheet },
      ].filter((p) => p.src !== null),
    },
  ];
}
