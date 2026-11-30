import React, { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { INDICATOR_LIST } from '../data/indicators';

interface OpeningPageProps {
  hasSavedSession: boolean;
  savedStudentName?: string;
  onStart: () => void;
  onResume: () => void;
  onOpenTeacherMode: () => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({
  hasSavedSession,
  savedStudentName,
  onStart,
  onResume,
  onOpenTeacherMode,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: Brand wordmark — clean text links — 1 primary action */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sm:gap-8">
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-teal-800 whitespace-nowrap shrink-0">
            Matematika Lanjut Pro
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#ringkasan" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Ringkasan
            </a>
            <a href="#komposisi" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Komposisi Soal
            </a>
            <a href="#cakupan" className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0">
              Cakupan Kisi-Kisi
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenTeacherMode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-teal-700" />
              <span>Mode Guru</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* Hero Split */}
        <section id="ringkasan" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-teal-700 tracking-wide mb-3">
              Asesmen Sumatif Akhir Semester · SMA Tingkat Lanjut · Pembimbing Mr Jo
            </p>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              LATIHAN SUMATIF AKHIR SEMESTER MATEMATIKA TINGKAT LANJUT PRO
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Platform evaluasi penalaran tingkat lanjut (HOTS) dengan 35 butir soal terstruktur sesuai 12 indikator kisi-kisi resmi, dilengkapi diagram geometris dan grafik trigonometri presisi, penyimpanan progres otomatis, serta narator suara interaktif Mr Jo.
            </p>

            {/* Primary CTA placed cleanly at top hero */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {hasSavedSession ? (
                <>
                  <button
                    type="button"
                    onClick={onResume}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                  >
                    <span>Lanjutkan Sesi ({savedStudentName})</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onStart}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm sm:text-base font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Masuk Sebagai Siswa Baru</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onStart}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  <span>Mulai Latihan Sekarang</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-sm overflow-hidden flex items-center justify-center">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_math_geometry_1796041239187.jpg"
                  alt="Ilustrasi instrumen geometri matematika, polihedron, dan kurva trigonometri"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-56 sm:h-64 lg:h-full object-cover rounded-xl"
                />
              ) : (
                <div className="w-full h-56 sm:h-64 lg:h-full rounded-xl bg-gradient-to-br from-teal-50 via-white to-slate-100 flex flex-col items-center justify-center p-6 text-center">
                  <svg viewBox="0 0 120 80" className="w-28 h-20 text-teal-600 mb-3" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 40 Q 35 10, 60 40 T 110 40" />
                    <polygon points="35,18 65,18 80,45 50,65 20,45" strokeOpacity="0.45" />
                  </svg>
                  <p className="text-sm font-semibold text-teal-900">Asesmen Matematika Tingkat Lanjut</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Key Assessment Specs Row */}
        <section id="komposisi" className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="text-xs font-medium text-slate-500">Total Butir Soal</div>
            <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">35 Soal</div>
            <div className="mt-1 text-xs text-slate-600">4 tipe asesmen HOTS</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="text-xs font-medium text-slate-500">Alokasi Waktu</div>
            <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">90 Menit</div>
            <div className="mt-1 text-xs text-slate-600">Timer tersimpan otomatis</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="text-xs font-medium text-slate-500">Distribusi Bentuk</div>
            <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">9 · 9 · 8 · 9</div>
            <div className="mt-1 text-xs text-slate-600">PG, PGK, B/S, Jodohkan</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="text-xs font-medium text-slate-500">Cakupan Kisi-Kisi</div>
            <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">12 Indikator</div>
            <div className="mt-1 text-xs text-slate-600">Pembahasan Mode Guru</div>
          </div>
        </section>

        {/* Quiet Informational Table of 12 Indicators (non-interactive) */}
        <section id="cakupan" className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Pemetaan 12 Indikator Kisi-Kisi Resmi
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Seluruh butir soal dirancang proporsional terhadap indikator utama materi Matematika Tingkat Lanjut SMA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 divide-y md:divide-y-0 divide-slate-100">
            {INDICATOR_LIST.map((ind) => (
              <div key={ind.id} className="pt-3 md:pt-2 border-t border-slate-100 first:border-t-0">
                <div className="text-xs font-mono font-medium text-teal-700">
                  {ind.code} · {ind.topicGroup}
                </div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5">
                  {ind.title}
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {ind.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Mandatory quiet bottom breathing space with ZERO interactive controls */}
        <div className="h-40 sm:h-48" aria-hidden="true" />
      </main>
    </div>
  );
};
