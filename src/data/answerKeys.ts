import { AnswerKey } from '../types/exam';

export const ANSWER_KEYS: Record<number, AnswerKey> = {
  // Pilihan Ganda Biasa (1 - 9)
  1: { type: 'pg_biasa', correctKey: 'A' },
  2: { type: 'pg_biasa', correctKey: 'D' },
  3: { type: 'pg_biasa', correctKey: 'C' },
  4: { type: 'pg_biasa', correctKey: 'D' },
  5: { type: 'pg_biasa', correctKey: 'C' },
  6: { type: 'pg_biasa', correctKey: 'B' },
  7: { type: 'pg_biasa', correctKey: 'A' },
  8: { type: 'pg_biasa', correctKey: 'B' },
  9: { type: 'pg_biasa', correctKey: 'B' },

  // Pilihan Ganda Kompleks (10 - 18)
  10: { type: 'pg_kompleks', correctKeys: ['A', 'C', 'E'] },
  11: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D'] },
  12: { type: 'pg_kompleks', correctKeys: ['A', 'C', 'D'] },
  13: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D', 'E'] },
  14: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D'] },
  15: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D', 'E'] },
  16: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D'] },
  17: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D', 'E'] },
  18: { type: 'pg_kompleks', correctKeys: ['A', 'B', 'D'] },

  // Benar / Salah (19 - 26)
  19: { type: 'benar_salah', correctMap: { P1: true, P2: true, P3: false } },
  20: { type: 'benar_salah', correctMap: { P1: true, P2: false, P3: true } },
  21: { type: 'benar_salah', correctMap: { P1: true, P2: false, P3: true } },
  22: { type: 'benar_salah', correctMap: { P1: true, P2: true, P3: false } },
  23: { type: 'benar_salah', correctMap: { P1: false, P2: true, P3: true } },
  24: { type: 'benar_salah', correctMap: { P1: true, P2: true, P3: false } },
  25: { type: 'benar_salah', correctMap: { P1: true, P2: true, P3: false } },
  26: { type: 'benar_salah', correctMap: { P1: true, P2: false, P3: true } },

  // Menjodohkan (27 - 35)
  27: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_4',
      L2: 'R_OPT_2',
      L3: 'R_OPT_1',
      L4: 'R_OPT_3',
    },
  },
  28: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_3',
      L2: 'R_OPT_1',
      L3: 'R_OPT_4',
      L4: 'R_OPT_2',
    },
  },
  29: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_4',
      L2: 'R_OPT_2',
      L3: 'R_OPT_1',
      L4: 'R_OPT_3',
    },
  },
  30: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_3',
      L2: 'R_OPT_4',
      L3: 'R_OPT_1',
      L4: 'R_OPT_2',
    },
  },
  31: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_3',
      L2: 'R_OPT_1',
      L3: 'R_OPT_4',
      L4: 'R_OPT_2',
    },
  },
  32: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_3',
      L2: 'R_OPT_1',
      L3: 'R_OPT_4',
      L4: 'R_OPT_2',
    },
  },
  33: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_4',
      L2: 'R_OPT_2',
      L3: 'R_OPT_1',
      L4: 'R_OPT_3',
    },
  },
  34: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_2',
      L2: 'R_OPT_4',
      L3: 'R_OPT_1',
      L4: 'R_OPT_3',
    },
  },
  35: {
    type: 'menjodohkan',
    correctPairs: {
      L1: 'R_OPT_2',
      L2: 'R_OPT_4',
      L3: 'R_OPT_1',
      L4: 'R_OPT_3',
    },
  },
};
