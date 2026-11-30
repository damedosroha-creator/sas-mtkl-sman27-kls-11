import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, UserCheck } from 'lucide-react';
import { StudentProfile } from '../types/exam';

interface LoginPageProps {
  initialProfile?: StudentProfile | null;
  onSubmit: (profile: StudentProfile) => void;
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  initialProfile,
  onSubmit,
  onBack,
}) => {
  const [fullName, setFullName] = useState(initialProfile?.fullName ?? '');
  const [className, setClassName] = useState(initialProfile?.className ?? '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanClass = className.trim();
    if (cleanName.length < 2) {
      setError('Mohon masukkan Nama Lengkap Siswa (minimal 2 karakter).');
      return;
    }
    if (cleanClass.length < 2) {
      setError('Mohon masukkan Kelas Anda (contoh: XI-F1 atau XII MIPA 2).');
      return;
    }
    setError('');
    onSubmit({ fullName: cleanName, className: cleanClass });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Control Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>

          <span className="font-display font-bold text-sm sm:text-base text-teal-800 truncate">
            Identitas Peserta Latihan
          </span>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2.5 text-teal-700 text-xs font-semibold tracking-wide mb-2">
            <UserCheck className="h-4 w-4" />
            <span>Masuk Ruang Asesmen</span>
          </div>

          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            LATIHAN SUMATIF AKHIR SEMESTER MATEMATIKA TINGKAT LANJUT PRO
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Masukkan nama lengkap dan kelas Anda sebelum memulai. Progres jawaban dan sisa waktu akan tersimpan otomatis di perangkat ini.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="student-fullname"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Nama Lengkap Siswa
              </label>
              <input
                id="student-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Nadia Kusuma Putri"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                autoComplete="name"
              />
            </div>

            <div>
              <label
                htmlFor="student-class"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Kelas
              </label>
              <input
                id="student-class"
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="Contoh: XI-A1 / XII IPA 1"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer"
            >
              <span>Lanjut ke Petunjuk Pengerjaan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Quiet bottom breathing space */}
        <div className="h-40 sm:h-48" aria-hidden="true" />
      </main>
    </div>
  );
};
