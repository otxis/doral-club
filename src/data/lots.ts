export type BlockId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L'
  | 'M';

export const BLOCK_IDS: BlockId[] = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
];

export interface LotRecord {
  number: number;
  area: number;
  block: BlockId;
}

export interface BlockSummary {
  block: BlockId;
  lotNumbers: number[];
  lotCount: number;
  planArea: number;
}

export const TOTAL_LOTS = 147;
export const TOTAL_PLAN_AREA = 63545.68;

// Exact transcription from public/assets/docs/Cuadro_lotes_El_Doral_San_Antero.xlsx (Sheet: "Lotes")
export const LOTS_DATA: LotRecord[] = [
  { number: 1, area: 422, block: 'A' },
  { number: 2, area: 422, block: 'A' },
  { number: 3, area: 422, block: 'A' },
  { number: 4, area: 422, block: 'A' },
  { number: 5, area: 422, block: 'A' },
  { number: 6, area: 422, block: 'A' },
  { number: 7, area: 584, block: 'A' },
  { number: 8, area: 407, block: 'A' },
  { number: 9, area: 407, block: 'A' },
  { number: 10, area: 407, block: 'A' },
  { number: 11, area: 407, block: 'A' },
  { number: 12, area: 407, block: 'A' },
  { number: 13, area: 407, block: 'A' },
  { number: 14, area: 407, block: 'B' },
  { number: 15, area: 407, block: 'B' },
  { number: 16, area: 707, block: 'B' },
  { number: 17, area: 489, block: 'C' },
  { number: 18, area: 422, block: 'C' },
  { number: 19, area: 422, block: 'C' },
  { number: 20, area: 422, block: 'C' },
  { number: 21, area: 422, block: 'C' },
  { number: 22, area: 422, block: 'C' },
  { number: 23, area: 424, block: 'C' },
  { number: 24, area: 422, block: 'C' },
  { number: 25, area: 422, block: 'C' },
  { number: 26, area: 422, block: 'D' },
  { number: 27, area: 422, block: 'D' },
  { number: 28, area: 422, block: 'D' },
  { number: 29, area: 422, block: 'D' },
  { number: 30, area: 407, block: 'D' },
  { number: 31, area: 400, block: 'E' },
  { number: 32, area: 400, block: 'E' },
  { number: 33, area: 400, block: 'E' },
  { number: 34, area: 400, block: 'E' },
  { number: 35, area: 400, block: 'E' },
  { number: 36, area: 400, block: 'E' },
  { number: 37, area: 400, block: 'E' },
  { number: 38, area: 400, block: 'E' },
  { number: 39, area: 400, block: 'E' },
  { number: 40, area: 712, block: 'E' },
  { number: 41, area: 409, block: 'C' },
  { number: 42, area: 407, block: 'C' },
  { number: 43, area: 407, block: 'C' },
  { number: 44, area: 407, block: 'D' },
  { number: 45, area: 407, block: 'D' },
  { number: 46, area: 407, block: 'D' },
  { number: 47, area: 408, block: 'D' },
  { number: 48, area: 407, block: 'D' },
  { number: 49, area: 407, block: 'D' },
  { number: 50, area: 407, block: 'D' },
  { number: 51, area: 407, block: 'D' },
  { number: 52, area: 407, block: 'D' },
  { number: 53, area: 407, block: 'D' },
  { number: 54, area: 407, block: 'D' },
  { number: 55, area: 400, block: 'E' },
  { number: 56, area: 400, block: 'E' },
  { number: 57, area: 400, block: 'E' },
  { number: 58, area: 400, block: 'E' },
  { number: 59, area: 400, block: 'E' },
  { number: 60, area: 400, block: 'E' },
  { number: 61, area: 400, block: 'E' },
  { number: 62, area: 400, block: 'E' },
  { number: 63, area: 400, block: 'E' },
  { number: 64, area: 420, block: 'E' },
  { number: 65, area: 422, block: 'F' },
  { number: 66, area: 422, block: 'F' },
  { number: 67, area: 422, block: 'F' },
  { number: 68, area: 422, block: 'F' },
  { number: 69, area: 422, block: 'F' },
  { number: 70, area: 407, block: 'G' },
  { number: 71, area: 422, block: 'G' },
  { number: 72, area: 422, block: 'G' },
  { number: 73, area: 422, block: 'G' },
  { number: 74, area: 422, block: 'G' },
  { number: 75, area: 422, block: 'G' },
  { number: 76, area: 481, block: 'G' },
  { number: 77, area: 400, block: 'H' },
  { number: 78, area: 400, block: 'H' },
  { number: 79, area: 400, block: 'H' },
  { number: 80, area: 400, block: 'H' },
  { number: 81, area: 400, block: 'H' },
  { number: 82, area: 400, block: 'H' },
  { number: 83, area: 400, block: 'H' },
  { number: 84, area: 400, block: 'H' },
  { number: 85, area: 504, block: 'H' },
  { number: 86, area: 462, block: 'F' },
  { number: 87, area: 407, block: 'F' },
  { number: 88, area: 407, block: 'F' },
  { number: 89, area: 407, block: 'F' },
  { number: 90, area: 407, block: 'F' },
  { number: 91, area: 407, block: 'F' },
  { number: 92, area: 407, block: 'G' },
  { number: 93, area: 407, block: 'G' },
  { number: 94, area: 407, block: 'G' },
  { number: 95, area: 407, block: 'G' },
  { number: 96, area: 407, block: 'G' },
  { number: 97, area: 407, block: 'G' },
  { number: 98, area: 461, block: 'G' },
  { number: 99, area: 400, block: 'H' },
  { number: 100, area: 400, block: 'H' },
  { number: 101, area: 400, block: 'H' },
  { number: 102, area: 400, block: 'H' },
  { number: 103, area: 400, block: 'H' },
  { number: 104, area: 400, block: 'H' },
  { number: 105, area: 522, block: 'H' },
  { number: 106, area: 422, block: 'I' },
  { number: 107, area: 422, block: 'I' },
  { number: 108, area: 422, block: 'I' },
  { number: 109, area: 422, block: 'I' },
  { number: 110, area: 430, block: 'J' },
  { number: 111, area: 422, block: 'J' },
  { number: 112, area: 422, block: 'J' },
  { number: 113, area: 422, block: 'J' },
  { number: 114, area: 422, block: 'J' },
  { number: 115, area: 543, block: 'J' },
  { number: 116, area: 400, block: 'K' },
  { number: 117, area: 400, block: 'K' },
  { number: 118, area: 400, block: 'K' },
  { number: 119, area: 400, block: 'K' },
  { number: 120, area: 779, block: 'K' },
  { number: 121, area: 788, block: 'I' },
  { number: 122, area: 407, block: 'I' },
  { number: 123, area: 407, block: 'I' },
  { number: 124, area: 407, block: 'I' },
  { number: 125, area: 407, block: 'I' },
  { number: 126, area: 410, block: 'J' },
  { number: 127, area: 407, block: 'J' },
  { number: 128, area: 407, block: 'J' },
  { number: 129, area: 407, block: 'J' },
  { number: 130, area: 407, block: 'J' },
  { number: 131, area: 518, block: 'J' },
  { number: 132, area: 400, block: 'K' },
  { number: 133, area: 400, block: 'K' },
  { number: 134, area: 400, block: 'K' },
  { number: 135, area: 400, block: 'K' },
  { number: 136, area: 525, block: 'K' },
  { number: 137, area: 400, block: 'L' },
  { number: 138, area: 400, block: 'L' },
  { number: 139, area: 400, block: 'L' },
  { number: 140, area: 549, block: 'L' },
  { number: 141, area: 400, block: 'L' },
  { number: 142, area: 400, block: 'L' },
  { number: 143, area: 691, block: 'L' },
  { number: 144, area: 617, block: 'M' },
  { number: 145, area: 478, block: 'M' },
  { number: 146, area: 376, block: 'M' },
  { number: 147, area: 521, block: 'M' },
];

// Exact transcription from public/assets/docs/Cuadro_lotes_El_Doral_San_Antero.xlsx (Sheet: "Resumen manzanas")
export const BLOCK_SUMMARIES: BlockSummary[] = [
  {
    block: 'A',
    lotNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    lotCount: 13,
    planArea: 5563.03,
  },
  {
    block: 'B',
    lotNumbers: [14, 15, 16],
    lotCount: 3,
    planArea: 1522.28,
  },
  {
    block: 'C',
    lotNumbers: [17, 18, 19, 20, 21, 22, 23, 24, 25, 41, 42, 43],
    lotCount: 12,
    planArea: 5063.88,
  },
  {
    block: 'D',
    lotNumbers: [26, 27, 28, 29, 30, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54],
    lotCount: 16,
    planArea: 6661.51,
  },
  {
    block: 'E',
    lotNumbers: [
      31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 55, 56, 57, 58, 59, 60, 61, 62, 63,
      64,
    ],
    lotCount: 20,
    planArea: 8321.95,
  },
  {
    block: 'F',
    lotNumbers: [65, 66, 67, 68, 69, 86, 87, 88, 89, 90, 91],
    lotCount: 11,
    planArea: 4646.08,
  },
  {
    block: 'G',
    lotNumbers: [70, 71, 72, 73, 74, 75, 76, 92, 93, 94, 95, 96, 97, 98],
    lotCount: 14,
    planArea: 5962.49,
  },
  {
    block: 'H',
    lotNumbers: [
      77, 78, 79, 80, 81, 82, 83, 84, 85, 99, 100, 101, 102, 103, 104, 105,
    ],
    lotCount: 16,
    planArea: 6642.9,
  },
  {
    block: 'I',
    lotNumbers: [106, 107, 108, 109, 121, 122, 123, 124, 125],
    lotCount: 9,
    planArea: 4154.8,
  },
  {
    block: 'J',
    lotNumbers: [110, 111, 112, 113, 114, 115, 126, 127, 128, 129, 130, 131],
    lotCount: 12,
    planArea: 5268.53,
  },
  {
    block: 'K',
    lotNumbers: [116, 117, 118, 119, 120, 132, 133, 134, 135, 136],
    lotCount: 10,
    planArea: 4503.94,
  },
  {
    block: 'L',
    lotNumbers: [137, 138, 139, 140, 141, 142, 143],
    lotCount: 7,
    planArea: 3241.69,
  },
  {
    block: 'M',
    lotNumbers: [144, 145, 146, 147],
    lotCount: 4,
    planArea: 1992.6,
  },
];

export const BLOCK_SUMMARY_MAP: Record<BlockId, BlockSummary> = BLOCK_SUMMARIES.reduce(
  (acc, summary) => {
    acc[summary.block] = summary;
    return acc;
  },
  {} as Record<BlockId, BlockSummary>
);
