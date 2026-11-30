import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, Lock, RotateCcw, XCircle } from 'lucide-react';
import { AnswersMap, StudentProfile } from '../types/exam';
import { evaluateExam } from '../utils/grading';

interface ResultsPageProps {
  student: StudentProfile;
  answers: AnswersMap;
  timeUsedSeconds: number;
  onOpenTeacherMode: () => void;
  onResetExam: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')} menit ${String(secs).padStart(2, '0')} detik`;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  student,
  answers,
  timeUsedSeconds,
  onOpenTeacherMode,
  onResetExam,
}) => {
  const [showResetModal, setShowResetModal] = useState(false);
  const summary = evaluateExam(answers);

  const typeLabels = {
    pg_biasa: 'Pilihan Ganda Biasa',
    pg_kompleks: 'Pilihan Ganda Kompleks',
    benar_salah: 'Benar / Salah',
    menjodohkan: 'Menjodohkan',
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top-Anchored Reset Confirmation Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-6 sm:pt-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-result-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl">
            <h2 id="reset-result-title" className="font-display text-lg font-bold text-slate-900">
              Ulangi Latihan dari Awal?
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Seluruh jawaban dan riwayat sesi saat ini akan dihapus sehingga Anda dapat memulai latihan baru.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetModal(false);
                  onResetExam();
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                Ya, Reset Progres
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Control Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <span className="font-display font-bold text-base sm:text-lg text-teal-800">
            Hasil Asesmen Siswa
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowResetModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progres</span>
            </button>

            <button
              type="button"
              onClick={onOpenTeacherMode}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Buka Mode Guru (Mr Jo)</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        {/* Identity & Final Score Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="text-xs font-medium text-teal-700">
                Latihan Sumatif Akhir Semester · Matematika Tingkat Lanjut Pro
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                {student.fullName}
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Kelas: <span className="font-semibold text-slate-800">{student.className}</span>
                {' · '}
                Waktu Pengerjaan: <span className="font-semibold text-slate-800 tabular-nums">{formatDuration(timeUsedSeconds)}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/60 px-6 py-4 text-center shrink-0">
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-teal-800">
                <Award className="h-4 w-4" />
                <span>Nilai Akhir</span>
              </div>
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-teal-700 tabular-nums mt-1">
                {summary.finalScore}
              </div>
              <div className="text-xs text-teal-800/80 mt-0.5 tabular-nums">
                dari skala 100
              </div>
            </div>
          </div>

          {/* Summary Counts */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div>
                <div className="text-xs text-slate-500">Jawaban Benar</div>
                <div className="text-xl font-bold text-slate-900 tabular-nums">
                  {summary.correctCount} soal
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <XCircle className="h-6 w-6 text-rose-600 shrink-0" />
              <div>
                <div className="text-xs text-slate-500">Jawaban Salah</div>
                <div className="text-xl font-bold text-slate-900 tabular-nums">
                  {summary.wrongCount} soal
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <Clock className="h-6 w-6 text-slate-500 shrink-0" />
              <div>
                <div className="text-xs text-slate-500">Tidak Dijawab</div>
                <div className="text-xl font-bold text-slate-900 tabular-nums">
                  {summary.unansweredCount} soal
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Breakdown by Question Type (no answer keys leaked!) */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
            Rekapitulasi Per Bentuk Soal
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="px-4 py-3 font-semibold">Bentuk Soal</th>
                  <th className="px-4 py-3 font-semibold tabular-nums">Dijawab</th>
                  <th className="px-4 py-3 font-semibold tabular-nums">Benar</th>
                  <th className="px-4 py-3 font-semibold tabular-nums">Skor Diperoleh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {(Object.keys(summary.byType) as Array<keyof typeof summary.byType>).map(
                  (t) => {
                    const row = summary.byType[t];
                    return (
                      <tr key={t}>
                        <td className="px-4 py-3 font-medium text-slate-900">
                          {typeLabels[t]}
                        </td>
                        <td className="px-4 py-3 tabular-nums">
                          {row.answered} / {row.total}
                        </td>
                        <td className="px-4 py-3 tabular-nums">
                          {row.correct} / {row.total}
                        </td>
                        <td className="px-4 py-3 font-semibold text-teal-800 tabular-nums">
                          {Math.round(row.earned * 10) / 10} / {row.max}
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Locked Explanation Notice */}
        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-bold text-amber-950">
                Kunci Jawaban & Pembahasan Terkunci
              </h2>
              <p className="mt-1 text-sm text-amber-900/90 leading-relaxed">
                Demi menjaga keutuhan asesmen, kunci jawaban, analisis opsi, rumus penyelesaian, serta pembahasan lengkap setiap soal hanya dapat dibuka oleh pendidik melalui <span className="font-semibold">Mode Guru – Mr Jo</span> pada panel kontrol bagian atas.
              </p>
            </div>
          </div>
        </section>

        {/* Quiet bottom breathing space */}
        <div className="h-40 sm:h-48" aria-hidden="true" />
      </main>
    </div>
  );
};
