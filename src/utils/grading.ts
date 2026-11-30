import { ANSWER_KEYS } from '../data/answerKeys';
import { QUESTIONS } from '../data/questions';
import {
  AnswersMap,
  IndicatorId,
  Question,
  QuestionType,
  StudentAnswer,
} from '../types/exam';

export const QUESTION_WEIGHTS: Record<QuestionType, number> = {
  pg_biasa: 2, // 9 * 2 = 18
  pg_kompleks: 3, // 9 * 3 = 27
  benar_salah: 3.5, // 8 * 3.5 = 28
  menjodohkan: 3, // 9 * 3 = 27
}; // Total = 100.0

export function isQuestionAnswered(
  question: Question,
  answer: StudentAnswer | undefined
): boolean {
  if (!answer) return false;
  switch (question.type) {
    case 'pg_biasa':
      return answer.type === 'pg_biasa' && answer.selectedKey !== null;
    case 'pg_kompleks':
      return answer.type === 'pg_kompleks' && answer.selectedKeys.length > 0;
    case 'benar_salah':
      return (
        answer.type === 'benar_salah' &&
        typeof answer.choices.P1 === 'boolean' &&
        typeof answer.choices.P2 === 'boolean' &&
        typeof answer.choices.P3 === 'boolean'
      );
    case 'menjodohkan': {
      if (answer.type !== 'menjodohkan') return false;
      const leftItems = question.matchingLeft ?? [];
      return (
        leftItems.length > 0 &&
        leftItems.every((item) => Boolean(answer.pairs[item.id]))
      );
    }
  }
}

export function isQuestionCorrect(
  question: Question,
  answer: StudentAnswer | undefined
): boolean {
  if (!isQuestionAnswered(question, answer) || !answer) return false;
  const key = ANSWER_KEYS[question.id];
  if (!key) return false;

  switch (key.type) {
    case 'pg_biasa':
      return answer.type === 'pg_biasa' && answer.selectedKey === key.correctKey;

    case 'pg_kompleks': {
      if (answer.type !== 'pg_kompleks') return false;
      const expected = [...key.correctKeys].sort();
      const actual = [...new Set(answer.selectedKeys)].sort();
      return (
        expected.length === actual.length &&
        expected.every((val, idx) => val === actual[idx])
      );
    }

    case 'benar_salah': {
      if (answer.type !== 'benar_salah') return false;
      return (
        answer.choices.P1 === key.correctMap.P1 &&
        answer.choices.P2 === key.correctMap.P2 &&
        answer.choices.P3 === key.correctMap.P3
      );
    }

    case 'menjodohkan': {
      if (answer.type !== 'menjodohkan') return false;
      const entries = Object.entries(key.correctPairs);
      return entries.every(([leftId, rightId]) => answer.pairs[leftId] === rightId);
    }
  }
}

export interface QuestionEvaluation {
  questionId: number;
  type: QuestionType;
  indicatorId: IndicatorId;
  answered: boolean;
  correct: boolean;
  pointsEarned: number;
  maxPoints: number;
}

export interface ExamEvaluationSummary {
  totalQuestions: number;
  answeredCount: number;
  unansweredCount: number;
  correctCount: number;
  wrongCount: number;
  finalScore: number; // 0 to 100
  maxPossibleScore: number; // 100
  byType: Record<
    QuestionType,
    { total: number; answered: number; correct: number; earned: number; max: number }
  >;
  byIndicator: Record<
    IndicatorId,
    { total: number; correct: number; answered: number }
  >;
  details: QuestionEvaluation[];
}

export function evaluateExam(answers: AnswersMap): ExamEvaluationSummary {
  const byType: ExamEvaluationSummary['byType'] = {
    pg_biasa: { total: 0, answered: 0, correct: 0, earned: 0, max: 0 },
    pg_kompleks: { total: 0, answered: 0, correct: 0, earned: 0, max: 0 },
    benar_salah: { total: 0, answered: 0, correct: 0, earned: 0, max: 0 },
    menjodohkan: { total: 0, answered: 0, correct: 0, earned: 0, max: 0 },
  };

  const byIndicator: ExamEvaluationSummary['byIndicator'] = {
    1: { total: 0, correct: 0, answered: 0 },
    2: { total: 0, correct: 0, answered: 0 },
    3: { total: 0, correct: 0, answered: 0 },
    4: { total: 0, correct: 0, answered: 0 },
    5: { total: 0, correct: 0, answered: 0 },
    6: { total: 0, correct: 0, answered: 0 },
    7: { total: 0, correct: 0, answered: 0 },
    8: { total: 0, correct: 0, answered: 0 },
    9: { total: 0, correct: 0, answered: 0 },
    10: { total: 0, correct: 0, answered: 0 },
    11: { total: 0, correct: 0, answered: 0 },
    12: { total: 0, correct: 0, answered: 0 },
  };

  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let totalEarned = 0;
  let totalMax = 0;

  const details: QuestionEvaluation[] = QUESTIONS.map((q) => {
    const ans = answers[q.id];
    const answered = isQuestionAnswered(q, ans);
    const correct = isQuestionCorrect(q, ans);
    const maxPoints = QUESTION_WEIGHTS[q.type];
    const pointsEarned = correct ? maxPoints : 0;

    if (answered) {
      answeredCount += 1;
      if (correct) correctCount += 1;
      else wrongCount += 1;
    }

    totalEarned += pointsEarned;
    totalMax += maxPoints;

    byType[q.type].total += 1;
    byType[q.type].max += maxPoints;
    if (answered) byType[q.type].answered += 1;
    if (correct) {
      byType[q.type].correct += 1;
      byType[q.type].earned += pointsEarned;
    }

    byIndicator[q.indicatorId].total += 1;
    if (answered) byIndicator[q.indicatorId].answered += 1;
    if (correct) byIndicator[q.indicatorId].correct += 1;

    return {
      questionId: q.id,
      type: q.type,
      indicatorId: q.indicatorId,
      answered,
      correct,
      pointsEarned,
      maxPoints,
    };
  });

  const finalScore = Math.round(totalEarned * 10) / 10;

  return {
    totalQuestions: QUESTIONS.length,
    answeredCount,
    unansweredCount: QUESTIONS.length - answeredCount,
    correctCount,
    wrongCount,
    finalScore,
    maxPossibleScore: Math.round(totalMax * 10) / 10,
    byType,
    byIndicator,
    details,
  };
}
