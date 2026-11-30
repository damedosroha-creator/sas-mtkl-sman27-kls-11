import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { ANSWER_KEYS } from '../data/answerKeys';
import { EXPLANATIONS } from '../data/explanations';
import { INDICATORS } from '../data/indicators';
import { evaluateExam, QUESTION_WEIGHTS } from './grading';
import { mathToIndonesianSpeech } from './mathSpeech';
import { validateTeacherPassword } from './teacherAuth';
import { AnswersMap } from '../types/exam';

test('exact 35 questions with required type distribution (9, 9, 8, 9)', () => {
  assert.equal(QUESTIONS.length, 35);
  const counts = {
    pg_biasa: QUESTIONS.filter((q) => q.type === 'pg_biasa').length,
    pg_kompleks: QUESTIONS.filter((q) => q.type === 'pg_kompleks').length,
    benar_salah: QUESTIONS.filter((q) => q.type === 'benar_salah').length,
    menjodohkan: QUESTIONS.filter((q) => q.type === 'menjodohkan').length,
  };
  assert.deepEqual(counts, {
    pg_biasa: 9,
    pg_kompleks: 9,
    benar_salah: 8,
    menjodohkan: 9,
  });
});

test('all 12 indicators from kisi-kisi are covered and every question has valid key and explanation', () => {
  const coveredIndicators = new Set(QUESTIONS.map((q) => q.indicatorId));
  assert.equal(coveredIndicators.size, 12);
  for (let id = 1; id <= 12; id++) {
    assert.ok(INDICATORS[id as keyof typeof INDICATORS]);
    assert.ok(coveredIndicators.has(id as keyof typeof INDICATORS));
  }

  for (const q of QUESTIONS) {
    const key = ANSWER_KEYS[q.id];
    assert.ok(key, `Missing answer key for Q${q.id}`);
    assert.equal(key.type, q.type, `Mismatched key type for Q${q.id}`);

    const exp = EXPLANATIONS[q.id];
    assert.ok(exp, `Missing explanation for Q${q.id}`);
    assert.ok(exp.konsepDasar.length > 10);
    assert.ok(exp.landasanTeoretis.length > 10);
    assert.ok(exp.rumusPenting.length >= 1);
    assert.ok(exp.diketahui.length >= 1);
    assert.ok(exp.ditanyakan.length > 5);
    assert.ok(exp.langkahPenyelesaian.length >= 3);
    assert.ok(exp.hasilAkhir.length > 1);
    assert.ok(exp.analisisJawaban.length >= 3);
    assert.ok(exp.highlights.rumusUtama.length > 3);

    if (q.type === 'pg_biasa') {
      assert.equal(q.options?.length, 5);
    } else if (q.type === 'pg_kompleks') {
      assert.equal(q.options?.length, 5);
      assert.ok(key.type === 'pg_kompleks' && key.correctKeys.length >= 2);
    } else if (q.type === 'benar_salah') {
      assert.equal(q.statements?.length, 3);
    } else if (q.type === 'menjodohkan') {
      assert.equal(q.matchingLeft?.length, 4);
      assert.ok((q.matchingRightOptions?.length ?? 0) >= 4);
    }
  }
});

test('weights sum to exactly 100 and grading gives full 100 for perfect answers', () => {
  const perfectAnswers: AnswersMap = {};
  for (const q of QUESTIONS) {
    const key = ANSWER_KEYS[q.id];
    if (key.type === 'pg_biasa') {
      perfectAnswers[q.id] = { type: 'pg_biasa', selectedKey: key.correctKey };
    } else if (key.type === 'pg_kompleks') {
      perfectAnswers[q.id] = { type: 'pg_kompleks', selectedKeys: [...key.correctKeys] };
    } else if (key.type === 'benar_salah') {
      perfectAnswers[q.id] = { type: 'benar_salah', choices: { ...key.correctMap } };
    } else if (key.type === 'menjodohkan') {
      perfectAnswers[q.id] = { type: 'menjodohkan', pairs: { ...key.correctPairs } };
    }
  }

  const summary = evaluateExam(perfectAnswers);
  assert.equal(summary.maxPossibleScore, 100);
  assert.equal(summary.finalScore, 100);
  assert.equal(summary.correctCount, 35);
  assert.equal(summary.wrongCount, 0);
  assert.equal(summary.unansweredCount, 0);
});

test('no partial credit for pg_kompleks, benar_salah, or menjodohkan', () => {
  const partialAnswers: AnswersMap = {
    10: { type: 'pg_kompleks', selectedKeys: ['A', 'C'] }, // missing E
    19: { type: 'benar_salah', choices: { P1: true, P2: true, P3: true } }, // P3 wrong
    27: {
      type: 'menjodohkan',
      pairs: { L1: 'R_OPT_4', L2: 'R_OPT_2', L3: 'R_OPT_1', L4: 'R_OPT_5' }, // L4 wrong
    },
    1: { type: 'pg_biasa', selectedKey: 'A' }, // correct: 2 points
  };

  const summary = evaluateExam(partialAnswers);
  assert.equal(summary.answeredCount, 4);
  assert.equal(summary.correctCount, 1);
  assert.equal(summary.wrongCount, 3);
  assert.equal(summary.finalScore, QUESTION_WEIGHTS.pg_biasa);
});

test('mathToIndonesianSpeech converts LaTeX into clean spoken Indonesian without raw symbols', () => {
  const spoken = mathToIndonesianSpeech(
    'Nilai $\\sin 240^\\circ + \\frac{\\sqrt{3}}{2}$ dan $\\det(C) = x^2$'
  );
  assert.ok(!spoken.includes('\\'));
  assert.ok(!spoken.includes('$'));
  assert.ok(spoken.includes('sinus'));
  assert.ok(spoken.includes('akar 3'));
  assert.ok(spoken.includes('determinan'));
  assert.ok(spoken.includes('kuadrat'));
});

test('teacher mode passcode validation only accepts ABC', () => {
  assert.equal(validateTeacherPassword('ABC'), true);
  assert.equal(validateTeacherPassword('abc'), false);
  assert.equal(validateTeacherPassword(''), false);
  assert.equal(validateTeacherPassword('123'), false);
});
