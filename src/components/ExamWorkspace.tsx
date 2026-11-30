import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid3X3,
  Lock,
  RotateCcw,
  Send,
} from 'lucide-react';
import { INDICATORS } from '../data/indicators';
import { QUESTIONS } from '../data/questions';
import {
  AnswersMap,
  Question,
  StudentAnswer,
  StudentProfile,
} from '../types/exam';
import { isQuestionAnswered } from '../utils/grading';
import { mathToIndonesianSpeech } from '../utils/mathSpeech';
import { mrJoNarrator } from '../utils/narrator';
import { MathText } from './MathText';
import { MrJoNarratorBar } from './MrJoNarratorBar';
import { StimulusVisual } from './StimulusVisual';

interface ExamWorkspaceProps {
  student: StudentProfile;
  answers: AnswersMap;
  currentQuestionIndex: number;
  remainingSeconds: number;
  onSelectQuestionIndex: (index: number) => void;
  onUpdateAnswer: (questionId: number, answer: StudentAnswer) => void;
  onSubmitExam: () => void;
  onResetExam: () => void;
  onOpenTeacherMode: () => void;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatSelectOptionReadable(raw: string): string {
  // Convert LaTeX cleanly to compact Unicode math for native <select> <option> labels
  return raw
    .replace(/\$/g, '')
    .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√$1')
    .replace(/\\text\{([^{}]+)\}/g, '$1')
    .replace(/\^\\circ/g, '°')
    .replace(/\\left|\\right/g, '')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}')
    .replace(/\\sin/g, 'sin')
    .replace(/\\cos/g, 'cos')
    .replace(/\s+/g, ' ')
    .trim();
}

const QUESTION_TYPE_LABELS: Record<Question['type'], string> = {
  pg_biasa: 'Pilihan Ganda Biasa',
  pg_kompleks: 'Pilihan Ganda Kompleks',
  benar_salah: 'Benar / Salah',
  menjodohkan: 'Menjodohkan',
};

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  student,
  answers,
  currentQuestionIndex,
  remainingSeconds,
  onSelectQuestionIndex,
  onUpdateAnswer,
  onSubmitExam,
  onResetExam,
  onOpenTeacherMode,
}) => {
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const currentQuestion = QUESTIONS[currentQuestionIndex] ?? QUESTIONS[0];
  const currentAnswer = answers[currentQuestion.id];
  const indicator = INDICATORS[currentQuestion.indicatorId];

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => isQuestionAnswered(q, answers[q.id])).length,
    [answers]
  );
  const unansweredCount = QUESTIONS.length - answeredCount;
  const progressPercent = Math.round((answeredCount / QUESTIONS.length) * 100);
  const isLowTime = remainingSeconds <= 300;

  // Prepare Mr Jo speech strings
  const questionSpeechText = useMemo(() => {
    const parts = [
      `Soal nomor ${currentQuestion.id}. Bentuk soal: ${QUESTION_TYPE_LABELS[currentQuestion.type]}.`,
      currentQuestion.stimulusText,
      currentQuestion.prompt,
    ];
    return parts.join(' ');
  }, [currentQuestion]);

  const optionsSpeechText = useMemo(() => {
    if (currentQuestion.options) {
      return currentQuestion.options
        .map((opt) => `Pilihan ${opt.key}: ${opt.text}`)
        .join('. ');
    }
    if (currentQuestion.statements) {
      return currentQuestion.statements
        .map((st, i) => `Pernyataan ${i + 1}: ${st.text}`)
        .join('. ');
    }
    if (currentQuestion.matchingLeft && currentQuestion.matchingRightOptions) {
      const left = currentQuestion.matchingLeft
        .map((item, i) => `Butir kiri ${i + 1}: ${item.leftText}`)
        .join('. ');
      const right = currentQuestion.matchingRightOptions
        .map((opt, i) => `Pilihan pasangan ${i + 1}: ${opt.text}`)
        .join('. ');
      return `${left}. ${right}`;
    }
    return mathToIndonesianSpeech(currentQuestion.prompt);
  }, [currentQuestion]);

  const handleNavigate = (nextIndex: number) => {
    mrJoNarrator.stop();
    onSelectQuestionIndex(nextIndex);
    setIsGridOpen(false);
  };

  // Answer handlers
  const handlePgBiasaSelect = (key: 'A' | 'B' | 'C' | 'D' | 'E') => {
    onUpdateAnswer(currentQuestion.id, {
      type: 'pg_biasa',
      selectedKey: key,
    });
  };

  const handlePgKompleksToggle = (key: 'A' | 'B' | 'C' | 'D' | 'E') => {
    const existing =
      currentAnswer?.type === 'pg_kompleks' ? currentAnswer.selectedKeys : [];
    const next = existing.includes(key)
      ? existing.filter((k) => k !== key)
      : [...existing, key];
    onUpdateAnswer(currentQuestion.id, {
      type: 'pg_kompleks',
      selectedKeys: next,
    });
  };

  const handleBenarSalahSelect = (
    statementId: 'P1' | 'P2' | 'P3',
    value: boolean
  ) => {
    const existing =
      currentAnswer?.type === 'benar_salah' ? currentAnswer.choices : {};
    onUpdateAnswer(currentQuestion.id, {
      type: 'benar_salah',
      choices: {
        ...existing,
        [statementId]: value,
      },
    });
  };

  const handleMatchingSelect = (leftId: string, rightId: string) => {
    const existing =
      currentAnswer?.type === 'menjodohkan' ? currentAnswer.pairs : {};
    const updated = { ...existing };
    if (!rightId) {
      delete updated[leftId];
    } else {
      updated[leftId] = rightId;
    }
    onUpdateAnswer(currentQuestion.id, {
      type: 'menjodohkan',
      pairs: updated,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* TOP-ANCHORED SUBMIT CONFIRMATION MODAL */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-4 sm:pt-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h2
                  id="submit-modal-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Konfirmasi Pengumpulan Jawaban
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Setelah jawaban dikumpulkan, Anda tidak dapat mengubah jawaban kembali.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
              <div>
                <div className="text-xs text-slate-500">Sudah Dijawab</div>
                <div className="font-bold text-teal-800 tabular-nums text-base">
                  {answeredCount} soal
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Belum Dijawab</div>
                <div
                  className={`font-bold tabular-nums text-base ${
                    unansweredCount > 0 ? 'text-amber-700' : 'text-slate-900'
                  }`}
                >
                  {unansweredCount} soal
                </div>
              </div>
            </div>

            {unansweredCount > 0 && (
              <p className="mt-3 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                Masih terdapat {unansweredCount} soal yang belum lengkap dijawab. Pastikan kembali sebelum mengumpulkan.
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                BATAL
              </button>
              <button
                type="button"
                onClick={() => {
                  mrJoNarrator.stop();
                  setShowSubmitModal(false);
                  onSubmitExam();
                }}
                className="rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 cursor-pointer"
              >
                YA, KUMPULKAN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP-ANCHORED RESET CONFIRMATION MODAL */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-4 sm:pt-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl">
            <h2
              id="reset-modal-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              Konfirmasi Reset Progres
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Seluruh jawaban yang sudah dipilih, identitas siswa, dan waktu pengerjaan akan dihapus permanen. Apakah Anda yakin ingin mengatur ulang?
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  mrJoNarrator.stop();
                  setShowResetModal(false);
                  onResetExam();
                }}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                Ya, Reset Semua
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPACT STICKY TOP BAR (<10% mobile viewport height) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          {/* Student & Active Question */}
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              {student.fullName} · {student.className}
            </div>
            <div className="text-[11px] sm:text-xs text-slate-600 tabular-nums">
              Soal {currentQuestion.id}/35 · Terjawab {answeredCount}/35 ({progressPercent}%)
            </div>
          </div>

          {/* Timer + Primary Submit Action */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              aria-label="Sisa waktu pengerjaan"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs sm:text-sm font-mono font-semibold tabular-nums ${
                isLowTime
                  ? 'border-red-300 bg-red-50 text-red-700'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>{formatTimer(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Kumpulkan</span>
            </button>
          </div>
        </div>
        {/* Thin progress line */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-teal-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* TOP WORKSPACE CONTROL DECK (All navigation, grid, reset, teacher mode, and narrator strictly at TOP) */}
      <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 space-y-3">
        {/* Top Action Controls Row */}
        <div className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              disabled={currentQuestionIndex === 0}
              onClick={() => handleNavigate(currentQuestionIndex - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              disabled={currentQuestionIndex === QUESTIONS.length - 1}
              onClick={() => handleNavigate(currentQuestionIndex + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-teal-600 bg-teal-50/70 px-3 py-2 text-xs sm:text-sm font-semibold text-teal-800 hover:bg-teal-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-expanded={isGridOpen}
              onClick={() => setIsGridOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Grid3X3 className="h-4 w-4 text-teal-700" />
              <span>Nomor Soal</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  isGridOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={() => {
                mrJoNarrator.stop();
                onOpenTeacherMode();
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-teal-700" />
              <span>Mode Guru</span>
            </button>
          </div>
        </div>

        {/* Expandable Top Question Number Navigator */}
        {isGridOpen && (
          <nav
            aria-label="Navigasi nomor soal"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">
                Peta Navigasi 35 Soal
              </span>
              <span>
                Terjawab: {answeredCount} · Belum: {unansweredCount}
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-2">
              {QUESTIONS.map((q, idx) => {
                const isDone = isQuestionAnswered(q, answers[q.id]);
                const isCurrent = idx === currentQuestionIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleNavigate(idx)}
                    aria-label={`Soal ${q.id}, ${isDone ? 'sudah dijawab' : 'belum dijawab'}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-10 rounded-lg border text-xs sm:text-sm font-mono font-semibold tabular-nums transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                      isCurrent
                        ? 'border-teal-700 bg-teal-600 text-white ring-2 ring-teal-600/25'
                        : isDone
                          ? 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{q.id}</span>
                    {isDone && !isCurrent && (
                      <Check className="h-3 w-3 text-teal-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Top Mr Jo Voice Narrator Bar */}
        <MrJoNarratorBar
          primaryText={questionSpeechText}
          primaryButtonLabel="Bacakan Soal & Stimulus"
          secondaryText={optionsSpeechText}
          secondaryButtonLabel="Bacakan Pilihan"
        />
      </div>

      {/* MAIN QUESTION CARD (NO INTERACTIVE CONTROLS BELOW THIS CARD!) */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
          {/* Clean unboxed metadata line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 pb-4 border-b border-slate-100">
            <span className="font-mono font-semibold text-teal-700">
              Soal No. {currentQuestion.id}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-800 font-semibold">
              {QUESTION_TYPE_LABELS[currentQuestion.type]}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {indicator.code}: {indicator.title}
            </span>
            <span aria-hidden="true">·</span>
            <span>Tingkat: {currentQuestion.difficulty}</span>
          </div>

          {/* Stimulus Narrative */}
          <div className="mt-5 text-[15px] sm:text-base leading-relaxed text-slate-800">
            <MathText text={currentQuestion.stimulusText} />
          </div>

          {/* Visual Stimulus (SVG / Matrix / Graph / Diagram) */}
          {currentQuestion.visualStimulus && (
            <StimulusVisual stimulus={currentQuestion.visualStimulus} />
          )}

          {/* Question Prompt */}
          <h2 className="mt-5 font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
            <MathText text={currentQuestion.prompt} />
          </h2>

          {/* Answer Input Area per Question Type */}
          <div className="mt-5">
            {/* 1. PILIHAN GANDA BIASA */}
            {currentQuestion.type === 'pg_biasa' && currentQuestion.options && (
              <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${currentQuestion.id}`}>
                {currentQuestion.options.map((opt) => {
                  const selected =
                    currentAnswer?.type === 'pg_biasa' &&
                    currentAnswer.selectedKey === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handlePgBiasaSelect(opt.key)}
                      className={`w-full text-left flex items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 transition-colors cursor-pointer ${
                        selected
                          ? 'border-teal-600 bg-teal-50/70 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/60'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono ${
                          selected
                            ? 'border-teal-600 bg-teal-600 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span className="text-sm sm:text-base leading-relaxed pt-0.5 min-w-0 break-words">
                        <MathText text={opt.text} />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* 2. PILIHAN GANDA KOMPLEKS */}
            {currentQuestion.type === 'pg_kompleks' && currentQuestion.options && (
              <div>
                <p className="text-xs font-medium text-teal-800 mb-3">
                  Pilih semua pernyataan yang benar (boleh lebih dari satu; skor penuh hanya jika seluruh pilihan tepat).
                </p>
                <div className="space-y-2.5" role="group" aria-label={`Pilihan ganda kompleks soal ${currentQuestion.id}`}>
                  {currentQuestion.options.map((opt) => {
                    const checked =
                      currentAnswer?.type === 'pg_kompleks' &&
                      currentAnswer.selectedKeys.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => handlePgKompleksToggle(opt.key)}
                        className={`w-full text-left flex items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 transition-colors cursor-pointer ${
                          checked
                            ? 'border-teal-600 bg-teal-50/70 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold font-mono ${
                            checked
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-slate-300 bg-slate-50 text-slate-700'
                          }`}
                        >
                          {checked ? <Check className="h-4 w-4" /> : opt.key}
                        </span>
                        <span className="text-sm sm:text-base leading-relaxed pt-0.5 min-w-0 break-words">
                          <MathText text={opt.text} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. BENAR / SALAH (TABEL 3 PERNYATAAN) */}
            {currentQuestion.type === 'benar_salah' && currentQuestion.statements && (
              <div>
                <p className="text-xs font-medium text-teal-800 mb-3">
                  Tentukan status Benar atau Salah untuk ketiga pernyataan berikut secara lengkap.
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <tr>
                        <th className="px-4 py-3 font-semibold w-12">No.</th>
                        <th className="px-4 py-3 font-semibold">Pernyataan Matematis</th>
                        <th className="px-4 py-3 font-semibold text-center w-44">Pilihan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {currentQuestion.statements.map((st, idx) => {
                        const val =
                          currentAnswer?.type === 'benar_salah'
                            ? currentAnswer.choices[st.id]
                            : undefined;
                        return (
                          <tr key={st.id} className="bg-white">
                            <td className="px-4 py-3.5 font-mono font-semibold text-slate-600 align-top tabular-nums">
                              {idx + 1}.
                            </td>
                            <td className="px-4 py-3.5 text-slate-800 leading-relaxed align-top">
                              <MathText text={st.text} />
                            </td>
                            <td className="px-4 py-3.5 align-middle">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  type="button"
                                  aria-pressed={val === true}
                                  onClick={() => handleBenarSalahSelect(st.id, true)}
                                  className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    val === true
                                      ? 'border-teal-600 bg-teal-600 text-white'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  BENAR
                                </button>
                                <button
                                  type="button"
                                  aria-pressed={val === false}
                                  onClick={() => handleBenarSalahSelect(st.id, false)}
                                  className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                    val === false
                                      ? 'border-rose-600 bg-rose-600 text-white'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                  }`}
                                >
                                  SALAH
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 4. MENJODOHKAN (MOBILE-FRIENDLY DROPDOWN + KATEX PREVIEW) */}
            {currentQuestion.type === 'menjodohkan' &&
              currentQuestion.matchingLeft &&
              currentQuestion.matchingRightOptions && (
                <div>
                  <p className="text-xs font-medium text-teal-800 mb-3">
                    Pilih pasangan yang sesuai untuk setiap pernyataan di kolom kiri (kolom kanan memuat 1 pilihan pengecoh).
                  </p>
                  <div className="space-y-3">
                    {currentQuestion.matchingLeft.map((leftItem, idx) => {
                      const selectedRightId =
                        currentAnswer?.type === 'menjodohkan'
                          ? currentAnswer.pairs[leftItem.id] ?? ''
                          : '';
                      const selectedRightObj = currentQuestion.matchingRightOptions?.find(
                        (r) => r.id === selectedRightId
                      );

                      return (
                        <div
                          key={leftItem.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                        >
                          <div className="md:col-span-6 text-sm sm:text-base text-slate-900 leading-relaxed">
                            <span className="font-mono font-semibold text-teal-700 mr-2">
                              {idx + 1}.
                            </span>
                            <MathText text={leftItem.leftText} />
                          </div>

                          <div className="md:col-span-6 space-y-2">
                            <label
                              htmlFor={`match-${currentQuestion.id}-${leftItem.id}`}
                              className="sr-only"
                            >
                              Pilih pasangan untuk butir {idx + 1}
                            </label>
                            <select
                              id={`match-${currentQuestion.id}-${leftItem.id}`}
                              value={selectedRightId}
                              onChange={(e) =>
                                handleMatchingSelect(leftItem.id, e.target.value)
                              }
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                            >
                              <option value="">-- Pilih Pasangan Jawaban --</option>
                              {currentQuestion.matchingRightOptions?.map((opt, rIdx) => (
                                <option key={opt.id} value={opt.id}>
                                  {String.fromCharCode(65 + rIdx)}. {formatSelectOptionReadable(opt.text)}
                                </option>
                              ))}
                            </select>

                            {selectedRightObj && (
                              <div className="rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs sm:text-sm text-teal-950">
                                <span className="font-semibold text-teal-800 mr-1.5">
                                  Dipilih:
                                </span>
                                <MathText text={selectedRightObj.text} />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
          </div>
        </article>

        {/* MANDATORY QUIET BOTTOM BREATHING AREA: ZERO buttons, links, menus, or clickable elements below content */}
        <div className="h-44 sm:h-52" aria-hidden="true" />
      </main>
    </div>
  );
};
