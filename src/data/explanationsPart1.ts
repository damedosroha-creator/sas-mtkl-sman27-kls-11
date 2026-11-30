import { QuestionExplanation } from '../types/exam';

export const EXPLANATIONS_PART_1: Record<number, QuestionExplanation> = {
  1: {
    questionId: 1,
    konsepDasar:
      'Algoritma pembagian suku banyak (polinomial) oleh pembagi berderajat dua menggunakan metode pembagian bersusun atau Horner-Kino.',
    landasanTeoretis:
      'Untuk setiap polinomial $P(x)$ berderajat $n$ dan pembagi $D(x)$ berderajat $m \\le n$, terdapat secara tunggal hasil bagi $H(x)$ berderajat $(n - m)$ dan sisa $S(x)$ berderajat kurang dari $m$ sedemikian sehingga $P(x) = D(x) \\cdot H(x) + S(x)$.',
    rumusPenting: [
      'P(x) = D(x) \\cdot H(x) + S(x)',
      '\\deg(S) < \\deg(D) \\implies \\deg(S) \\le 1 \\text{ untuk } \\deg(D) = 2',
    ],
    diketahui: [
      '$P(x) = 3x^3 + 4x^2 + 8x - 1$',
      '$D(x) = x^2 + 2x + 3$',
    ],
    ditanyakan: 'Hasil bagi $H(x)$ dan sisa pembagian $S(x)$.',
    langkahPenyelesaian: [
      'Bagi suku berpangkat tertinggi $P(x)$ dengan suku tertinggi $D(x)$: $\\dfrac{3x^3}{x^2} = 3x$.',
      'Kalikan $3x$ dengan $D(x)$: $3x(x^2 + 2x + 3) = 3x^3 + 6x^2 + 9x$.',
      'Kurangkan dari $P(x)$: $(3x^3 + 4x^2 + 8x - 1) - (3x^3 + 6x^2 + 9x) = -2x^2 - x - 1$.',
      'Bagi suku tertinggi sisa sementara dengan $x^2$: $\\dfrac{-2x^2}{x^2} = -2$.',
      'Kalikan $-2$ dengan $D(x)$: $-2(x^2 + 2x + 3) = -2x^2 - 4x - 6$.',
      'Kurangkan kembali: $(-2x^2 - x - 1) - (-2x^2 - 4x - 6) = 3x + 5$.',
      'Karena derajat $3x + 5$ adalah $1$ (kurang dari derajat pembagi $2$), proses pembagian berhenti.',
    ],
    hasilAkhir: '$H(x) = 3x - 2$ dan $S(x) = 3x + 5$.',
    analisisJawaban: [
      'A (Benar): Sesuai hasil pembagian bersusun $(3x - 2)(x^2 + 2x + 3) + (3x + 5) = 3x^3 + 4x^2 + 8x - 1$.',
      'B (Salah): Terjadi kekeliruan tanda pada suku konstanta hasil bagi ($+2$ alih-alih $-2$).',
      'C (Salah): Terjadi kekeliruan saat mengurangkan $8x - 9x$ menjadi $+17x$.',
      'D (Salah): Kesalahan menentukan koefisien suku kedua hasil bagi.',
      'E (Salah): Tanda koefisien $x$ pada sisa pembagian terbalik menjadi $-3x$.',
    ],
    highlights: {
      rumusUtama: '$P(x) = D(x) \\cdot H(x) + S(x)$ dengan $\\deg(S) < \\deg(D)$',
      sifatPenting: 'Pembagi berderajat $2$ selalu menghasilkan sisa berbentuk linear $ax + b$ (maksimal derajat $1$).',
      trikPenyelesaian: 'Selalu uji kembali dengan mengalikan $D(x) \\cdot H(x) + S(x)$ untuk memastikan koefisien cocok.',
      kesalahanUmum: 'Lupa mengubah tanda seluruh suku pengurang saat melakukan pengurangan bersusun.',
    },
  },
  2: {
    questionId: 2,
    konsepDasar:
      'Menentukan faktor linear dan akar-akar persamaan polinomial berderajat tiga menggunakan Teorema Faktor dan Teorema Akar Rasional.',
    landasanTeoretis:
      'Jika $P(x) = a_n x^n + \\dots + a_0$ memiliki akar rasional $\\dfrac{p}{q}$ (saling prima), maka $p$ membagi $a_0$ dan $q$ membagi $a_n$. Jika $P(c) = 0$, maka $(x - c)$ merupakan faktor linear $P(x)$.',
    rumusPenting: [
      'P(c) = 0 \\iff (x - c) \\text{ adalah faktor dari } P(x)',
      'x_1 + x_2 + x_3 = -\\dfrac{b}{a}, \\quad x_1 x_2 x_3 = -\\dfrac{d}{a}',
    ],
    diketahui: [
      'Persamaan kubik: $x^3 - 3x^2 - 6x + 8 = 0$',
      'Urutan akar: $x_1 < x_2 < x_3$',
    ],
    ditanyakan: 'Nilai dari $x_3^2 - 2x_1 x_2 + x_3$.',
    langkahPenyelesaian: [
      'Uji kandidat akar bulat dari faktor $8$: $\\pm 1, \\pm 2, \\pm 4, \\pm 8$.',
      'Untuk $x = 1$: $1^3 - 3(1)^2 - 6(1) + 8 = 1 - 3 - 6 + 8 = 0$, sehingga $(x - 1)$ adalah faktor.',
      'Bagi $x^3 - 3x^2 - 6x + 8$ dengan $(x - 1)$ menggunakan skema Horner untuk koefisien $[1, -3, -6, 8]$ dengan $x = 1$: diperoleh koefisien hasil bagi $[1, -2, -8]$ dan sisa $0$.',
      'Faktorkan hasil bagi kuadrat: $x^2 - 2x - 8 = (x - 4)(x + 2) = 0$.',
      'Diperoleh ketiga akar persamaan: $x = -2$, $x = 1$, dan $x = 4$.',
      'Karena $x_1 < x_2 < x_3$, maka $x_1 = -2$, $x_2 = 1$, dan $x_3 = 4$.',
      'Substitusikan ke ekspresi yang ditanyakan: $x_3^2 - 2x_1 x_2 + x_3 = 4^2 - 2(-2)(1) + 4 = 16 + 4 + 4 = 24$.',
    ],
    hasilAkhir: '$24$.',
    analisisJawaban: [
      'A (Salah): Terjadi bila keliru menghitung $-2(-2)(1)$ sebagai $-4$.',
      'B (Salah): Mengabaikan suku $-2x_1 x_2 + x_3$ atau salah menukar $x_1$ dan $x_3$.',
      'C (Salah): Lupa menambahkan $+x_3 = 4$ pada tahap akhir.',
      'D (Benar): $4^2 - 2(-2)(1) + 4 = 16 + 4 + 4 = 24$.',
      'E (Salah): Kesalahan tanda pada penentuan salah satu akar.',
    ],
    highlights: {
      rumusUtama: '$P(x) = (x - x_1)(x - x_2)(x - x_3)$',
      sifatPenting: 'Jika jumlah seluruh koefisien polinomial sama dengan $0$, maka $x = 1$ pasti merupakan salah satu akarnya.',
      trikPenyelesaian: 'Cek $x = 1$ terlebih dahulu: $1 - 3 - 6 + 8 = 0$, sangat menghemat waktu!',
      kesalahanUmum: 'Salah mengurutkan akar bilangan negatif sehingga $x_1$ tertukar dengan $x_2$.',
    },
  },
  3: {
    questionId: 3,
    konsepDasar:
      'Penerapan Teorema Sisa untuk pembagi linear berbentuk $(x - k)$ dan $(ax - b)$ guna membentuk sistem persamaan linear dua variabel.',
    landasanTeoretis:
      'Menurut Teorema Sisa, jika polinomial $P(x)$ dibagi oleh $(ax - b)$, maka sisa pembagiannya adalah $S = P\\left(\\dfrac{b}{a}\\right)$.',
    rumusPenting: [
      'P(x) \\div (x - c) \\implies S = P(c)',
      'P(x) \\div (ax - b) \\implies S = P\\left(\\dfrac{b}{a}\\right)',
    ],
    diketahui: [
      '$P(x) = 2x^3 + 5x^2 + ax + b$',
      'Dibagi $(x + 1)$ bersisa $1 \\implies P(-1) = 1$',
      'Dibagi $(x - 2)$ bersisa $43 \\implies P(2) = 43$',
    ],
    ditanyakan: 'Sisa pembagian $P(x)$ oleh $(2x - 1)$, yaitu $P\\left(\\dfrac{1}{2}\\right)$.',
    langkahPenyelesaian: [
      'Substitusi $x = -1$: $P(-1) = 2(-1)^3 + 5(-1)^2 + a(-1) + b = 1 \\implies -2 + 5 - a + b = 1 \\implies -a + b = -2$ (Persamaan 1).',
      'Substitusi $x = 2$: $P(2) = 2(2)^3 + 5(2)^2 + a(2) + b = 43 \\implies 16 + 20 + 2a + b = 43 \\implies 2a + b = 7$ (Persamaan 2).',
      'Kurangkan Persamaan 1 dari Persamaan 2: $(2a + b) - (-a + b) = 7 - (-2) \\implies 3a = 9 \\implies a = 3$.',
      'Substitusi $a = 3$ ke Persamaan 1: $-3 + b = -2 \\implies b = 1$.',
      'Dengan demikian, polinomial lengkapnya adalah $P(x) = 2x^3 + 5x^2 + 3x + 1$.',
      'Untuk pembagi $(2x - 1)$, pembuat nolnya adalah $x = \\dfrac{1}{2}$. Hitung $P\\left(\\dfrac{1}{2}\\right)$:',
      '$P\\left(\\dfrac{1}{2}\\right) = 2\\left(\\dfrac{1}{8}\\right) + 5\\left(\\dfrac{1}{4}\\right) + 3\\left(\\dfrac{1}{2}\\right) + 1 = \\dfrac{1}{4} + \\dfrac{5}{4} + \\dfrac{6}{4} + \\dfrac{4}{4} = \\dfrac{16}{4} = 4$.',
    ],
    hasilAkhir: '$4$.',
    analisisJawaban: [
      'A (Salah): Nilai $1$ adalah nilai $b$ atau sisa saat dibagi $(x + 1)$, bukan oleh $(2x - 1)$.',
      'B (Salah): Kesalahan substitusi pecahan $\\left(\\frac{1}{2}\\right)^3$.',
      'C (Benar): $P(1/2) = 0{,}25 + 1{,}25 + 1{,}5 + 1 = 4$.',
      'D (Salah): $7$ adalah nilai $2a + b$, bukan sisa pembagian akhir.',
      'E (Salah): $11$ adalah nilai $P(1)$ (sisa bila dibagi $x - 1$), bukan $(2x - 1)$.',
    ],
    highlights: {
      rumusUtama: 'Pembagi $(ax - b)$ memiliki sisa $P(b/a)$.',
      sifatPenting: 'Dua informasi sisa pembagian cukup untuk menentukan tepat dua koefisien yang tidak diketahui.',
      trikPenyelesaian: 'Samakan penyebut menjadi per-$4$ saat menghitung nilai polinomial pada $x = 1/2$.',
      kesalahanUmum: 'Keliru menyamakan pembuat nol $(2x - 1)$ menjadi $x = -1/2$ atau $x = 1$.',
    },
  },
  4: {
    questionId: 4,
    konsepDasar:
      'Menentukan parameter persamaan polinomial berdasarkan satu akar yang diketahui, lalu menurunkan bentuk simetri akar menggunakan faktorisasi dan rumus Vieta.',
    landasanTeoretis:
      'Jika $x_1$ merupakan akar persamaan $P(x) = 0$, maka $P(x_1) = 0$ dan $P(x)$ dapat dibagi habis oleh $(x - x_1)$ menghasilkan persamaan kuadrat untuk dua akar sisanya.',
    rumusPenting: [
      'x_2^2 + x_3^2 = (x_2 + x_3)^2 - 2x_2 x_3',
      'ax^2 + bx + c = 0 \\implies x_2 + x_3 = -\\dfrac{b}{a}, \\; x_2 x_3 = \\dfrac{c}{a}',
    ],
    diketahui: [
      'Persamaan: $2x^3 + px^2 - 13x + 6 = 0$',
      'Salah satu akar adalah $x_1 = 2$',
      'Akar lainnya adalah $x_2$ dan $x_3$',
    ],
    ditanyakan: 'Nilai dari $4(x_2^2 + x_3^2) + p$.',
    langkahPenyelesaian: [
      'Karena $x_1 = 2$ adalah akar, substitusi $x = 2$ harus menghasilkan $0$:',
      '$2(2)^3 + p(2)^2 - 13(2) + 6 = 0 \\implies 16 + 4p - 26 + 6 = 0 \\implies 4p - 4 = 0 \\implies p = 1$.',
      'Persamaan menjadi $2x^3 + x^2 - 13x + 6 = 0$.',
      'Bagi polinomial dengan $(x - 2)$ menggunakan Horner untuk koefisien $[2, 1, -13, 6]$ dengan $x = 2$: diperoleh hasil bagi $2x^2 + 5x - 3 = 0$.',
      'Faktorkan $2x^2 + 5x - 3 = (2x - 1)(x + 3) = 0$, sehingga diperoleh $x_2 = \\dfrac{1}{2}$ dan $x_3 = -3$.',
      'Hitung $x_2^2 + x_3^2 = \\left(\\dfrac{1}{2}\\right)^2 + (-3)^2 = \\dfrac{1}{4} + 9 = \\dfrac{37}{4}$.',
      'Maka $4(x_2^2 + x_3^2) + p = 4\\left(\\dfrac{37}{4}\\right) + 1 = 37 + 1 = 38$.',
    ],
    hasilAkhir: '$38$.',
    analisisJawaban: [
      'A (Salah): Terjadi apabila salah memfaktorkan $2x^2 + 5x - 3$ menjadi $(2x+1)(x-3)$ atau salah tanda pada $p$.',
      'B (Salah): Kesalahan menghitung $(1/2)^2$ atau lupa mengalikan $4$.',
      'C (Salah): $37$ belum ditambah dengan nilai $p = 1$.',
      'D (Benar): $4(1/4 + 9) + 1 = 37 + 1 = 38$.',
      'E (Salah): Terjadi jika menganggap $p = 5$ akibat salah hitung konstanta.',
    ],
    highlights: {
      rumusUtama: '$x_2^2 + x_3^2 = (x_2 + x_3)^2 - 2x_2 x_3$',
      sifatPenting: 'Setelah menentukan $p$, pembagian Horner langsung mereduksi persamaan kubik menjadi persamaan kuadrat.',
      trikPenyelesaian: 'Untuk faktor kuadrat $2x^2 + 5x - 3$, kita bisa langsung memakai Vieta tanpa mencari akar satu per satu.',
      kesalahanUmum: 'Lupa menambahkan kembali nilai $p$ pada hasil akhir $4(x_2^2 + x_3^2) + p$.',
    },
  },
  5: {
    questionId: 5,
    konsepDasar:
      'Aplikasi persamaan polinomial pada masalah geometri ruang (volume balok) disertai penentuan ukuran nyata dan luas permukaan.',
    landasanTeoretis:
      'Volume balok dengan panjang $p$, lebar $l$, dan tinggi $t$ adalah $V = p \\cdot l \\cdot t$, sedangkan luas permukaannya adalah $L = 2(pl + pt + lt)$. Setiap ukuran fisik wajib bernilai positif.',
    rumusPenting: [
      'V = p \\cdot l \\cdot t',
      'L_{\\text{permukaan}} = 2(pl + pt + lt)',
    ],
    diketahui: [
      'Panjang $p = 5x\\text{ cm}$',
      'Lebar $l = (2x + 6)\\text{ cm} = 2(x + 3)\\text{ cm}$',
      'Tinggi $t = (3x + 9)\\text{ cm} = 3(x + 3)\\text{ cm}$',
      'Volume $V = 81.000\\text{ cm}^3$',
    ],
    ditanyakan: 'Luas permukaan seluruh sisi kotak balok.',
    langkahPenyelesaian: [
      'Susun persamaan volume: $5x \\cdot (2x + 6) \\cdot (3x + 9) = 81.000$.',
      'Faktorkan konstanta dari lebar dan tinggi: $5x \\cdot 2(x + 3) \\cdot 3(x + 3) = 81.000 \\implies 30x(x + 3)^2 = 81.000$.',
      'Bagi kedua ruas dengan $30$: $x(x + 3)^2 = 2.700$.',
      'Uji bilangan bulat positif faktor dari $2.700$: untuk $x = 12$, diperoleh $12 \\cdot (12 + 3)^2 = 12 \\cdot 225 = 2.700$ (memenuhi!).',
      'Secara aljabar: $x^3 + 6x^2 + 9x - 2700 = (x - 12)(x^2 + 18x + 225) = 0$. Karena $\\Delta = 18^2 - 4(1)(225) = -576 < 0$, maka $x = 12$ adalah satu-satunya solusi real.',
      'Tentukan dimensi sebenarnya: $p = 5(12) = 60\\text{ cm}$, $l = 2(12) + 6 = 30\\text{ cm}$, dan $t = 3(12) + 9 = 45\\text{ cm}$.',
      'Hitung luas permukaan: $L = 2(60 \\cdot 30 + 60 \\cdot 45 + 30 \\cdot 45) = 2(1.800 + 2.700 + 1.350) = 2(5.850) = 11.700\\text{ cm}^2$.',
    ],
    hasilAkhir: '$11.700\\text{ cm}^2$.',
    analisisJawaban: [
      'A (Salah): Terjadi jika tidak memfaktorkan $(2x+6)$ dengan benar atau salah nilai $x$.',
      'B (Salah): Nilai $10.800$ kurang satu pasang sisi atau salah hitung $30 \\times 45$.',
      'C (Benar): $2(1800 + 2700 + 1350) = 11.700\\text{ cm}^2$.',
      'D (Salah): Kesalahan pembagian saat menyederhanakan $81.000 / 30$.',
      'E (Salah): Terjadi jika menganggap $p, l, t$ bernilai lebih besar.',
    ],
    highlights: {
      rumusUtama: '$V = 30x(x + 3)^2 \\implies x(x + 3)^2 = 2700$',
      sifatPenting: 'Memfaktorkan koefisien $(2x+6) = 2(x+3)$ dan $(3x+9) = 3(x+3)$ menyederhanakan kubik secara drastis.',
      trikPenyelesaian: 'Selalu cek kelayakan $p > 0, l > 0, t > 0$ dan buktikan tidak ada akar real lain dengan diskriminan kuadrat.',
      kesalahanUmum: 'Lupa faktor pengali $2$ di depan rumus luas permukaan $2(pl + pt + lt)$.',
    },
  },
  6: {
    questionId: 6,
    konsepDasar:
      'Operasi pengurangan matriks berordo $3 \\times 3$ dan perhitungan determinan matriks hasil menggunakan metode ekspansi kofaktor atau aturan Sarrus.',
    landasanTeoretis:
      'Pengurangan dua matriks berordo sama dilakukan dengan mengurangkan elemen-elemen yang seletak: $(A - B)_{ij} = A_{ij} - B_{ij}$. Determinan matriks $3 \\times 3$ dihitung melalui ekspansi baris/kolom atau Sarrus.',
    rumusPenting: [
      'C_{ij} = A_{ij} - B_{ij}',
      '\\det(C) = c_{11}(c_{22}c_{33}-c_{23}c_{32}) - c_{12}(c_{21}c_{33}-c_{23}c_{31}) + c_{13}(c_{21}c_{32}-c_{22}c_{31})',
    ],
    diketahui: [
      '$A = \\begin{pmatrix} 2 & 4 & -1 \\\\ 3 & 3 & -2 \\\\ -2 & 2 & 5 \\end{pmatrix}$',
      '$B = \\begin{pmatrix} 1 & 2 & -4 \\\\ 0 & 1 & -3 \\\\ -3 & 1 & 2 \\end{pmatrix}$',
      '$C = A - B$',
    ],
    ditanyakan: 'Nilai $\\det(C)$.',
    langkahPenyelesaian: [
      'Hitung setiap elemen matriks $C = A - B$:',
      'Baris 1: $[2 - 1, \\; 4 - 2, \\; -1 - (-4)] = [1, \\; 2, \\; 3]$.',
      'Baris 2: $[3 - 0, \\; 3 - 1, \\; -2 - (-3)] = [3, \\; 2, \\; 1]$.',
      'Baris 3: $[-2 - (-3), \\; 2 - 1, \\; 5 - 2] = [1, \\; 1, \\; 3]$.',
      'Sehingga $C = \\begin{pmatrix} 1 & 2 & 3 \\\\ 3 & 2 & 1 \\\\ 1 & 1 & 3 \\end{pmatrix}$.',
      'Hitung $\\det(C)$ dengan aturan Sarrus:',
      'Jumlah hasil kali diagonal utama: $(1\\cdot 2\\cdot 3) + (2\\cdot 1\\cdot 1) + (3\\cdot 3\\cdot 1) = 6 + 2 + 9 = 17$.',
      'Jumlah hasil kali diagonal sekunder: $(3\\cdot 2\\cdot 1) + (1\\cdot 1\\cdot 1) + (2\\cdot 3\\cdot 3) = 6 + 1 + 18 = 25$.',
      'Jadi $\\det(C) = 17 - 25 = -8$.',
    ],
    hasilAkhir: '$-8$.',
    analisisJawaban: [
      'A (Salah): Kesalahan tanda pada pengurangan entri negatif $A_{13} - B_{13}$.',
      'B (Benar): $17 - 25 = -8$.',
      'C (Salah): Kesalahan perkalian salah satu diagonal Sarrus.',
      'D (Salah): Terbalik mengurangkan diagonal sekunder dikurangi diagonal utama ($25 - 17 = 8$).',
      'E (Salah): Terjadi jika menjumlahkan $A + B$ atau salah menghitung entri baris ke-3.',
    ],
    highlights: {
      rumusUtama: '$\\det(C) = \\sum \\text{diagonal utama} - \\sum \\text{diagonal sekunder}$',
      sifatPenting: 'Hati-hati bahwa $\\det(A - B) \\neq \\det(A) - \\det(B)$ pada umumnya; wajib mengurangkan matriks terlebih dahulu.',
      trikPenyelesaian: 'Kurangkan matriks elemen per elemen secara cermat, terutama saat mengurangkan bilangan negatif seperti $-1 - (-4) = 3$.',
      kesalahanUmum: 'Mengira $\\det(A - B) = \\det(A) - \\det(B)$ atau terbalik urutan pengurangan Sarrus.',
    },
  },
  7: {
    questionId: 7,
    konsepDasar:
      'Penyelesaian persamaan matriks berordo $2 \\times 2$ berbentuk $AX = Y$ menggunakan invers matriks dan sifat determinan perkalian matriks.',
    landasanTeoretis:
      'Jika $\\det(A) \\neq 0$, maka matriks $A$ memiliki invers $A^{-1} = \\dfrac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. Pada persamaan $AX = Y$, pengalian dari kiri dengan $A^{-1}$ menghasilkan $X = A^{-1}Y$.',
    rumusPenting: [
      'AX = Y \\implies X = A^{-1} Y',
      '\\det(AX) = \\det(A) \\cdot \\det(X) = \\det(Y)',
    ],
    diketahui: [
      '$A = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$',
      '$Y = \\begin{pmatrix} -8 & 8 \\\\ 10 & 25 \\end{pmatrix}$',
      '$AX = Y$',
    ],
    ditanyakan: 'Nilai $\\det(X)$.',
    langkahPenyelesaian: [
      'Hitung determinan $A$: $\\det(A) = 2(3) - (-1)(1) = 6 + 1 = 7$.',
      'Tentukan invers matriks $A$: $A^{-1} = \\dfrac{1}{7} \\begin{pmatrix} 3 & 1 \\\\ -1 & 2 \\end{pmatrix}$.',
      'Hitung $X = A^{-1}Y = \\dfrac{1}{7} \\begin{pmatrix} 3 & 1 \\\\ -1 & 2 \\end{pmatrix} \\begin{pmatrix} -8 & 8 \\\\ 10 & 25 \\end{pmatrix}$.',
      'Lakukan perkalian baris-kolom: $X = \\dfrac{1}{7} \\begin{pmatrix} 3(-8)+1(10) & 3(8)+1(25) \\\\ -1(-8)+2(10) & -1(8)+2(25) \\end{pmatrix} = \\dfrac{1}{7} \\begin{pmatrix} -14 & 49 \\\\ 28 & 42 \\end{pmatrix} = \\begin{pmatrix} -2 & 7 \\\\ 4 & 6 \\end{pmatrix}$.',
      'Hitung $\\det(X) = (-2)(6) - (7)(4) = -12 - 28 = -40$.',
      'Verifikasi cepat dengan sifat determinan: $\\det(Y) = (-8)(25) - (8)(10) = -200 - 80 = -280$, sehingga $\\det(X) = \\dfrac{\\det(Y)}{\\det(A)} = \\dfrac{-280}{7} = -40$.',
    ],
    hasilAkhir: '$-40$.',
    analisisJawaban: [
      'A (Benar): $\\det(X) = (-2)(6) - (7)(4) = -40$.',
      'B (Salah): Kesalahan tanda pada $-12 + 28 = 16$ atau lupa tanda negatif pada $Y_{11}$.',
      'C (Salah): Terjadi jika tidak membagi atau keliru menentukan elemen $X_{11}$.',
      'D (Salah): Kesalahan tanda pada $\\det(Y)$ atau $\\det(A)$.',
      'E (Salah): Terbalik menghitung diagonal sekunder dikurangi diagonal utama ($28 - (-12) = 40$).',
    ],
    highlights: {
      rumusUtama: '$AX = Y \\implies X = A^{-1}Y$ dan $\\det(X) = \\dfrac{\\det(Y)}{\\det(A)}$',
      sifatPenting: 'Perkalian matriks tidak komutatif; $A^{-1}$ wajib dikalikan dari sisi kiri.',
      trikPenyelesaian: 'Jika yang ditanya hanya $\\det(X)$, sifat $\\det(AX) = \\det(A)\\det(X)$ memberi jalan verifikasi super cepat!',
      kesalahanUmum: 'Salah mengalikan dari kanan ($Y A^{-1}$) atau lupa mengubah tanda $b$ dan $c$ saat membentuk adjoin $2 \\times 2$.',
    },
  },
  8: {
    questionId: 8,
    konsepDasar:
      'Menginterpretasikan parameter grafik fungsi trigonometri sinus dan kosinus (amplitudo, periode, pergeseran fase, dan pergeseran vertikal).',
    landasanTeoretis:
      'Bentuk umum fungsi sinus adalah $y = A\\sin(B(x - x_0)) + D = A\\sin(Bx - \\phi) + D$, dengan amplitudo $|A| = \\dfrac{y_{\\text{maks}} - y_{\\text{min}}}{2}$, garis tengah $D = \\dfrac{y_{\\text{maks}} + y_{\\text{min}}}{2}$, dan periode $T = \\dfrac{360^\\circ}{B}$.',
    rumusPenting: [
      'A = \\dfrac{y_{\\text{maks}} - y_{\\text{min}}}{2}, \\quad D = \\dfrac{y_{\\text{maks}} + y_{\\text{min}}}{2}',
      'T = \\dfrac{360^\\circ}{B}',
    ],
    diketahui: [
      'Nilai maksimum grafik $y_{\\text{maks}} = 4$ di $x = 75^\\circ$ dan $255^\\circ$',
      'Nilai minimum grafik $y_{\\text{min}} = -2$ di $x = 165^\\circ$',
      'Titik potong garis tengah saat kurva naik: $(30^\\circ, 1)$',
    ],
    ditanyakan: 'Persamaan grafik fungsi trigonometri tersebut.',
    langkahPenyelesaian: [
      'Tentukan pergeseran vertikal (garis tengah): $D = \\dfrac{4 + (-2)}{2} = \\dfrac{2}{2} = 1$.',
      'Tentukan amplitudo: $A = \\dfrac{4 - (-2)}{2} = \\dfrac{6}{2} = 3$.',
      'Tentukan periode dari dua puncak berurutan: $T = 255^\\circ - 75^\\circ = 180^\\circ$.',
      'Cari koefisien frekuensi $B$: $B = \\dfrac{360^\\circ}{T} = \\dfrac{360^\\circ}{180^\\circ} = 2$.',
      'Grafik sinus standar $y = \\sin u$ memotong garis tengah sambil bergerak naik saat $u = 0^\\circ$. Pada grafik, titik naik garis tengah berada di $x = 30^\\circ$.',
      'Jadi bentuk fungsinya adalah $y = 3\\sin(2(x - 30^\\circ)) + 1 = 3\\sin(2x - 60^\\circ) + 1$.',
      'Uji titik puncak $x = 75^\\circ$: $y = 3\\sin(150^\\circ - 60^\\circ) + 1 = 3\\sin 90^\\circ + 1 = 4$ (cocok!).',
    ],
    hasilAkhir: '$y = 3\\sin(2x - 60^\\circ) + 1$.',
    analisisJawaban: [
      'A (Salah): Pada $x = 30^\\circ$, $3\\sin(60^\\circ - 30^\\circ) + 1 = 2{,}5 \\neq 1$.',
      'B (Benar): Memenuhi seluruh titik kunci $(30^\\circ, 1)$, $(75^\\circ, 4)$, dan $(165^\\circ, -2)$.',
      'C (Salah): Periode pada opsi ini $360^\\circ$, bukan $180^\\circ$.',
      'D (Salah): Untuk kosinus, pada $x = 30^\\circ$ nilai $\\cos(0^\\circ) = 1 \\implies y = 4$ (puncak), bukan garis tengah $y = 1$.',
      'E (Salah): Amplitudo dan periodenya terbalik ($A=2, B=3$).',
    ],
    highlights: {
      rumusUtama: '$y = A\\sin(B(x - x_0)) + D$',
      sifatPenting: 'Pergeseran fase $x_0$ selalu dapat dibaca dari $B(x - x_0) = Bx - Bx_0$, bukan langsung $-x_0$ bila $B \\neq 1$.',
      trikPenyelesaian: 'Selalu uji satu titik puncak dari grafik ke persamaan opsi untuk konfirmasi cepat.',
      kesalahanUmum: 'Menulis $2x - 30^\\circ$ alih-alih $2(x - 30^\\circ) = 2x - 60^\\circ$.',
    },
  },
  9: {
    questionId: 9,
    konsepDasar:
      'Penerapan Aturan Cosinus pada segitiga dan sifat sudut berdekatan dalam jajar genjang yang saling berpelurus.',
    landasanTeoretis:
      'Pada $\\triangle ABD$, berlaku $BD^2 = AB^2 + AD^2 - 2\\cdot AB\\cdot AD\\cos\\angle BAD$. Pada jajar genjang $ABCD$, dua sudut berdekatan berjumlah $180^\\circ$ ($\\% \\angle BAD + \\angle ADC = 180^\\circ$), dan $\\cos(180^\\circ - \\theta) = -\\cos\\theta$.',
    rumusPenting: [
      'BD^2 = AB^2 + AD^2 - 2\\cdot AB \\cdot AD \\cos \\angle BAD',
      '\\cos(180^\\circ - \\theta) = -\\cos \\theta',
    ],
    diketahui: [
      'Jajar genjang $ABCD$',
      '$AB = 7\\text{ cm}$, $AD = 6\\text{ cm}$, diagonal $BD = 8\\text{ cm}$',
    ],
    ditanyakan: 'Nilai $\\cos \\angle ADC$.',
    langkahPenyelesaian: [
      'Tinjau $\\triangle ABD$ dengan sisi-sisi $AB = 7$, $AD = 6$, dan $BD = 8$.',
      'Terapkan Aturan Cosinus untuk mencari $\\cos \\angle BAD$:',
      '$\\cos \\angle BAD = \\dfrac{AB^2 + AD^2 - BD^2}{2 \\cdot AB \\cdot AD} = \\dfrac{7^2 + 6^2 - 8^2}{2 \\cdot 7 \\cdot 6}$.',
      '$\\cos \\angle BAD = \\dfrac{49 + 36 - 64}{84} = \\dfrac{21}{84} = \\dfrac{1}{4}$.',
      'Karena $AB \\parallel DC$, sudut $\\angle BAD$ dan $\\angle ADC$ adalah sudut dalam sepihak sehingga $\\angle ADC = 180^\\circ - \\angle BAD$.',
      'Maka $\\cos \\angle ADC = \\cos(180^\\circ - \\angle BAD) = -\\cos \\angle BAD = -\\dfrac{1}{4}$.',
    ],
    hasilAkhir: '$-\\dfrac{1}{4}$.',
    analisisJawaban: [
      'A (Salah): Kesalahan mengurangkan $49 + 36 - 64$ atau salah penyebut.',
      'B (Benar): $\\cos \\angle BAD = 1/4$, sehingga $\\cos \\angle ADC = -1/4$.',
      'C (Salah): Kesalahan faktor $2$ pada penyebut $2 \\cdot AB \\cdot AD$.',
      'D (Salah): $1/4$ adalah nilai $\\cos \\angle BAD$, bukan $\\cos \\angle ADC$.',
      'E (Salah): Terjadi jika menyangka sudut jajar genjang sama besar dengan sudut yang bersebelahan.',
    ],
    highlights: {
      rumusUtama: '$\\cos \\angle ADC = -\\cos \\angle BAD$ pada jajar genjang $ABCD$',
      sifatPenting: 'Sudut yang berhadapan pada jajar genjang sama besar, sedangkan sudut yang berdekatan saling berpelurus ($180^\\circ$).',
      trikPenyelesaian: 'Diagonal $BD$ berhadapan dengan sudut $A$ ($\\% \\angle BAD$), bukan sudut $D$. Gunakan hubungan berpelurus setelahnya.',
      kesalahanUmum: 'Langsung menjawab $+1/4$ tanpa memperhatikan bahwa yang ditanya adalah sudut berdekatan $\\angle ADC$.',
    },
  },
  10: {
    questionId: 10,
    konsepDasar:
      'Pemfaktoran polinomial kubik, penentuan akar-akar real, evaluasi nilai fungsi, serta penggunaan rumus jumlah dan hasil kali akar (Teorema Vieta).',
    landasanTeoretis:
      'Untuk persamaan $ax^3 + bx^2 + cx + d = 0$ dengan akar $x_1, x_2, x_3$: $x_1 + x_2 + x_3 = -b/a$, $x_1 x_2 + x_1 x_3 + x_2 x_3 = c/a$, dan $x_1 x_2 x_3 = -d/a$.',
    rumusPenting: [
      'x_1^2 + x_2^2 + x_3^2 = (x_1 + x_2 + x_3)^2 - 2(x_1 x_2 + x_1 x_3 + x_2 x_3)',
      'x_1 x_2 x_3 = -\\dfrac{d}{a}',
    ],
    diketahui: ['$P(x) = x^3 - 3x^2 - 6x + 8$'],
    ditanyakan: 'Pernyataan-pernyataan yang bernilai benar dari opsi A–E.',
    langkahPenyelesaian: [
      'Uji $x = 1$: $P(1) = 1 - 3 - 6 + 8 = 0$, sehingga $(x - 1)$ adalah faktor.',
      'Bagi $P(x)$ oleh $(x - 1)$ menghasilkan $x^2 - 2x - 8 = (x - 4)(x + 2)$.',
      'Jadi $P(x) = (x - 1)(x + 2)(x - 4)$, dengan akar-akar $-2, 1,$ dan $4$.',
      'Periksa masing-masing opsi menggunakan akar dan Teorema Vieta:',
      'Jumlah kuadrat akar: $(-2)^2 + 1^2 + 4^2 = 4 + 1 + 16 = 21$ (atau $3^2 - 2(-6) = 9 + 12 = 21$).',
      'Hasil kali akar: $(-2)(1)(4) = -8$.',
      'Nilai $P(3) = 3^3 - 3(3)^2 - 6(3) + 8 = 27 - 27 - 18 + 8 = -10$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, C, dan E**.',
    analisisJawaban: [
      'A (Benar): Pemfaktoran $P(x) = (x - 1)(x + 2)(x - 4)$ membuktikan $(x-1)$ dan $(x+2)$ adalah faktor linear.',
      'B (Salah): Akar ketiga adalah $x = 4$, bukan $x = -4$ ($P(-4) = -64 - 48 + 24 + 8 = -80 \\neq 0$).',
      'C (Benar): $x_1^2 + x_2^2 + x_3^2 = 4 + 1 + 16 = 21$.',
      'D (Salah): $x_1 x_2 x_3 = -d/a = -8/1 = -8$, bukan $8$.',
      'E (Benar): $P(3) = -10$.',
    ],
    highlights: {
      rumusUtama: '$x_1^2 + x_2^2 + x_3^2 = (-b/a)^2 - 2(c/a)$',
      sifatPenting: 'Tanda pada Vieta berselang-seling: $-b/a$, $+c/a$, $-d/a$.',
      trikPenyelesaian: 'Selalu cek $P(c) = 0$ langsung daripada menebak tanda akar pada faktor $(x - c)$.',
      kesalahanUmum: 'Lupa tanda minus pada $x_1 x_2 x_3 = -d/a$ sehingga mengira hasil kali akar $+8$.',
    },
  },
  11: {
    questionId: 11,
    konsepDasar:
      'Menentukan parameter polinomial dari satu akar yang diketahui, kemudian melakukan pemfaktoran lengkap dan menguji seluruh sifat akar-akarnya.',
    landasanTeoretis:
      'Jika $x = r$ merupakan akar persamaan $P(x) = 0$, maka $P(r) = 0$ dan hasil bagi $P(x) \\div (x - r)$ merupakan polinomial berderajat dua yang memuat dua akar sisanya.',
    rumusPenting: [
      'P(-3) = 0 \\implies p',
      'x_1 + x_2 + x_3 = -\\dfrac{b}{a}',
    ],
    diketahui: [
      '$2x^3 + px^2 + 7x - 6 = 0$',
      'Salah satu akar $x_1 = -3$',
    ],
    ditanyakan: 'Pernyataan-pernyataan yang bernilai benar dari opsi A–E.',
    langkahPenyelesaian: [
      'Substitusi $x = -3$: $2(-27) + p(9) + 7(-3) - 6 = 0 \\implies -54 + 9p - 21 - 6 = 0 \\implies 9p = 81 \\implies p = 9$.',
      'Persamaan menjadi $2x^3 + 9x^2 + 7x - 6 = 0$.',
      'Bagi dengan $(x + 3)$ menggunakan Horner pada $[2, 9, 7, -6]$ dengan $x = -3$: diperoleh hasil bagi $2x^2 + 3x - 2$.',
      'Faktorkan: $2x^2 + 3x - 2 = (2x - 1)(x + 2)$.',
      'Jadi $2x^3 + 9x^2 + 7x - 6 = (x + 3)(2x - 1)(x + 2) = 0$, dengan akar-akar $-3, -2,$ dan $\\dfrac{1}{2}$.',
      'Jumlah seluruh akar: $-3 + (-2) + \\dfrac{1}{2} = -\\dfrac{9}{2}$ (sesuai $-\\dfrac{p}{2} = -\\dfrac{9}{2}$).',
      'Jika dibagi $(x + 2)$, hasil baginya adalah $(x + 3)(2x - 1) = 2x^2 + 5x - 3$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, dan D**.',
    analisisJawaban: [
      'A (Benar): $p = 9$.',
      'B (Benar): Faktor lengkapnya $(x + 3)(2x - 1)(x + 2)$.',
      'C (Salah): Terdapat satu akar positif, yaitu $x = 1/2$.',
      'D (Benar): Jumlah akar $= -9/2$.',
      'E (Salah): Hasil bagi oleh $(x + 2)$ adalah $2x^2 + 5x - 3$, bukan $+3$.',
    ],
    highlights: {
      rumusUtama: '$2x^3 + 9x^2 + 7x - 6 = (x + 3)(2x - 1)(x + 2)$',
      sifatPenting: 'Urutan pembagian tidak mengubah faktor lain; hasil bagi oleh salah satu faktor adalah hasil kali faktor-faktor lainnya.',
      trikPenyelesaian: 'Cek jumlah akar dengan Vieta $-b/a = -9/2$ untuk memastikan tidak ada kesalahan perhitungan akar.',
      kesalahanUmum: 'Salah menentukan akar dari faktor $(2x - 1)$ sebagai $-1/2$.',
    },
  },
  12: {
    questionId: 12,
    konsepDasar:
      'Menentukan dua koefisien polinomial yang belum diketahui dari dua faktor linear serta menyelidiki akar ketiga.',
    landasanTeoretis:
      'Jika $(x + 1)$ dan $(x - 2)$ adalah faktor dari $P(x)$, maka $P(-1) = 0$ dan $P(2) = 0$. Hasil kali $(x + 1)(x - 2) = x^2 - x - 2$ habis membagi $P(x)$.',
    rumusPenting: [
      'P(-1) = 0 \\text{ dan } P(2) = 0',
      'x_1 + x_2 + x_3 = -a, \\quad x_1 x_2 x_3 = -b',
    ],
    diketahui: [
      '$x^3 + ax^2 - 8x + b = 0$',
      'Faktor yang diketahui: $(x + 1)$ dan $(x - 2)$',
    ],
    ditanyakan: 'Pernyataan-pernyataan yang bernilai benar dari opsi A–E.',
    langkahPenyelesaian: [
      'Dari faktor $(x + 1) \\implies x_1 = -1$: $(-1)^3 + a(-1)^2 - 8(-1) + b = 0 \\implies -1 + a + 8 + b = 0 \\implies a + b = -7$.',
      'Dari faktor $(x - 2) \\implies x_2 = 2$: $(2)^3 + a(2)^2 - 8(2) + b = 0 \\implies 8 + 4a - 16 + b = 0 \\implies 4a + b = 8$.',
      'Eliminasi $b$: $(4a + b) - (a + b) = 8 - (-7) \\implies 3a = 15 \\implies a = 5$.',
      'Substitusi ke $a + b = -7 \\implies b = -12$.',
      'Polinomialnya adalah $x^3 + 5x^2 - 8x - 12 = 0$.',
      'Gunakan Vieta jumlah akar: $x_1 + x_2 + x_3 = -a = -5 \\implies -1 + 2 + x_3 = -5 \\implies x_3 = -6$.',
      'Maka faktor ketiganya adalah $(x + 6)$, akar terkecil $-6$, akar terbesar $2$, selisih $2 - (-6) = 8$, dan hasil kali $(-6)(-1)(2) = 12$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, C, dan D**.',
    analisisJawaban: [
      'A (Benar): $a + b = 5 + (-12) = -7$.',
      'B (Salah): Karena akar ketiganya $-6$, faktor ketiganya adalah $(x + 6)$, bukan $(x - 6)$.',
      'C (Benar): Ketiga akar adalah $-6, -1, 2$, sehingga akar terkecil adalah $-6$.',
      'D (Benar): Selisih $= x_{\\text{maks}} - x_{\\text{min}} = 2 - (-6) = 8$.',
      'E (Salah): Hasil kali ketiga akar adalah $-b = -(-12) = 12$, bukan $-12$.',
    ],
    highlights: {
      rumusUtama: '$x_1 x_2 x_3 = -\\dfrac{b}{1} = -b$',
      sifatPenting: 'Setelah menemukan $a$, akar ketiga bisa langsung dicari lewat $x_1 + x_2 + x_3 = -a$ tanpa pembagian panjang lagi.',
      trikPenyelesaian: 'Selalu cek $x_1 x_2 + x_1 x_3 + x_2 x_3 = -8$: $(-1)(2)+(-1)(-6)+(2)(-6) = -2+6-12 = -8$ (terbukti!).',
      kesalahanUmum: 'Menukar faktor dari akar $-6$ menjadi $(x - 6)$ alih-alih $(x + 6)$.',
    },
  },
  13: {
    questionId: 13,
    konsepDasar:
      'Pemodelan polinomial untuk volume bangun ruang balok disertai analisis syarat domain fisik (kelayakan dimensi geometris positif).',
    landasanTeoretis:
      'Setiap ukuran panjang, lebar, dan tinggi bangun ruang harus bernilai positif ($> 0$). Akar persamaan aljabar yang menyebabkan salah satu sisi $\\le 0$ harus ditolak secara fisik.',
    rumusPenting: [
      'V = (x + 6)(x + 1)(2x - 4) = 72',
      'p > 0, \\; l > 0, \\; t > 0',
    ],
    diketahui: [
      '$p = (x + 6)\\text{ dm}$, $l = (x + 1)\\text{ dm}$, $t = (2x - 4)\\text{ dm}$',
      'Volume $V = 72\\text{ dm}^3$',
    ],
    ditanyakan: 'Evaluasi pemodelan polinomial, akar layak/tidak layak, dan ukuran akuarium.',
    langkahPenyelesaian: [
      'Syarat dimensi positif: $x + 6 > 0 \\implies x > -6$; $x + 1 > 0 \\implies x > -1$; dan $2x - 4 > 0 \\implies x > 2$. Irisan ketiganya adalah $x > 2$.',
      'Persamaan volume: $(x + 6)(x + 1)(2x - 4) = 72 \\implies 2(x + 6)(x + 1)(x - 2) = 72 \\implies (x + 6)(x + 1)(x - 2) = 36$.',
      'Jabarkan ruas kiri: $(x^2 + 7x + 6)(x - 2) - 36 = x^3 + 5x^2 - 8x - 48 = 0$.',
      'Uji $x = 3$: $27 + 45 - 24 - 48 = 0$ (atau $(9)(4)(1) = 36$), jadi $(x - 3)$ faktor.',
      'Bagi dengan $(x - 3)$: $x^2 + 8x + 16 = (x + 4)^2 = 0$, diperoleh akar kembar $x = -4$.',
      'Karena syarat fisik mengharuskan $x > 2$, maka $x = -4$ ditolak dan satu-satunya nilai layak adalah $x = 3$.',
      'Dimensi aktual: $p = 9\\text{ dm}$, $l = 4\\text{ dm}$, $t = 2(3) - 4 = 2\\text{ dm}$.',
      'Luas alas $= p \\cdot l = 9 \\cdot 4 = 36\\text{ dm}^2$. Total panjang 12 rusuk $= 4(p + l + t) = 4(9 + 4 + 2) = 60\\text{ dm}$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, D, dan E**.',
    analisisJawaban: [
      'A (Benar): Tinggi $(2x - 4) > 0$ menuntut $x > 2$.',
      'B (Benar): $x = -4$ memenuhi $x^3 + 5x^2 - 8x - 48 = 0$, tetapi menghasilkan dimensi negatif.',
      'C (Salah): Tinggi adalah $2(3) - 4 = 2\\text{ dm}$, bukan $4\\text{ dm}$.',
      'D (Benar): Luas alas $= 9 \\times 4 = 36\\text{ dm}^2$.',
      'E (Benar): Total panjang rusuk balok $= 4(9 + 4 + 2) = 60\\text{ dm}$.',
    ],
    highlights: {
      rumusUtama: 'Irisan syarat $p > 0, l > 0, t > 0$ menentukan domain layak $x > 2$',
      sifatPenting: 'Balok memiliki $4$ rusuk panjang, $4$ rusuk lebar, dan $4$ rusuk tinggi (total $12$ rusuk).',
      trikPenyelesaian: 'Selalu pilih syarat pertidaksamaan yang paling ketat ($x > 2$) sebagai batas kelayakan.',
      kesalahanUmum: 'Menggunakan luas permukaan balok tertutup padahal tangki tidak bertutup (meskipun di soal ini ditanya luas alas dan panjang rusuk).',
    },
  },
  14: {
    questionId: 14,
    konsepDasar:
      'Operasi pengurangan matriks $3 \\times 3$ berparameter, penentuan nilai parameter dari determinan, serta sifat-sifat determinan dan trace.',
    landasanTeoretis:
      'Untuk matriks persegi $R$ berordo $n \\times n$ dan skalar $c$, berlaku $\\det(cR) = c^n \\det(R)$ dan $\\det(R^T) = \\det(R)$. Matriks memiliki invers jika dan hanya jika $\\det(R) \\neq 0$.',
    rumusPenting: [
      '\\det(cR) = c^3 \\det(R) \\text{ untuk ordo } 3 \\times 3',
      '\\det(R^T) = \\det(R)',
    ],
    diketahui: [
      '$P = \\begin{pmatrix} k & 3 & 1 \\\\ 2 & 5 & -1 \\\\ 1 & 2 & 4 \\end{pmatrix}$, $Q = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & -2 \\\\ 2 & 0 & 1 \\end{pmatrix}$',
      '$R = P - Q$ dan $\\det(R) = 13$',
    ],
    ditanyakan: 'Pernyataan-pernyataan yang bernilai benar mengenai $R$.',
    langkahPenyelesaian: [
      'Hitung $R = P - Q = \\begin{pmatrix} k-1 & 2 & 0 \\\\ 1 & 3 & 1 \\\\ -1 & 2 & 3 \\end{pmatrix}$.',
      'Ekspansi kofaktor baris ke-1 untuk $\\det(R)$:',
      '$\\det(R) = (k - 1)(3\\cdot 3 - 1\\cdot 2) - 2(1\\cdot 3 - 1(-1)) + 0 = 7(k - 1) - 2(4) = 7k - 15$.',
      'Karena $\\det(R) = 13$, maka $7k - 15 = 13 \\implies 7k = 28 \\implies k = 4$.',
      'Substitusi $k = 4$: $R_{11} = 4 - 1 = 3$, sehingga diagonal utama $R$ adalah $[3, 3, 3]$.',
      'Trace matriks $R$: $\\operatorname{tr}(R) = 3 + 3 + 3 = 9$.',
      'Sifat determinan: $\\det(2R) = 2^3 \\det(R) = 8 \\cdot 13 = 104$, $\\det(R^T) = \\det(R) = 13$, dan karena $\\det(R) = 13 \\neq 0$, matriks $R$ nonsingular (punya invers).',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, dan D**.',
    analisisJawaban: [
      'A (Benar): $k = 4$.',
      'B (Benar): $\\operatorname{tr}(R) = 3 + 3 + 3 = 9$.',
      'C (Salah): $\\det(2R) = 2^3 \\cdot 13 = 104$, bukan $2 \\cdot 13 = 26$.',
      'D (Benar): $\\det(R) = 13 \\neq 0 \\implies R$ memiliki invers.',
      'E (Salah): $\\det(R^T) = \\det(R) = 13$, tidak berubah tanda.',
    ],
    highlights: {
      rumusUtama: '$\\det(cR) = c^n \\det(R)$ dengan $n$ adalah ordo matriks',
      sifatPenting: 'Transpos matriks tidak mengubah determinan: $\\det(R^T) = \\det(R)$.',
      trikPenyelesaian: 'Pilih baris atau kolom dengan angka $0$ terbanyak saat ekspansi kofaktor (di sini baris ke-1 punya entri $0$).',
      kesalahanUmum: 'Mengira $\\det(2R) = 2\\det(R)$ dan lupa memangkatkan $2$ dengan ordo $3$.',
    },
  },
  15: {
    questionId: 15,
    konsepDasar:
      'Pemodelan kontekstual fungsi kosinus untuk fenomena periodik (pasang surut air laut) serta penyelesaian pertidaksamaan trigonometri.',
    landasanTeoretis:
      'Fungsi $h(t) = D + A\\cos(\\omega t)$ memiliki periode $T = \\dfrac{360^\\circ}{\\omega}$, nilai maksimum $D + |A|$, dan nilai minimum $D - |A|$.',
    rumusPenting: [
      'T = \\dfrac{360^\\circ}{30^\\circ} = 12\\text{ jam}',
      'h(t) \\ge 4 \\iff \\cos(30^\\circ t) \\ge \\dfrac{1}{2}',
    ],
    diketahui: [
      '$h(t) = 3 + 2\\cos(30^\\circ t)$, $0 \\le t \\le 24$',
      'Syarat bersandar aman: $h(t) \\ge 4\\text{ meter}$',
    ],
    ditanyakan: 'Pernyataan-pernyataan yang benar tentang waktu pasang surut dan keamanan bersandar.',
    langkahPenyelesaian: [
      'Periode: $T = \\dfrac{360^\\circ}{30^\\circ} = 12\\text{ jam}$.',
      'Ketinggian minimum: $h_{\\text{min}} = 3 - 2 = 1\\text{ m}$, terjadi saat $\\cos(30^\\circ t) = -1 \\implies 30^\\circ t = 180^\\circ \\implies t = 6$ (pukul 06.00).',
      'Pada $t = 4$ (pukul 04.00): $h(4) = 3 + 2\\cos(120^\\circ) = 3 + 2(-\\frac{1}{2}) = 2\\text{ m} < 4\\text{ m}$ (tidak aman).',
      'Syarat aman: $3 + 2\\cos(30^\\circ t) \\ge 4 \\implies \\cos(30^\\circ t) \\ge \\dfrac{1}{2}$.',
      'Pada siklus $0 \\le t \\le 12$: $0^\\circ \\le 30^\\circ t \\le 60^\\circ$ atau $300^\\circ \\le 30^\\circ t \\le 360^\\circ$, diperoleh $0 \\le t \\le 2$ atau $10 \\le t \\le 12$.',
      'Pada siklus kedua $12 \\le t \\le 24$: aman untuk $12 \\le t \\le 14$ dan $22 \\le t \\le 24$.',
      'Gabungan interval aman dalam $24\\text{ jam}$: $[0, 2]$, $[10, 14]$, dan $[22, 24]$. Jadi rentang $[10, 14]$ (pukul 10.00–14.00) aman, dan total durasinya $2 + 4 + 2 = 8\\text{ jam}$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, D, dan E**.',
    analisisJawaban: [
      'A (Benar): Periode $T = 360^\\circ / 30^\\circ = 12\\text{ jam}$.',
      'B (Benar): Minimum $1\\text{ m}$ saat $t = 6$ (pukul 06.00).',
      'C (Salah): Pukul 04.00 ketinggian air hanya $2\\text{ meter}$.',
      'D (Benar): Rentang $10 \\le t \\le 14$ seluruhnya memiliki $h(t) \\ge 4\\text{ m}$.',
      'E (Benar): Total durasi $= (2-0) + (14-10) + (24-22) = 8\\text{ jam}$.',
    ],
    highlights: {
      rumusUtama: '$\\cos \\theta \\ge \\frac{1}{2} \\iff \\theta \\in [0^\\circ, 60^\\circ] \\cup [300^\\circ, 360^\\circ]$',
      sifatPenting: 'Dua interval ujung periode $[10, 12]$ dan $[12, 14]$ menyatu menjadi satu rentang kontinyu $[10, 14]$.',
      trikPenyelesaian: 'Selalu selesaikan pertidaksamaan dalam satu periode penuh dulu, lalu geser sebesar $+T$ untuk periode berikutnya.',
      kesalahanUmum: 'Mengira durasi aman hanya $4\\text{ jam}$ karena lupa menambahkan interval $[0, 2]$ dan $[22, 24]$.',
    },
  },
  16: {
    questionId: 16,
    konsepDasar:
      'Menghitung kosinus sudut, besar sudut, diagonal kedua, dan luas jajar genjang menggunakan Aturan Cosinus.',
    landasanTeoretis:
      'Pada jajar genjang $PQRS$, $QS^2 = PQ^2 + PS^2 - 2\\cdot PQ\\cdot PS\\cos\\angle QPS$, $PR^2 = PQ^2 + PS^2 - 2\\cdot PQ\\cdot PS\\cos\\angle PSR$, dan luas $L = PQ \\cdot PS \\sin \\angle QPS$.',
    rumusPenting: [
      '\\cos \\angle QPS = \\dfrac{PQ^2 + PS^2 - QS^2}{2\\cdot PQ \\cdot PS}',
      '\\text{Luas } PQRS = PQ \\cdot PS \\cdot \\sin \\angle QPS',
    ],
    diketahui: [
      'Jajar genjang $PQRS$',
      '$PQ = 10\\text{ cm}$, $PS = 6\\text{ cm}$, diagonal $QS = 14\\text{ cm}$',
    ],
    ditanyakan: 'Pernyataan yang benar mengenai sudut, diagonal $PR$, dan luas jajar genjang.',
    langkahPenyelesaian: [
      'Pada $\\triangle PQS$, hitung $\\cos \\angle QPS = \\dfrac{10^2 + 6^2 - 14^2}{2 \\cdot 10 \\cdot 6} = \\dfrac{100 + 36 - 196}{120} = \\dfrac{-60}{120} = -\\dfrac{1}{2}$.',
      'Karena $\\cos \\angle QPS = -\\dfrac{1}{2}$ dan $0^\\circ < \\angle QPS < 180^\\circ$, maka $\\angle QPS = 120^\\circ$.',
      'Sudut $\\angle PSR$ berdekatan dengan $\\angle QPS$, sehingga $\\angle PSR = 180^\\circ - 120^\\circ = 60^\\circ$.',
      'Hitung diagonal $PR$ pada $\\triangle PSR$ (dengan $SR = PQ = 10\\text{ cm}$):',
      '$PR^2 = PS^2 + SR^2 - 2\\cdot PS\\cdot SR\\cos 60^\\circ = 6^2 + 10^2 - 2(6)(10)\\left(\\dfrac{1}{2}\\right) = 36 + 100 - 60 = 76$, jadi $PR = \\sqrt{76} = 2\\sqrt{19}\\text{ cm}$.',
      'Hitung luas: $L = PQ \\cdot PS \\cdot \\sin 120^\\circ = 10 \\cdot 6 \\cdot \\dfrac{\\sqrt{3}}{2} = 30\\sqrt{3}\\text{ cm}^2$.',
      'Nilai $\\sin \\angle PSR = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, dan D**.',
    analisisJawaban: [
      'A (Benar): $\\cos \\angle QPS = -1/2$.',
      'B (Benar): $\\angle QPS = 120^\\circ$.',
      'C (Salah): $PR = 2\\sqrt{19}\\text{ cm} \\approx 8{,}72\\text{ cm}$, bukan $8\\text{ cm}$.',
      'D (Benar): Luas $= 30\\sqrt{3}\\text{ cm}^2$.',
      'E (Salah): $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, bukan $\\frac{1}{2}$.',
    ],
    highlights: {
      rumusUtama: '$PR^2 + QS^2 = 2(PQ^2 + PS^2)$ (Identitas Jajar Genjang)',
      sifatPenting: 'Luas jajar genjang tidak memiliki faktor $\\frac{1}{2}$ (berbeda dengan luas segitiga) karena terdiri atas dua segitiga kongruen.',
      trikPenyelesaian: 'Gunakan identitas $PR^2 + 14^2 = 2(10^2 + 6^2) \\implies PR^2 = 272 - 196 = 76$ untuk mengecek diagonal kedua!',
      kesalahanUmum: 'Mengalikan luas jajar genjang dengan $\\frac{1}{2}$ sehingga keliru mendapat $15\\sqrt{3}$.',
    },
  },
  17: {
    questionId: 17,
    konsepDasar:
      'Representasi vektor perpindahan dari sudut bearing navigasi ($000^\\circ$–$360^\\circ$ searah jarum jam dari Utara) dan penentuan jarak menggunakan Aturan Cosinus.',
    landasanTeoretis:
      'Jika kapal menempuh jarak $r$ dengan arah bearing $\\theta$ (diukur searah jarum jam dari sumbu Utara $+y$), maka vektor perpindahannya adalah $\\vec{v} = (r\\sin\\theta, \\; r\\cos\\theta)$.',
    rumusPenting: [
      '\\vec{r} = (r\\sin\\theta, \\; r\\cos\\theta)',
      'AB = \\sqrt{OA^2 + OB^2 - 2\\cdot OA\\cdot OB\\cos\\angle AOB}',
    ],
    diketahui: [
      'Kapal $A$: bearing $240^\\circ$, $v_A = 10\\text{ km/jam}$, $t = 2\\text{ jam} \\implies OA = 20\\text{ km}$',
      'Kapal $B$: bearing $180^\\circ$, $v_B = 15\\text{ km/jam}$, $t = 2\\text{ jam} \\implies OB = 30\\text{ km}$',
    ],
    ditanyakan: 'Sudut apit, koordinat perpindahan, dan jarak kedua kapal.',
    langkahPenyelesaian: [
      'Sudut apit antara arah $240^\\circ$ dan $180^\\circ$: $\\angle AOB = 240^\\circ - 180^\\circ = 60^\\circ$.',
      'Hitung jarak $AB$ setelah $2\\text{ jam}$ dengan Aturan Cosinus:',
      '$AB = \\sqrt{20^2 + 30^2 - 2(20)(30)\\cos 60^\\circ} = \\sqrt{400 + 900 - 600} = \\sqrt{700} = 10\\sqrt{7}\\text{ km}$.',
      'Komponen vektor Kapal $A$: $x_A = 20\\sin 240^\\circ = 20\\left(-\\dfrac{\\sqrt{3}}{2}\\right) = -10\\sqrt{3}\\text{ km}$ dan $y_A = 20\\cos 240^\\circ = 20\\left(-\\dfrac{1}{2}\\right) = -10\\text{ km}$. Jadi $\\vec{OA} = (-10\\sqrt{3}, -10)\\text{ km}$.',
      'Komponen vektor Kapal $B$: bearing $180^\\circ$ adalah arah tepat ke Selatan, sehingga $\\vec{OB} = (0, -30)\\text{ km}$.',
      'Jika waktu tempuh digandakan menjadi $4\\text{ jam}$, maka $OA$ dan $OB$ masing-masing menjadi $2\\times$ lipat ($40\\text{ km}$ dan $60\\text{ km}$) dengan sudut tetap $60^\\circ$, sehingga jaraknya menjadi $2 \\times 10\\sqrt{7} = 20\\sqrt{7}\\text{ km}$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, D, dan E**.',
    analisisJawaban: [
      'A (Benar): Selisih bearing $240^\\circ - 180^\\circ = 60^\\circ$.',
      'B (Benar): $AB = \\sqrt{700} = 10\\sqrt{7}\\text{ km}$.',
      'C (Salah): Komponen $(x, y)$ tertukar; seharusnya $(-10\\sqrt{3}, -10)$, bukan $(-10, -10\\sqrt{3})$.',
      'D (Benar): Bearing $180^\\circ$ sepanjang $30\\text{ km}$ berarti tepat $30\\text{ km}$ ke selatan.',
      'E (Benar): Kesebangunan segitiga akibat skala waktu $2\\times$ menghasilkan jarak $20\\sqrt{7}\\text{ km}$.',
    ],
    highlights: {
      rumusUtama: 'Dalam sistem bearing dari Utara: $x = r\\sin\\theta$ dan $y = r\\cos\\theta$',
      sifatPenting: 'Hati-hati! Berbeda dengan sudut koordinat Kartesius dari sumbu $+x$, sudut bearing diukur dari sumbu $+y$ (Utara) searah jarum jam.',
      trikPenyelesaian: 'Selalu cek hasil jarak melalui dua cara: Aturan Cosinus dan selisih koordinat vektor $(\\Delta x)^2 + (\\Delta y)^2$.',
      kesalahanUmum: 'Menggunakan $x = r\\cos\\theta$ dan $y = r\\sin\\theta$ untuk sudut bearing sehingga komponen $x$ dan $y$ tertukar.',
    },
  },
  18: {
    questionId: 18,
    konsepDasar:
      'Penentuan nilai eksak fungsi trigonometri di berbagai kuadran menggunakan sudut berelasi serta rumus jumlah dua sudut ($\\sin(\\alpha + \\beta)$).',
    landasanTeoretis:
      'Di kuadran III ($180^\\circ < \\theta < 270^\\circ$), nilai sinus negatif; di kuadran IV ($270^\\circ < \\theta < 360^\\circ$), nilai kosinus positif. Rumus jumlah sudut: $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$.',
    rumusPenting: [
      '\\sin(180^\\circ + \\alpha) = -\\sin \\alpha',
      '\\cos(360^\\circ - \\alpha) = \\cos \\alpha',
      '\\sin(45^\\circ + 30^\\circ) = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}',
    ],
    diketahui: ['Bentuk $\\sin 240^\\circ$, $\\sin 255^\\circ$, dan $\\cos 315^\\circ$'],
    ditanyakan: 'Nilai eksak dan penjumlahan ketiga bentuk trigonometri tersebut.',
    langkahPenyelesaian: [
      'Hitung $\\sin 240^\\circ = \\sin(180^\\circ + 60^\\circ) = -\\sin 60^\\circ = -\\dfrac{\\sqrt{3}}{2}$.',
      'Hitung $\\sin 255^\\circ = \\sin(180^\\circ + 75^\\circ) = -\\sin 75^\\circ$.',
      'Cari $\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ = \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} + \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2} = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.',
      'Sehingga $\\sin 255^\\circ = -\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.',
      'Hitung $\\cos 315^\\circ = \\cos(360^\\circ - 45^\\circ) = \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$.',
      'Jumlahkan ketiganya dengan penyebut $4$: $-\\dfrac{2\\sqrt{3}}{4} - \\dfrac{\\sqrt{6} + \\sqrt{2}}{4} + \\dfrac{2\\sqrt{2}}{4} = \\dfrac{\\sqrt{2} - \\sqrt{6} - 2\\sqrt{3}}{4}$.',
    ],
    hasilAkhir: 'Pernyataan yang benar adalah **A, B, dan D**.',
    analisisJawaban: [
      'A (Benar): $\\sin 240^\\circ = -\\sqrt{3}/2$.',
      'B (Benar): $\\sin 255^\\circ = -(\\sqrt{6} + \\sqrt{2})/4$.',
      'C (Salah): Sudut $315^\\circ$ berada di kuadran IV sehingga $\\cos 315^\\circ$ bernilai positif $+\\sqrt{2}/2$.',
      'D (Benar): Hasil penjumlahan dengan penyebut $4$ adalah $\\frac{\\sqrt{2} - \\sqrt{6} - 2\\sqrt{3}}{4}$.',
      'E (Salah): $\\sin 255^\\circ + \\cos 315^\\circ = \\frac{-\\sqrt{6} - \\sqrt{2} + 2\\sqrt{2}}{4} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$.',
    ],
    highlights: {
      rumusUtama: '$\\sin 75^\\circ = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$, $\\sin 15^\\circ = \\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$',
      sifatPenting: 'Aturan tanda kuadran (ASTC): Kuadran I semua positif, II hanya sin, III hanya tan, IV hanya cos.',
      trikPenyelesaian: 'Ubah sudut $255^\\circ$ ke kuadran I menjadi $180^\\circ + 75^\\circ$ agar mudah dipecah menjadi $45^\\circ + 30^\\circ$.',
      kesalahanUmum: 'Lupa tanda negatif saat menyederhanakan $-(\\sqrt{6} + \\sqrt{2})$ menjadi $-\\sqrt{6} + \\sqrt{2}$.',
    },
  },
};
