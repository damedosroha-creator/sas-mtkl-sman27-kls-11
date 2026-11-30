import { QuestionExplanation } from '../types/exam';
import { EXPLANATIONS_PART_1 } from './explanationsPart1';
import { EXPLANATIONS_PART_2 } from './explanationsPart2';

export const EXPLANATIONS: Record<number, QuestionExplanation> = {
  ...EXPLANATIONS_PART_1,
  ...EXPLANATIONS_PART_2,
};
