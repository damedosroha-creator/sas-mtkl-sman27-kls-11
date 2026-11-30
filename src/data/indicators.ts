import { IndicatorId, IndicatorInfo } from '../types/exam';

export const INDICATORS: Record<IndicatorId, IndicatorInfo> = {
  1: {
    id: 1,
    topicGroup: 'Polinomial',
    code: 'IND-01',
    title: 'Pembagian Polinomial oleh Kuadratik',
    description:
      'Menentukan hasil bagi dan sisa pembagian suatu polinomial oleh polinomial berderajat dua.',
  },
  2: {
    id: 2,
    topicGroup: 'Polinomial',
    code: 'IND-02',
    title: 'Faktor dan Akar Persamaan Polinomial',
    description:
      'Menentukan faktor-faktor linear dan akar-akar real persamaan polinomial berderajat tiga atau lebih.',
  },
  3: {
    id: 3,
    topicGroup: 'Polinomial',
    code: 'IND-03',
    title: 'Teorema Sisa & Penentuan Koefisien',
    description:
      'Menggunakan Teorema Sisa untuk menentukan koefisien yang belum diketahui pada polinomial.',
  },
  4: {
    id: 4,
    topicGroup: 'Polinomial',
    code: 'IND-04',
    title: 'Faktor & Akar dengan Informasi Satu Akar',
    description:
      'Menentukan parameter, faktor linear, dan akar-akar lainnya apabila salah satu akar persamaan diketahui.',
  },
  5: {
    id: 5,
    topicGroup: 'Polinomial',
    code: 'IND-05',
    title: 'Akar Polinomial dengan Informasi Dua Faktor',
    description:
      'Menentukan koefisien dan seluruh akar polinomial (x₁, x₂, x₃) berdasarkan dua faktor yang diketahui dan relasi Vieta.',
  },
  6: {
    id: 6,
    topicGroup: 'Penerapan Polinomial',
    code: 'IND-06',
    title: 'Aplikasi Polinomial Konteks Geometri Balok',
    description:
      'Memodelkan volume balok berdimensi aljabar serta mengevaluasi kelayakan ukuran panjang, lebar, dan tinggi.',
  },
  7: {
    id: 7,
    topicGroup: 'Matriks',
    code: 'IND-07',
    title: 'Operasi & Determinan Matriks Ordo 3 × 3',
    description:
      'Menyelesaikan pengurangan matriks ordo 3 × 3, kombinasi aljabar, serta menentukan determinan matriks hasilnya.',
  },
  8: {
    id: 8,
    topicGroup: 'Matriks',
    code: 'IND-08',
    title: 'Persamaan & Invers Matriks Ordo 2 × 2',
    description:
      'Menentukan matriks X yang memenuhi persamaan matriks AX = B atau XA = B menggunakan invers matriks ordo 2 × 2.',
  },
  9: {
    id: 9,
    topicGroup: 'Trigonometri & Grafik',
    code: 'IND-09',
    title: 'Grafik Fungsi Trigonometri & Pemodelan TKA',
    description:
      'Menginterpretasikan grafik fungsi sinus/kosinus dan menyelesaikan permasalahan kontekstual trigonometri tipe TKA.',
  },
  10: {
    id: 10,
    topicGroup: 'Geometri & Sudut',
    code: 'IND-10',
    title: 'Geometri Bangun Datar, Diagonal & Kosinus Sudut',
    description:
      'Menentukan nilai perbandingan trigonometri sudut pada jajar genjang atau segiempat dari panjang sisi dan diagonal.',
  },
  11: {
    id: 11,
    topicGroup: 'Vektor & Bearing',
    code: 'IND-11',
    title: 'Aplikasi Vektor & Sudut Bearing Pelayaran',
    description:
      'Menganalisis perpindahan, arah bearing (000°–360°), kecepatan, waktu tempuh, dan jarak antarkapal.',
  },
  12: {
    id: 12,
    topicGroup: 'Segitiga & Trigonometri',
    code: 'IND-12',
    title: 'Sudut Istimewa/Majemuk & Aturan Sinus–Cosinus',
    description:
      'Menghitung nilai eksak fungsi trigonometri dan menentukan unsur segitiga menggunakan aturan sinus, cosinus, serta luas segitiga.',
  },
};

export const INDICATOR_LIST: IndicatorInfo[] = Object.values(INDICATORS);
