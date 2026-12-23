import { images, videos, docs } from 'virtual:doral-assets';

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function buildAssetUrl(folder: 'img' | 'video' | 'docs', filename: string): string {
  return `${BASE}assets/${folder}/${encodeURIComponent(filename)}`;
}

function matchFile(
  list: string[],
  patterns: string | string[],
  excludeTokens: string[] = []
): string | null {
  const needles = (Array.isArray(patterns) ? patterns : [patterns]).map((p) =>
    p.toLowerCase()
  );
  const excludes = excludeTokens.map((t) => t.toLowerCase());

  for (const needle of needles) {
    const found = list.find((file) => {
      const lower = file.toLowerCase();
      if (excludes.some((ex) => lower.includes(ex))) return false;
      return lower.includes(needle);
    });
    if (found) return found;
  }
  return null;
}

export function findImage(
  patterns: string | string[],
  excludeTokens: string[] = []
): string | null {
  // Always exclude the duplicate gas station render 4AEDAD02 per specification
  const found = matchFile(images, patterns, ['4aedad02', ...excludeTokens]);
  return found ? buildAssetUrl('img', found) : null;
}

export function findVideo(patterns: string | string[]): string | null {
  const found = matchFile(videos, patterns);
  return found ? buildAssetUrl('video', found) : null;
}

export function findDoc(extension = '.pdf'): { url: string; filename: string } | null {
  const found = matchFile(docs, extension);
  return found ? { url: buildAssetUrl('docs', found), filename: found } : null;
}

export const ASSETS = {
  logo: findImage(['logo.']),
  porteria: findImage('77C4AF45'),
  porteriaSunset: findImage('229a6d80'),
  aerea3d: findImage('98FEEA4B'),
  aerialGallery: {
    clubCore: findImage('98FEEA4B'),
    panoramicRoute90: findImage('00606bf9'),
    eastSports: findImage('1c8c3dc0'),
    westClub: findImage('a54a245e'),
  },
  masterplan: findImage('414b45b7') ?? findImage('IMG_1468'),
  masterplanLayers: {
    base: findImage('414b45b7') ?? findImage('IMG_1468'),
    stages: findImage('cc5ccdbe'),
    lots: findImage('0a453e0e'),
  },
  piscinaPrimary: findImage('415B321C'),
  piscinaSecondary: findImage('67DC74BF'),
  salonInterior: findImage('IMG_1463'),
  salonExterior: findImage('IMG_1466'),
  parqueInfantil: findImage('1885E27C'),
  estacionServicio: findImage('0C14E35F'),
  manifestoBeach: findImage('vert_playa'),
  locationMap: findImage(['p4 img13', 'mapa', 'ubicacion', 'location']),
  tipoA: {
    fachada: findImage('IMG_1479'),
    cocinaComedor: findImage('IMG_1481'),
    salaExterna: findImage('IMG_1480'),
    terrazaPiscina: findImage('IMG_1476'),
    habitacion: findImage('cuarto1'),
    bano: findImage('bano1'),
    planClean: findImage(['p10 img8', 'plano_a', 'plano tipo a']),
    planSheet: findImage(['page_10', 'p10']),
  },
  tipoA2: {
    fachada: findImage('IMG_1482'),
    dobleAltura: findImage('IMG_1478'),
    mezzanineTv: findImage('IMG_1477'),
    habitacion: findImage('cuarto2'),
    bano: findImage('bano2'),
    planLevel1: findImage(['p10 img8']),
    planLevel2: findImage(['p15 img7', 'plano_a2']),
    planSheet: findImage(['page_15']),
  },
  tipoB: {
    fachada: findImage('IMG_1483'),
    comedorSala: findImage('IMG_1485'),
    cocinaComedor: findImage('IMG_1486'),
    habitacion: findImage('cuarto3'),
    bano: findImage('bano3'),
    planClean: findImage(['p16 img7', 'plano_b', 'plano tipo b']),
    planSheet: findImage(['page_16']),
  },
  videos: {
    preloader: findVideo(['preloader', 'waves']),
    hero: findVideo(['hero']),
    interiores: findVideo(['interiores', 'interior']),
  },
  dossierPdf: findDoc('.pdf'),
} as const;
