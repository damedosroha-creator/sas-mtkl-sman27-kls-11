import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  KeyRound,
  Lock,
  Sparkles,
  Unlock,
  XCircle,
} from 'lucide-react';
import { ANSWER_KEYS } from '../data/answerKeys';
import { EXPLANATIONS } from '../data/explanations';
import { INDICATOR_LIST, INDICATORS } from '../data/indicators';
import { QUESTIONS } from '../data/questions';
import { AnswersMap, IndicatorId, QuestionType } from '../types/exam';
import { evaluateExam, isQuestionAnswered, isQuestionCorrect } from '../utils/grading';
import { mrJoNarrator } from '../utils/narrator';
import {
  setTeacherUnlockedInSession,
  validateTeacherPassword,
} from '../utils/teacherAuth';
import { MathText } from './MathText';
import { MrJoNarratorBar } from './MrJoNarratorBar';
import { StimulusVisual } from './StimulusVisual';

interface TeacherModePageProps {
  isUnlocked: boolean;
  onUnlockChange: (unlocked: boolean) => void;
  answers: AnswersMap;
  hasStudentSession: boolean;
  onBack: () => void;
}

const TYPE_LABEL: Record<QuestionType, string> = {
  pg_biasa: 'Pilihan Ganda Biasa',
  pg_kompleks: 'Pilihan Ganda Kompleks',
  benar_salah: 'Benar / Salah',
  menjodohkan: 'Menjodohkan',
};

export const TeacherModePage: React.FC<TeacherModePageProps> = ({
  isUnlocked,
  onUnlockChange,
  answers,
  hasStudentSession,
  onBack,
}) => {
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [selectedQuestionId, setSelectedQuestionId] = useState<number>(1);
  const [filterType, setFilterType] = useState<'all' | QuestionType>('all');
  const [filterIndicator, setFilterIndicator] = useState<'all' | IndicatorId>('all');

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateTeacherPassword(passwordInput)) {
      setAuthError('');
      setPasswordInput('');
      setTeacherUnlockedInSession(true);
      onUnlockChange(true);
    } else {
      setAuthError('Password Mode Guru tidak sesuai. Silakan periksa kembali.');
    }
  };

  const handleLock = () => {
    mrJoNarrator.stop();
    setTeacherUnlockedInSession(false);
    onUnlockChange(false);
  };

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter((q) => {
      if (filterType !== 'all' && q.type !== filterType) return false;
      if (filterIndicator !== 'all' && q.indicatorId !== filterIndicator) return false;
      return true;
    });
  }, [filterType, filterIndicator]);

  const activeQuestion =
    QUESTIONS.find((q) => q.id === selectedQuestionId) ?? QUESTIONS[0];
  const activeKey = ANSWER_KEYS[activeQuestion.id];
  const activeExp = EXPLANATIONS[activeQuestion.id];
  const activeIndicator = INDICATORS[activeQuestion.indicatorId];

  const examSummary = useMemo(() => evaluateExam(answers), [answers]);

  // Build readable answer key summary string
  const formattedKeySummary = useMemo(() => {
    if (!activeKey) return '';
    if (activeKey.type === 'pg_biasa') {
      const opt = activeQuestion.options?.find((o) => o.key === activeKey.correctKey);
      return `Opsi ${activeKey.correctKey}: ${opt?.text ?? ''}`;
    }
    if (activeKey.type === 'pg_kompleks') {
      return `Opsi ${activeKey.correctKeys.join(', ')}`;
    }
    if (activeKey.type === 'benar_salah') {
      return `P1: ${activeKey.correctMap.P1 ? 'BENAR' : 'SALAH'} · P2: ${
        activeKey.correctMap.P2 ? 'BENAR' : 'SALAH'
      } · P3: ${activeKey.correctMap.P3 ? 'BENAR' : 'SALAH'}`;
    }
    if (activeKey.type === 'menjodohkan') {
      return Object.entries(activeKey.correctPairs)
        .map(([lId, rId]) => {
          const leftIdx =
            (activeQuestion.matchingLeft?.findIndex((l) => l.id === lId) ?? 0) + 1;
          const rObj = activeQuestion.matchingRightOptions?.find((r) => r.id === rId);
          return `${leftIdx} → ${rObj?.text ?? rId}`;
        })
        .join(' | ');
    }
    return '';
  }, [activeQuestion, activeKey]);

  const explanationSpeechText = useMemo(() => {
    if (!activeExp) return '';
    return [
      `Pembahasan Soal Nomor ${activeQuestion.id} oleh Mr Jo.`,
      `Bagian A, Konsep Dasar: ${activeExp.konsepDasar}.`,
      `Bagian B, Landasan Teoretis: ${activeExp.landasanTeoretis}.`,
      `Bagian D, Informasi yang Diketahui: ${activeExp.diketahui.join('. ')}.`,
      `Bagian E, Hal yang Ditanyakan: ${activeExp.ditanyakan}.`,
      `Bagian F, Langkah Penyelesaian: ${activeExp.langkahPenyelesaian.join('. ')}.`,
      `Bagian G, Hasil Akhir: ${activeExp.hasilAkhir}.`,
      `Bagian H, Analisis Jawaban: ${activeExp.analisisJawaban.join('. ')}.`,
      `Ingat Rumus Penting: ${activeExp.highlights.rumusUtama}. Trik penyelesaian: ${activeExp.highlights.trikPenyelesaian}. Hindari kesalahan umum berikut: ${activeExp.highlights.kesalahanUmum}.`,
    ].join(' ');
  }, [activeQuestion.id, activeExp]);

  // =====================================================================
  // LOCKED GATE VIEW (No answer keys or explanations rendered in DOM)
  // =====================================================================
  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali</span>
            </button>
            <span className="font-display font-bold text-sm sm:text-base text-teal-800">
              Mode Guru – Mr Jo
            </span>
          </div>
        </header>

        <main className="max-w-md mx-auto px-4 sm:px-6 pt-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 text-teal-700 text-xs font-semibold mb-2">
              <Lock className="h-4 w-4" />
              <span>Akses Terkunci</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              MODE GURU – MR JO
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Masukkan password pendidik untuk membuka kunci jawaban seluruh 35 soal, pembahasan sistematis, landasan teori, analisis opsi, serta narator pembahasan Mr Jo.
            </p>

            <form onSubmit={handleUnlockSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="teacher-password"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Password Mode Guru
                </label>
                <div className="relative">
                  <input
                    id="teacher-password"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Masukkan password..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {authError}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer"
              >
                <KeyRound className="h-4 w-4" />
                <span>Buka Dashboard Pembahasan</span>
              </button>
            </form>
          </div>
          <div className="h-40" aria-hidden="true" />
        </main>
      </div>
    );
  }

  // =====================================================================
  // UNLOCKED TEACHER DASHBOARD
  // =====================================================================
  const currentStudentAns = answers[activeQuestion.id];
  const studentAnswered = isQuestionAnswered(activeQuestion, currentStudentAns);
  const studentCorrect = isQuestionCorrect(activeQuestion, currentStudentAns);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Control Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                mrJoNarrator.stop();
                onBack();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali</span>
            </button>
            <div className="text-sm sm:text-base font-display font-bold text-teal-800">
              Mode Guru – Mr Jo
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasStudentSession && (
              <span className="hidden sm:inline text-xs font-medium text-slate-600 tabular-nums">
                Skor Siswa: <strong className="text-teal-800">{examSummary.finalScore}</strong> · Benar {examSummary.correctCount}/35
              </span>
            )}
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Unlock className="h-3.5 w-3.5 text-teal-700" />
              <span>Kunci Kembali</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-5 space-y-4">
        {/* Top Filter & Question Selector Panel */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="filter-type" className="block text-xs font-semibold text-slate-600 mb-1">
                Filter Bentuk Soal
              </label>
              <select
                id="filter-type"
                value={filterType}
                onChange={(e) => {
                  const val = e.target.value as 'all' | QuestionType;
                  setFilterType(val);
                  const firstMatch = QUESTIONS.find(
                    (q) =>
                      (val === 'all' || q.type === val) &&
                      (filterIndicator === 'all' || q.indicatorId === filterIndicator)
                  );
                  if (firstMatch) setSelectedQuestionId(firstMatch.id);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="all">Semua Bentuk Soal (35)</option>
                <option value="pg_biasa">Pilihan Ganda Biasa (9)</option>
                <option value="pg_kompleks">Pilihan Ganda Kompleks (9)</option>
                <option value="benar_salah">Benar / Salah (8)</option>
                <option value="menjodohkan">Menjodohkan (9)</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-indicator" className="block text-xs font-semibold text-slate-600 mb-1">
                Filter Indikator Kisi-Kisi
              </label>
              <select
                id="filter-indicator"
                value={filterIndicator}
                onChange={(e) => {
                  const raw = e.target.value;
                  const val = raw === 'all' ? 'all' : (Number(raw) as IndicatorId);
                  setFilterIndicator(val);
                  const firstMatch = QUESTIONS.find(
                    (q) =>
                      (filterType === 'all' || q.type === filterType) &&
                      (val === 'all' || q.indicatorId === val)
                  );
                  if (firstMatch) setSelectedQuestionId(firstMatch.id);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="all">Semua 12 Indikator Kisi-Kisi</option>
                {INDICATOR_LIST.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {ind.code} · {ind.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filteredQuestions.map((q) => {
              const isSelected = q.id === activeQuestion.id;
              const qCorrect = isQuestionCorrect(q, answers[q.id]);
              const qAns = isQuestionAnswered(q, answers[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    mrJoNarrator.stop();
                    setSelectedQuestionId(q.id);
                  }}
                  className={`h-9 min-w-[2.4rem] px-2 rounded-lg border text-xs font-mono font-semibold tabular-nums cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-teal-700 bg-teal-600 text-white'
                      : !hasStudentSession
                        ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        : qCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : qAns
                            ? 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </section>

        {/* Top Mr Jo Explanation Narrator */}
        <MrJoNarratorBar
          contextTitle="Mr Jo – Narator Pembahasan"
          primaryText={explanationSpeechText}
          primaryButtonLabel="Bacakan Pembahasan Lengkap"
          secondaryText={`${activeQuestion.stimulusText} ${activeQuestion.prompt}`}
          secondaryButtonLabel="Bacakan Soal"
        />

        {/* Question + Key + Full 9-Section Explanation Card */}
        <main className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6">
          {/* Header Metadata */}
          <div className="border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-slate-500">
                <span className="font-mono font-bold text-teal-700">Soal No. {activeQuestion.id}</span>
                {' · '}
                <span className="font-semibold text-slate-800">{TYPE_LABEL[activeQuestion.type]}</span>
                {' · '}
                <span>{activeIndicator.code}: {activeIndicator.title}</span>
                {' · '}
                <span>{activeQuestion.difficulty}</span>
              </div>

              {hasStudentSession && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  {studentCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700">Jawaban Siswa: Benar</span>
                    </>
                  ) : studentAnswered ? (
                    <>
                      <XCircle className="h-4 w-4 text-rose-600" />
                      <span className="text-rose-700">Jawaban Siswa: Belum Tepat</span>
                    </>
                  ) : (
                    <span className="text-slate-500">Siswa Tidak Menjawab</span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 text-sm sm:text-base text-slate-800 leading-relaxed">
              <MathText text={activeQuestion.stimulusText} />
            </div>

            {activeQuestion.visualStimulus && (
              <StimulusVisual stimulus={activeQuestion.visualStimulus} />
            )}

            <h2 className="mt-4 font-display text-base sm:text-lg font-bold text-slate-900">
              <MathText text={activeQuestion.prompt} />
            </h2>
          </div>

          {/* Official Answer Key Box */}
          <section className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 sm:p-5">
            <div className="text-xs font-bold tracking-wide text-teal-900 mb-1.5">
              KUNCI JAWABAN RESMI
            </div>
            <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
              <MathText text={formattedKeySummary} />
            </div>
          </section>

          {/* 9-Part Textbook Explanation */}
          {activeExp && (
            <div className="space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-800">
              <div className="flex items-center gap-2 text-teal-800 font-display font-bold text-base sm:text-lg">
                <BookOpen className="h-5 w-5" />
                <span>Pembahasan Sistematis</span>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">A. Konsep Dasar</h3>
                <p className="mt-1"><MathText text={activeExp.konsepDasar} /></p>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">B. Landasan Teoretis</h3>
                <p className="mt-1"><MathText text={activeExp.landasanTeoretis} /></p>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">C. Rumus Penting</h3>
                <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  {activeExp.rumusPenting.map((formula, i) => (
                    <div key={i} className="overflow-x-auto">
                      <MathText text={`$$${formula}$$`} />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">D. Informasi yang Diketahui</h3>
                <ul className="mt-1.5 list-disc pl-5 space-y-1">
                  {activeExp.diketahui.map((item, i) => (
                    <li key={i}><MathText text={item} /></li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">E. Hal yang Ditanyakan</h3>
                <p className="mt-1"><MathText text={activeExp.ditanyakan} /></p>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">F. Langkah Penyelesaian</h3>
                <ol className="mt-2 list-decimal pl-5 space-y-2">
                  {activeExp.langkahPenyelesaian.map((step, i) => (
                    <li key={i} className="pl-1"><MathText text={step} /></li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                <h3 className="font-display font-bold text-emerald-950">G. Hasil Akhir</h3>
                <p className="mt-1 font-semibold text-emerald-950">
                  <MathText text={activeExp.hasilAkhir} />
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-slate-900">H. Analisis Jawaban</h3>
                <ul className="mt-2 space-y-1.5">
                  {activeExp.analisisJawaban.map((item, i) => (
                    <li key={i} className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
                      <MathText text={item} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* I. Highlights – Ingat Rumus */}
              <section className="rounded-2xl border border-teal-300 bg-gradient-to-br from-teal-50/80 via-white to-slate-50 p-5 space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-teal-900 text-base">
                  <Sparkles className="h-4 w-4 text-teal-700" />
                  <span>I. Highlights – Ingat Rumus</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-xl border border-teal-200/80 bg-white p-3.5">
                    <div className="font-semibold text-teal-800 mb-1">Rumus Utama</div>
                    <MathText text={activeExp.highlights.rumusUtama} />
                  </div>
                  <div className="rounded-xl border border-teal-200/80 bg-white p-3.5">
                    <div className="font-semibold text-teal-800 mb-1">Sifat Penting</div>
                    <MathText text={activeExp.highlights.sifatPenting} />
                  </div>
                  <div className="rounded-xl border border-teal-200/80 bg-white p-3.5">
                    <div className="font-semibold text-teal-800 mb-1">Trik Penyelesaian</div>
                    <MathText text={activeExp.highlights.trikPenyelesaian} />
                  </div>
                  <div className="rounded-xl border border-rose-200/80 bg-white p-3.5">
                    <div className="font-semibold text-rose-800 mb-1">Kesalahan Umum yang Dihindari</div>
                    <MathText text={activeExp.highlights.kesalahanUmum} />
                  </div>
                </div>
              </section>
            </div>
          )}
        </main>

        {/* Quiet bottom breathing space */}
        <div className="h-44 sm:h-52" aria-hidden="true" />
      </div>
    </div>
  );
};
