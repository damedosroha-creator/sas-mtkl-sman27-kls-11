import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { StudentProfile } from '../types/exam';

interface InstructionsPageProps {
  student: StudentProfile;
  onStartExam: () => void;
  onBackToLogin: () => void;
}

export const InstructionsPage: React.FC<InstructionsPageProps> = ({
  student,
  onStartExam,
  onBackToLogin,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Control Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToLogin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Ubah Identitas</span>
          </button>

          <button
            type="button"
            onClick={onStartExam}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Mulai Kerjakan Soal</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="text-xs font-medium text-teal-700">
            Peserta: {student.fullName} · Kelas {student.className}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Petunjuk & Ketentuan Pengerjaan
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Bacalah aturan asesmen dan skema pembobotan nilai di bawah ini sebelum memulai timer 90 menit.
          </p>

          {/* Primary Top CTA inside instructions */}
          <div className="mt-5 pb-6 border-b border-slate-200">
            <button
              type="button"
              onClick={onStartExam}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Mulai Asesmen (90 Menit)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Composition & Weights Table */}
          <div className="mt-6">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 mb-3">
              Struktur 35 Soal & Pembobotan Nilai (Skala 0–100)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Bentuk Soal</th>
                    <th className="px-4 py-3 font-semibold tabular-nums">Jumlah</th>
                    <th className="px-4 py-3 font-semibold tabular-nums">Bobot / Soal</th>
                    <th className="px-4 py-3 font-semibold">Ketentuan Penilaian</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-900">1. Pilihan Ganda Biasa</td>
                    <td className="px-4 py-3 tabular-nums">9 soal (No. 1–9)</td>
                    <td className="px-4 py-3 tabular-nums">2,0 poin (18)</td>
                    <td className="px-4 py-3">Memilih tepat satu opsi benar (A–E).</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-900">2. Pilihan Ganda Kompleks</td>
                    <td className="px-4 py-3 tabular-nums">9 soal (No. 10–18)</td>
                    <td className="px-4 py-3 tabular-nums">3,0 poin (27)</td>
                    <td className="px-4 py-3">Pilih seluruh opsi benar. Tidak ada nilai parsial.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-900">3. Benar / Salah</td>
                    <td className="px-4 py-3 tabular-nums">8 soal (No. 19–26)</td>
                    <td className="px-4 py-3 tabular-nums">3,5 poin (28)</td>
                    <td className="px-4 py-3">Menentukan Benar/Salah pada 3 pernyataan; wajib tepat ketiganya.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-slate-900">4. Menjodohkan</td>
                    <td className="px-4 py-3 tabular-nums">9 soal (No. 27–35)</td>
                    <td className="px-4 py-3 tabular-nums">3,0 poin (27)</td>
                    <td className="px-4 py-3">Memasangkan keempat pernyataan kiri dengan pasangan kanan secara tepat.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Rules */}
          <div className="mt-6 space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
              Aturan Pengerjaan
            </h2>
            <p>
              1. Seluruh tombol navigasi soal, panel daftar nomor, narator suara Mr Jo, tombol reset progres, dan tombol KUMPULKAN berada di bagian atas halaman untuk mencegah salah klik.
            </p>
            <p>
              2. Waktu pengerjaan adalah 90 menit. Jika halaman dimuat ulang, waktu akan tetap berjalan sesuai sisa waktu tersimpan dan tidak kembali ke 90 menit.
            </p>
            <p>
              3. Apabila waktu mencapai 00:00, sistem akan mengumpulkan seluruh jawaban Anda secara otomatis.
            </p>
            <p>
              4. Setelah pengumpulan selesai, nilai akhir langsung ditampilkan. Kunci jawaban serta pembahasan sistematis hanya dapat diakses melalui Mode Guru (Mr Jo).
            </p>
          </div>
        </div>

        {/* Quiet bottom breathing space */}
        <div className="h-40 sm:h-48" aria-hidden="true" />
      </main>
    </div>
  );
};
