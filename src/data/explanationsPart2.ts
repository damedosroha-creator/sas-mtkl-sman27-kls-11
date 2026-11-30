import { QuestionExplanation } from '../types/exam';

export const EXPLANATIONS_PART_2: Record<number, QuestionExplanation> = {
  19: {
    questionId: 19,
    konsepDasar:
      'Pembagian polinomial berderajat empat oleh pembagi kuadratik yang dapat difaktorkan, serta verifikasi menggunakan Teorema Sisa.',
    landasanTeoretis:
      'Jika $F(x) = G(x)H(x) + S(x)$ dan $G(x) = (x - r_1)(x - r_2)$, maka $F(r_1) = S(r_1)$ dan $F(r_2) = S(r_2)$.',
    rumusPenting: [
      'F(x) = (x^2 + 2x - 3)H(x) + S(x)',
      'S(r) = F(r) \\text{ untuk setiap akar } r \\text{ dari } G(x)',
    ],
    diketahui: [
      '$F(x) = 2x^4 + x^3 - 3x^2 + 10x - 4$',
      '$G(x) = x^2 + 2x - 3 = (x + 3)(x - 1)$',
    ],
    ditanyakan: 'Kebenaran hasil bagi $H(x)$, sisa $S(x)$, dan nilai $F(-3)$.',
    langkahPenyelesaian: [
      'Bagi suku tertinggi: $\\dfrac{2x^4}{x^2} = 2x^2$. Kalikan: $2x^2(x^2 + 2x - 3) = 2x^4 + 4x^3 - 6x^2$.',
      'Kurangkan: $(2x^4 + x^3 - 3x^2 + 10x - 4) - (2x^4 + 4x^3 - 6x^2) = -3x^3 + 3x^2 + 10x - 4$.',
      'Bagi $-3x^3$ dengan $x^2$: $-3x$. Kalikan: $-3x(x^2 + 2x - 3) = -3x^3 - 6x^2 + 9x$.',
      'Kurangkan: $(-3x^3 + 3x^2 + 10x - 4) - (-3x^3 - 6x^2 + 9x) = 9x^2 + x - 4$.',
      'Bagi $9x^2$ dengan $x^2$: $9$. Kalikan: $9(x^2 + 2x - 3) = 9x^2 + 18x - 27$.',
      'Kurangkan: $(9x^2 + x - 4) - (9x^2 + 18x - 27) = -17x + 23$.',
      'Jadi $H(x) = 2x^2 - 3x + 9$ dan $S(x) = -17x + 23$.',
      'Cek $F(-3)$ menggunakan $S(-3)$: $S(-3) = -17(-3) + 23 = 51 + 23 = 74$ (cek langsung: $2(81) - 27 - 27 - 30 - 4 = 162 - 88 = 74$).',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Benar**, P3: **Salah**.',
    analisisJawaban: [
      'P1 (Benar): Pembagian bersusun menghasilkan $H(x) = 2x^2 - 3x + 9$.',
      'P2 (Benar): Sisa akhir pembagian adalah $S(x) = -17x + 23$.',
      'P3 (Salah): Sisa pembagian $F(x)$ oleh $(x + 3)$ adalah $F(-3) = 74$, bukan $-28$ (yang muncul bila keliru menghitung $-51 + 23$).',
    ],
    highlights: {
      rumusUtama: '$F(r) = S(r)$ ketika $G(r) = 0$',
      sifatPenting: 'Karena $(x + 3)$ adalah faktor dari $G(x)$, sisa pembagian $F(x)$ oleh $(x + 3)$ sama dengan nilai $S(-3)$.',
      trikPenyelesaian: 'Selalu cek hasil sisa $S(x)$ dengan menyubstitusikan akar pembagi $x = 1$ dan $x = -3$ ke $F(x)$.',
      kesalahanUmum: 'Salah tanda pada $-17(-3)$ yang seharusnya $+51$ malah dihitung $-51$.',
    },
  },
  20: {
    questionId: 20,
    konsepDasar:
      'Aplikasi Teorema Sisa untuk pembagi kuadrat berbentuk $(x - a)(x - b)$ serta pembentukan sisa untuk polinomial komposisi/transformasi $Q(x) = x\\cdot P(x) + 4$.',
    landasanTeoretis:
      'Jika $Q(x) = x\\cdot P(x) + 4$ dibagi oleh $(x - r_1)(x - r_2)$ yang menghasilkan sisa $S_Q(x) = mx + n$, maka $S_Q(r_1) = Q(r_1) = r_1 P(r_1) + 4$ dan $S_Q(r_2) = Q(r_2) = r_2 P(r_2) + 4$.',
    rumusPenting: [
      'x^2 - x - 2 = (x - 2)(x + 1)',
      'S_Q(x) = mx + n \\implies S_Q(2) = Q(2), \\; S_Q(-1) = Q(-1)',
    ],
    diketahui: [
      '$P(2) = 7$ dan $P(-1) = -2$',
      '$Q(x) = x\\cdot P(x) + 4$',
    ],
    ditanyakan: 'Kebenaran sisa pembagian $P(x)$ dan $Q(x)$ oleh $(x^2 - x - 2)$ dan $(x + 1)$.',
    langkahPenyelesaian: [
      'Faktorkan pembagi: $x^2 - x - 2 = (x - 2)(x + 1)$.',
      'Misalkan sisa $P(x)$ dibagi $(x^2 - x - 2)$ adalah $S_P(x) = ax + b$:',
      '$2a + b = 7$ dan $-a + b = -2 \\implies 3a = 9 \\implies a = 3, b = 1$. Jadi $S_P(x) = 3x + 1$.',
      'Untuk $Q(x)$ dibagi $(x + 1)$: $Q(-1) = (-1)\\cdot P(-1) + 4 = (-1)(-2) + 4 = 2 + 4 = 6$.',
      'Untuk $Q(x)$ dibagi $(x - 2)$: $Q(2) = 2\\cdot P(2) + 4 = 2(7) + 4 = 18$.',
      'Misalkan sisa $Q(x)$ dibagi $(x^2 - x - 2)$ adalah $S_Q(x) = mx + n$:',
      '$2m + n = 18$ dan $-m + n = 6 \\implies 3m = 12 \\implies m = 4, n = 10$. Jadi $S_Q(x) = 4x + 10$.',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Salah**, P3: **Benar**.',
    analisisJawaban: [
      'P1 (Benar): $S_P(x) = 3x + 1$ memenuhi $S_P(2) = 7$ dan $S_P(-1) = -2$.',
      'P2 (Salah): $Q(-1) = (-1)(-2) + 4 = 6$, bukan $2$ (terjadi bila lupa tanda negatif pada $x = -1$).',
      'P3 (Benar): $S_Q(x) = 4x + 10$ memenuhi $S_Q(2) = 18$ dan $S_Q(-1) = 6$.',
    ],
    highlights: {
      rumusUtama: 'Sisa $Q(x)$ oleh $(x-2)(x+1)$ cukup dicari dari $Q(2)$ dan $Q(-1)$ tanpa mengetahui bentuk $P(x)$ secara eksplisit!',
      sifatPenting: 'Atau dapat langsung mengalikan sisa: $x\\cdot S_P(x) + 4 = x(3x+1)+4 = 3x^2 + x + 4$, lalu dibagi $(x^2-x-2)$ bersisa $4x+10$.',
      trikPenyelesaian: 'Metode sisa $3x^2 + x + 4 - 3(x^2 - x - 2) = 4x + 10$ mengonfirmasi hasil dalam satu baris!',
      kesalahanUmum: 'Lupa mengalikan $P(-1)$ dengan $x = -1$ saat menghitung $Q(-1)$.',
    },
  },
  21: {
    questionId: 21,
    konsepDasar:
      'Menentukan koefisien polinomial dari dua faktor linear, menemukan akar berulang (rangkap dua), serta menganalisis tanda fungsi polinomial.',
    landasanTeoretis:
      'Suatu akar berulang genap seperti $(x - 1)^2$ tidak mengubah tanda polinomial di sekitar $x = 1$ (selalu $\\ge 0$).',
    rumusPenting: [
      'P(1) = 0 \\text{ dan } P(-3) = 0',
      'P(x) = (x - 1)^2(x + 3)',
    ],
    diketahui: [
      '$P(x) = x^3 + mx^2 - 5x + n$',
      'Faktornya antara lain $(x - 1)$ dan $(x + 3)$',
    ],
    ditanyakan: 'Nilai $m + n$, sifat keberbedaan akar, dan tanda $P(x)$ untuk $x > -3, x \\neq 1$.',
    langkahPenyelesaian: [
      '$P(1) = 1 + m - 5 + n = 0 \\implies m + n = 4$.',
      '$P(-3) = -27 + 9m + 15 + n = 0 \\implies 9m + n = 12$.',
      'Kurangkan kedua persamaan: $8m = 8 \\implies m = 1$, sehingga $n = 3$.',
      'Polinomial lengkapnya: $P(x) = x^3 + x^2 - 5x + 3$.',
      'Bagi $P(x)$ oleh $(x - 1)(x + 3) = x^2 + 2x - 3$ menghasilkan faktor ketiga $(x - 1)$.',
      'Sehingga $P(x) = (x - 1)^2(x + 3)$, akar-akarnya adalah $1, 1,$ dan $-3$ (akar $1$ kembar).',
      'Untuk $x > -3$ dan $x \\neq 1$, berlaku $(x - 1)^2 > 0$ dan $(x + 3) > 0$, sehingga hasil kalinya $P(x) > 0$.',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Salah**, P3: **Benar**.',
    analisisJawaban: [
      'P1 (Benar): $m + n = 4$ langsung diperoleh dari $P(1) = 0$.',
      'P2 (Salah): Karena $P(x) = (x - 1)^2(x + 3)$, terdapat akar kembar $x = 1$, sehingga tidak semuanya berbeda.',
      'P3 (Benar): Faktor $(x - 1)^2$ selalu positif untuk $x \\neq 1$ dan $(x + 3) > 0$ untuk $x > -3$.',
    ],
    highlights: {
      rumusUtama: '$P(x) = (x - 1)^2(x + 3)$',
      sifatPenting: 'Persamaan berderajat tiga dapat memiliki dua akar kembar sehingga hanya mempunyai $2$ nilai akar berbeda.',
      trikPenyelesaian: 'Untuk mencari $m + n$, kita bahkan tidak perlu mencari $m$ dan $n$ satu per satu karena $P(1) = 0$ langsung memberi $m + n = 4$.',
      kesalahanUmum: 'Menganggap semua persamaan kubik selalu memiliki tiga akar yang saling berbeda.',
    },
  },
  22: {
    questionId: 22,
    konsepDasar:
      'Pemodelan volume balok dalam persamaan kubik, penyederhanaan model polinomial, dan analisis kelayakan domain variabel.',
    landasanTeoretis:
      'Volume balok adalah $V = p \\cdot l \\cdot t$. Syarat geometri mengharuskan setiap dimensi panjang, lebar, dan tinggi bernilai positif.',
    rumusPenting: [
      'V = (2x + 4)(x + 2)(x - 1) = 216',
      'x - 1 > 0 \\implies x > 1',
    ],
    diketahui: [
      '$p = (2x + 4)\\text{ dm}$, $l = (x + 2)\\text{ dm}$, $t = (x - 1)\\text{ dm}$',
      'Kapasitas $= 216\\text{ liter} = 216\\text{ dm}^3$',
    ],
    ditanyakan: 'Kebenaran bentuk persamaan kubik, syarat kelayakan $x$, dan ukuran panjang/tinggi.',
    langkahPenyelesaian: [
      'Faktorkan $2x + 4 = 2(x + 2)$, sehingga $2(x + 2)^2(x - 1) = 216 \\implies (x + 2)^2(x - 1) = 108$.',
      'Jabarkan: $(x^2 + 4x + 4)(x - 1) - 108 = x^3 + 3x^2 - 4 + 4x - 4x - 108 = x^3 + 3x^2 - 112 = 0$.',
      'Syarat dimensi positif: $2x + 4 > 0 \\implies x > -2$; $x + 2 > 0 \\implies x > -2$; $x - 1 > 0 \\implies x > 1$. Syarat paling ketat adalah $x > 1$.',
      'Uji $x = 4$: $4^3 + 3(4)^2 - 112 = 64 + 48 - 112 = 0$ (memenuhi $x > 1$).',
      'Dimensi bak: panjang $= 2(4) + 4 = 12\\text{ dm}$, lebar $= 4 + 2 = 6\\text{ dm}$, tinggi $= 4 - 1 = 3\\text{ dm}$.',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Benar**, P3: **Salah**.',
    analisisJawaban: [
      'P1 (Benar): $(x+2)^2(x-1) - 108$ tepat menghasilkan $x^3 + 3x^2 - 112 = 0$.',
      'P2 (Benar): Tinggi $(x - 1) > 0$ mengharuskan $x > 1$.',
      'P3 (Salah): Panjangnya adalah $2(4) + 4 = 12\\text{ dm}$, bukan $10\\text{ dm}$.',
    ],
    highlights: {
      rumusUtama: '$(x + 2)^2(x - 1) = 108 \\iff x^3 + 3x^2 - 112 = 0$',
      sifatPenting: '$1\\text{ liter} = 1\\text{ dm}^3$, sehingga satuan dimensi dalam $\\text{dm}$ langsung selaras dengan liter.',
      trikPenyelesaian: 'Suku $+4x$ dan $-4x$ saling menghilangkan saat menjabarkan $(x^2 + 4x + 4)(x - 1)$.',
      kesalahanUmum: 'Salah substitusi panjang $2(4) + 4$ menjadi $10$ atau lupa membagi $216$ dengan $2$.',
    },
  },
  23: {
    questionId: 23,
    konsepDasar:
      'Persamaan matriks berordo $2 \\times 2$ dengan posisi pengali di sebelah kanan ($XM = N$) dan sifat non-komutatif perkalian matriks.',
    landasanTeoretis:
      'Karena perkalian matriks tidak bersifat komutatif ($AB \\neq BA$), untuk menyelesaikan $XM = N$, kedua ruas harus dikalikan dengan $M^{-1}$ dari sebelah kanan: $XMM^{-1} = NM^{-1} \\implies X = NM^{-1}$.',
    rumusPenting: [
      'XM = N \\implies X = N M^{-1}',
      '\\det(X) = \\dfrac{\\det(N)}{\\det(M)}',
    ],
    diketahui: [
      '$M = \\begin{pmatrix} 3 & 2 \\\\ 4 & 3 \\end{pmatrix}$, $N = \\begin{pmatrix} 5 & 4 \\\\ 1 & 2 \\end{pmatrix}$',
      '$XM = N$',
    ],
    ditanyakan: 'Rumus penyelesaian $X$, nilai entri $X_{12}$, dan $\\det(X)$.',
    langkahPenyelesaian: [
      'Hitung $\\det(M) = 3(3) - 2(4) = 9 - 8 = 1$.',
      'Tentukan invers $M$: $M^{-1} = \\dfrac{1}{1}\\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix} = \\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix}$.',
      'Karena $XM = N$, kalikan dari kanan dengan $M^{-1}$: $X = NM^{-1}$.',
      'Hitung $X = \\begin{pmatrix} 5 & 4 \\\\ 1 & 2 \\end{pmatrix}\\begin{pmatrix} 3 & -2 \\\\ -4 & 3 \\end{pmatrix} = \\begin{pmatrix} 15 - 16 & -10 + 12 \\\\ 3 - 8 & -2 + 6 \\end{pmatrix} = \\begin{pmatrix} -1 & 2 \\\\ -5 & 4 \\end{pmatrix}$.',
      'Entri baris ke-1 kolom ke-2 adalah $X_{12} = 2$.',
      'Hitung $\\det(X) = (-1)(4) - (2)(-5) = -4 + 10 = 6$ (cocok dengan $\\det(N)/\\det(M) = (10 - 4)/1 = 6$).',
    ],
    hasilAkhir: 'P1: **Salah**, P2: **Benar**, P3: **Benar**.',
    analisisJawaban: [
      'P1 (Salah): $X = M^{-1}N$ berlaku jika $MX = N$, bukan $XM = N$.',
      'P2 (Benar): $X_{12} = 5(-2) + 4(3) = 2$.',
      'P3 (Benar): $\\det(X) = 6$.',
    ],
    highlights: {
      rumusUtama: '$AX = B \\implies X = A^{-1}B$, sedangkan $XA = B \\implies X = BA^{-1}$',
      sifatPenting: 'Perkalian matriks tidak komutatif; posisi kiri atau kanan invers menentukan kebenaran matriks hasil.',
      trikPenyelesaian: 'Selalu ingat aturan "kiri tetap di kiri, kanan tetap di kanan" saat memindahkan matriks ke ruas sebelah.',
      kesalahanUmum: 'Menulis $X = M^{-1}N$ untuk persamaan $XM = N$.',
    },
  },
  24: {
    questionId: 24,
    konsepDasar:
      'Analisis sifat-sifat grafik fungsi kosinus bertanda negatif $g(x) = -2\\cos(3x) + 1$, meliputi daerah hasil, periode, dan banyaknya titik potong terhadap sumbu-$x$.',
    landasanTeoretis:
      'Nilai $\\cos(3x)$ selalu berada pada interval $[-1, 1]$. Periode fungsi $y = A\\cos(Bx) + D$ adalah $T = \\dfrac{360^\\circ}{B}$. Titik potong sumbu-$x$ terjadi saat $g(x) = 0$.',
    rumusPenting: [
      '\\text{Range} = [D - |A|, \\; D + |A|]',
      'T = \\dfrac{360^\\circ}{B}',
    ],
    diketahui: [
      '$g(x) = -2\\cos(3x) + 1$',
      'Interval $0^\\circ \\le x \\le 240^\\circ$',
    ],
    ditanyakan: 'Daerah hasil, periode dasar, dan jumlah titik potong sumbu-$x$.',
    langkahPenyelesaian: [
      'Karena $-1 \\le \\cos(3x) \\le 1$, maka $-2 \\le -2\\cos(3x) \\le 2$, sehingga $-1 \\le -2\\cos(3x) + 1 \\le 3$. Daerah hasilnya adalah $[-1, 3]$.',
      'Periode dasar: $T = \\dfrac{360^\\circ}{3} = 120^\\circ$.',
      'Pada interval $[0^\\circ, 240^\\circ]$, terdapat tepat $2$ periode penuh ($240^\\circ / 120^\\circ = 2$).',
      'Cari perpotongan sumbu-$x$ ($g(x) = 0$): $-2\\cos(3x) + 1 = 0 \\implies \\cos(3x) = \\dfrac{1}{2}$.',
      'Pada satu periode $0^\\circ \\le 3x \\le 360^\\circ$, nilai $\\cos(3x) = \\frac{1}{2}$ tercapai $2$ kali, yaitu $3x = 60^\\circ \\implies x = 20^\\circ$ dan $3x = 300^\\circ \\implies x = 100^\\circ$.',
      'Karena ada $2$ periode pada $[0^\\circ, 240^\\circ]$, maka memotong sumbu-$x$ sebanyak $2 \\times 2 = 4$ kali (di $20^\\circ, 100^\\circ, 140^\\circ, 220^\\circ$).',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Benar**, P3: **Salah**.',
    analisisJawaban: [
      'P1 (Benar): $g_{\\text{min}} = 1 - 2 = -1$ dan $g_{\\text{maks}} = 1 + 2 = 3$.',
      'P2 (Benar): $T = 360^\\circ / 3 = 120^\\circ$.',
      'P3 (Salah): Kurva memotong sumbu-$x$ sebanyak $4$ kali pada $[0^\\circ, 240^\\circ]$, bukan $2$ kali.',
    ],
    highlights: {
      rumusUtama: '$\\text{Range} = [D - |A|, D + |A|]$',
      sifatPenting: 'Tanda negatif pada amplitudo ($A = -2$) mencerminkan grafik terhadap garis tengah $y = D$, bukan mengubah amplitudo $|A| = 2$.',
      trikPenyelesaian: 'Hitung jumlah gelombang penuh pada interval untuk mengetahui banyaknya perpotongan sumbu-$x$ secara langsung.',
      kesalahanUmum: 'Hanya menghitung titik potong pada satu periode ($2$ kali) dan lupa mengalikan dengan jumlah periode pada interval.',
    },
  },
  25: {
    questionId: 25,
    konsepDasar:
      'Navigasi pelayaran dua tahap menggunakan sudut bearing berurutan, penentuan sudut dalam pada titik belok, teorema Pythagoras, dan analisis arah resultant.',
    landasanTeoretis:
      'Jika kapal bergerak dari $P$ ke $Q$ dengan bearing $\\alpha$, maka arah kembali dari $Q$ ke $P$ adalah $\\alpha + 180^\\circ$ (atau $\\alpha - 180^\\circ$). Sudut pada titik belok $Q$ adalah selisih sudut antara arah kembali dan arah baru.',
    rumusPenting: [
      '\\text{Back-bearing } Q \\to P = \\text{Bearing } P \\to Q \\pm 180^\\circ',
      'PR = \\sqrt{PQ^2 + QR^2 - 2\\cdot PQ\\cdot QR\\cos\\angle PQR}',
    ],
    diketahui: [
      '$PQ = 40\\text{ km}$ pada bearing $030^\\circ$',
      '$QR = 30\\text{ km}$ pada bearing $120^\\circ$',
    ],
    ditanyakan: 'Besar sudut $\\angle PQR$, jarak lurus $PR$, dan bearing $R$ dari $P$.',
    langkahPenyelesaian: [
      'Di titik $Q$, arah kembali ke $P$ (back-bearing) adalah $030^\\circ + 180^\\circ = 210^\\circ$.',
      'Arah gerak selanjutnya ke $R$ adalah $120^\\circ$.',
      'Besar sudut dalam $\\angle PQR = 210^\\circ - 120^\\circ = 90^\\circ$ (segitiga siku-siku di $Q$!).',
      'Dengan Teorema Pythagoras: $PR = \\sqrt{40^2 + 30^2} = \\sqrt{1600 + 900} = \\sqrt{2500} = 50\\text{ km}$.',
      'Untuk menentukan bearing $R$ dari $P$: sudut $\\angle QPR$ memenuhi $\\tan(\\angle QPR) = \\dfrac{QR}{PQ} = \\dfrac{30}{40} = 0{,}75$, sehingga $\\angle QPR \\approx 36{,}87^\\circ \\neq 45^\\circ$.',
      'Jadi bearing $R$ dari $P$ adalah $030^\\circ + 36{,}87^\\circ \\approx 066{,}87^\\circ$, bukan $075^\\circ$.',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Benar**, P3: **Salah**.',
    analisisJawaban: [
      'P1 (Benar): $210^\\circ - 120^\\circ = 90^\\circ$.',
      'P2 (Benar): Tripel Pythagoras $30-40-50$ memberikan $PR = 50\\text{ km}$.',
      'P3 (Salah): Bearing $075^\\circ$ hanya terjadi jika $\\angle QPR = 45^\\circ$ ($PQ = QR$), padahal $PQ = 40 \\neq 30 = QR$.',
    ],
    highlights: {
      rumusUtama: '$\\text{Sudut belok } \\angle PQR = |(\\alpha + 180^\\circ) - \\beta|$',
      sifatPenting: 'Perbedaan bearing sebesar $90^\\circ$ ($120^\\circ - 30^\\circ = 90^\\circ$) selalu membentuk belokan tegak lurus!',
      trikPenyelesaian: 'Selalu gambar garis Utara vertikal di setiap titik belok agar hubungan sudut berseberangan dalam mudah dilihat.',
      kesalahanUmum: 'Mengira bearing resultant adalah rata-rata dari dua bearing ($\\frac{30^\\circ + 120^\\circ}{2} = 75^\\circ$) padahal jaraknya berbeda.',
    },
  },
  26: {
    questionId: 26,
    konsepDasar:
      'Penerapan Aturan Cosinus untuk mencari kosinus sudut segitiga dari ketiga panjang sisi yang diketahui serta mengklasifikasikan jenis segitiga (lancip/siku-siku/tumpul).',
    landasanTeoretis:
      'Pada $\\triangle ABC$, nilai $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$. Jika $\\cos C < 0$ (ekuivalen dengan $a^2 + b^2 < c^2$), maka sudut $C$ adalah sudut tumpul ($> 90^\\circ$).',
    rumusPenting: [
      '\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}',
      '\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac}',
    ],
    diketahui: [
      '$a = \\sqrt{3}\\text{ cm}$, $b = \\sqrt{5}\\text{ cm}$, $c = 2\\sqrt{3}\\text{ cm}$',
    ],
    ditanyakan: 'Nilai $\\cos C$, jenis segitiga $ABC$, dan nilai $\\cos B$.',
    langkahPenyelesaian: [
      'Hitung kuadrat masing-masing sisi: $a^2 = 3$, $b^2 = 5$, dan $c^2 = (2\\sqrt{3})^2 = 12$.',
      'Hitung $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab} = \\dfrac{3 + 5 - 12}{2\\cdot\\sqrt{3}\\cdot\\sqrt{5}} = \\dfrac{-4}{2\\sqrt{15}} = -\\dfrac{2}{\\sqrt{15}}$.',
      'Rasionalkan penyebut: $\\cos C = -\\dfrac{2}{\\sqrt{15}} \\cdot \\dfrac{\\sqrt{15}}{\\sqrt{15}} = -\\dfrac{2\\sqrt{15}}{15}$.',
      'Karena $\\cos C < 0$, sudut $C$ merupakan sudut tumpul ($90^\\circ < C < 180^\\circ$), sehingga $\\triangle ABC$ adalah segitiga tumpul, bukan lancip.',
      'Hitung $\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{3 + 12 - 5}{2\\cdot\\sqrt{3}\\cdot 2\\sqrt{3}} = \\dfrac{10}{4 \\cdot 3} = \\dfrac{10}{12} = \\dfrac{5}{6}$.',
    ],
    hasilAkhir: 'P1: **Benar**, P2: **Salah**, P3: **Benar**.',
    analisisJawaban: [
      'P1 (Benar): $\\cos C = -\\frac{2\\sqrt{15}}{15}$.',
      'P2 (Salah): Karena $a^2 + b^2 = 8 < 12 = c^2$, segitiga $ABC$ adalah segitiga tumpul di titik $C$.',
      'P3 (Benar): $\\cos B = \\frac{10}{12} = \\frac{5}{6}$.',
    ],
    highlights: {
      rumusUtama: '$\\cos C < 0 \\iff a^2 + b^2 < c^2 \\iff \\angle C$ tumpul',
      sifatPenting: 'Sudut terbesar selalu menghadap sisi terpanjang; di sini sisi terpanjang adalah $c = 2\\sqrt{3}$.',
      trikPenyelesaian: 'Untuk menentukan jenis segitiga, cukup bandingkan $a^2 + b^2$ dengan kuadrat sisi terpanjang $c^2$.',
      kesalahanUmum: 'Salah menghitung $(2\\sqrt{3})^2$ sebagai $6$ alih-alih $4 \\times 3 = 12$.',
    },
  },
  27: {
    questionId: 27,
    konsepDasar:
      'Menentukan sisa pembagian polinomial oleh pembagi kuadrat dengan metode pembagian bersusun maupun Teorema Sisa.',
    landasanTeoretis:
      'Setiap pembagian oleh polinomial kuadrat $ax^2 + bx + c$ menghasilkan sisa maksimal berderajat satu berbentuk $px + q$. Jika pembagi tidak mudah difaktorkan secara rasional, gunakan pembagian bersusun.',
    rumusPenting: [
      'P(x) = D(x)\\cdot H(x) + S(x), \\quad \\deg(S) \\le 1',
    ],
    diketahui: ['Empat operasi pembagian polinomial (L1–L4) oleh pembagi kuadratik.'],
    ditanyakan: 'Pasangan sisa pembagian $S(x)$ yang tepat.',
    langkahPenyelesaian: [
      'L1: $(x^3 + 2x^2 - 5x + 4) \\div (x^2 - 1)$. Karena $x^2 - 1 = (x-1)(x+1)$, pakai Teorema Sisa: $P(1) = 2$ dan $P(-1) = 10$. Dari $a + b = 2$ dan $-a + b = 10$ diperoleh $2b = 12 \\implies b = 6, a = -4$, sehingga $S(x) = -4x + 6$ (R_OPT_4).',
      'L2: $(2x^3 - x^2 + 3x + 5) \\div (x^2 + x + 1)$. Pembagian bersusun: $(2x - 3)(x^2 + x + 1) = 2x^3 - x^2 - x - 3$. Sisa $= (3x + 5) - (-x - 3) = 4x + 8$ (R_OPT_2).',
      'L3: $(3x^3 + 4x^2 + 5x - 6) \\div (x^2 + 2x + 3)$. Pembagian bersusun: $(3x - 2)(x^2 + 2x + 3) = 3x^3 + 6x^2 + 9x - 2x^2 - 4x - 6 = 3x^3 + 4x^2 + 5x - 6$, sehingga habis membagi dan sisa $S(x) = 0$ (R_OPT_1).',
      'L4: $(x^4 - 3x^2 + 2x + 1) \\div (x^2 - 2x + 1)$. Perhatikan $(x^2 + 2x)(x^2 - 2x + 1) = x^4 - 2x^3 + x^2 + 2x^3 - 4x^2 + 2x = x^4 - 3x^2 + 2x$. Kurangkan dari yang dibagi, tersisa $S(x) = 1$ (R_OPT_3).',
    ],
    hasilAkhir: 'L1 $\\to -4x + 6$, L2 $\\to 4x + 8$, L3 $\\to 0$, L4 $\\to 1$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_4 ($S(x) = -4x + 6$).',
      'L2 $\\to$ R_OPT_2 ($S(x) = 4x + 8$).',
      'L3 $\\to$ R_OPT_1 ($S(x) = 0$).',
      'L4 $\\to$ R_OPT_3 ($S(x) = 1$).',
      'R_OPT_5 ($2x - 5$) adalah pengecoh.',
    ],
    highlights: {
      rumusUtama: 'Untuk pembagi $(x^2 - 2x + 1) = (x - 1)^2$, substitusi $x = 1$ memberi $P(1) = S(1)$.',
      sifatPenting: 'Jika hasil kali $D(x)\\cdot H(x)$ sama persis dengan $P(x)$, maka sisa pembagiannya adalah $0$.',
      trikPenyelesaian: 'Gunakan substitusi akar pembagi terlebih dahulu apabila pembagi mudah difaktorkan seperti $(x^2 - 1)$.',
      kesalahanUmum: 'Lupa menyertakan suku $0x^3$ saat membagi $x^4 - 3x^2 + 2x + 1$ secara bersusun.',
    },
  },
  28: {
    questionId: 28,
    konsepDasar:
      'Mencari himpunan akar-akar persamaan polinomial kubik dengan Teorema Akar Rasional dan sifat Vieta.',
    landasanTeoretis:
      'Pada $x^3 + bx^2 + cx + d = 0$, jumlah ketiga akar adalah $-b$ dan hasil kali ketiga akar adalah $-d$.',
    rumusPenting: [
      'x_1 + x_2 + x_3 = -b, \\quad x_1 x_2 x_3 = -d',
    ],
    diketahui: ['Empat persamaan polinomial berderajat tiga (L1–L4).'],
    ditanyakan: 'Himpunan akar masing-masing persamaan.',
    langkahPenyelesaian: [
      'L1: $x^3 - 3x^2 - 6x + 8 = 0$. Jumlah akar $= 3$, hasil kali $= -8$, dan $x = 1$ akar ($1-3-6+8=0$). Faktornya $(x-1)(x-4)(x+2) \\implies \\{-2, 1, 4\\}$ (R_OPT_3).',
      'L2: $x^3 + 3x^2 - 6x - 8 = 0$. Jumlah akar $= -3$, hasil kali $= 8$, uji $x = 2$: $8 + 12 - 12 - 8 = 0$. Faktornya $(x-2)(x+4)(x+1) \\implies \\{-4, -1, 2\\}$ (R_OPT_1).',
      'L3: $x^3 - 6x^2 + 11x - 6 = 0$. Jumlah akar $= 6$, hasil kali $= 6$, $x = 1$ akar ($1-6+11-6=0$). Faktornya $(x-1)(x-2)(x-3) \\implies \\{1, 2, 3\\}$ (R_OPT_4).',
      'L4: $x^3 - 7x + 6 = 0$. Jumlah akar $= 0$, hasil kali $= -6$, $x = 1$ akar ($1-7+6=0$). Faktornya $(x-1)(x-2)(x+3) \\implies \\{-3, 1, 2\\}$ (R_OPT_2).',
    ],
    hasilAkhir: 'L1 $\\to \\{-2,1,4\\}$, L2 $\\to \\{-4,-1,2\\}$, L3 $\\to \\{1,2,3\\}$, L4 $\\to \\{-3,1,2\\}$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_3 ($\\{-2, 1, 4\\}$).',
      'L2 $\\to$ R_OPT_1 ($\\{-4, -1, 2\\}$).',
      'L3 $\\to$ R_OPT_4 ($\\{1, 2, 3\\}$).',
      'L4 $\\to$ R_OPT_2 ($\\{-3, 1, 2\\}$).',
      'R_OPT_5 ($\\{-2, -1, 4\\}$) memiliki jumlah $1$ dan hasil kali $8$, berfungsi sebagai pengecoh.',
    ],
    highlights: {
      rumusUtama: '$x_1 + x_2 + x_3 = -b$ dan $x_1 x_2 x_3 = -d$',
      sifatPenting: 'Pada L4 ($x^3 - 7x + 6 = 0$), koefisien $x^2$ adalah $0$ sehingga jumlah ketiga akarnya wajib $0$.',
      trikPenyelesaian: 'Cukup periksa jumlah dan hasil kali akar di himpunan opsi untuk mencocokkan secara instan lalu verifikasi satu akar.',
      kesalahanUmum: 'Mengabaikan tanda minus pada $-b$ dan $-d$ sehingga memilih himpunan akar bertanda terbalik.',
    },
  },
  29: {
    questionId: 29,
    konsepDasar:
      'Penentuan koefisien tak diketahui pada polinomial melalui substitusi nilai pembuat nol pembagi sesuai Teorema Sisa dan Teorema Faktor.',
    landasanTeoretis:
      'Polinomial $P(x)$ dibagi $(x - c)$ bersisa $S$ ekuivalen dengan $P(c) = S$. Habis dibagi berarti $S = 0$.',
    rumusPenting: [
      'P(c) = S',
    ],
    diketahui: ['Empat kondisi Teorema Sisa pada kolom kiri (L1–L4).'],
    ditanyakan: 'Nilai konstanta $a, k, m,$ dan $b$ yang memenuhi.',
    langkahPenyelesaian: [
      'L1: $P(2) = 13 \\implies 2^3 + a(2)^2 - 2(2) + 5 = 13 \\implies 8 + 4a - 4 + 5 = 13 \\implies 4a + 9 = 13 \\implies 4a = 4 \\implies a = 1$ (R_OPT_4).',
      'L2: Habis dibagi $(x + 1)$ berarti $P(-1) = 0 \\implies 2(-1)^3 - 3(-1)^2 + k(-1) + 4 = 0 \\implies -2 - 3 - k + 4 = 0 \\implies -1 - k = 0 \\implies k = -1$ (R_OPT_2).',
      'L3: $P(1) = 2 \\implies 1 + 2 + m - 6 = 2 \\implies m - 3 = 2 \\implies m = 5$ (R_OPT_1).',
      'L4: $P(-2) = 1 \\implies 2(-8) + 5(4) + 3(-2) + b = 1 \\implies -16 + 20 - 6 + b = 1 \\implies -2 + b = 1 \\implies b = 3$ (R_OPT_3).',
    ],
    hasilAkhir: 'L1 $\\to 1$, L2 $\\to -1$, L3 $\\to 5$, L4 $\\to 3$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_4 ($1$).',
      'L2 $\\to$ R_OPT_2 ($-1$).',
      'L3 $\\to$ R_OPT_1 ($5$).',
      'L4 $\\to$ R_OPT_3 ($3$).',
      'R_OPT_5 ($-3$) adalah pengecoh.',
    ],
    highlights: {
      rumusUtama: '$P(x) \\div (x + c) \\text{ bersisa } S \\iff P(-c) = S$',
      sifatPenting: 'Istilah "habis dibagi" selalu berarti sisa pembagian sama dengan $0$.',
      trikPenyelesaian: 'Berhati-hati saat memangkatkan bilangan negatif: $(-2)^3 = -8$ sedangkan $(-2)^2 = +4$.',
      kesalahanUmum: 'Salah tanda saat menyubstitusi $x = -1$ ke suku $-3x^2$ menjadi $+3$.',
    },
  },
  30: {
    questionId: 30,
    konsepDasar:
      'Kombinasi operasi matriks $3 \\times 3$ ($A - B$ dan $2A - B$), perhitungan trace matriks, dan determinan matriks $3 \\times 3$.',
    landasanTeoretis:
      'Trace matriks persegi $\\operatorname{tr}(C) = c_{11} + c_{22} + c_{33}$. Determinan dihitung dengan ekspansi kofaktor atau aturan Sarrus.',
    rumusPenting: [
      '\\operatorname{tr}(C) = \\sum_{i=1}^3 c_{ii}',
      '(2A - B)_{ij} = 2A_{ij} - B_{ij}',
    ],
    diketahui: [
      '$A = \\begin{pmatrix} 3 & 1 & 2 \\\\ 0 & 4 & -1 \\\\ 2 & 1 & 5 \\end{pmatrix}$, $B = \\begin{pmatrix} 1 & 1 & 0 \\\\ -1 & 2 & -2 \\\\ 2 & 0 & 3 \\end{pmatrix}$',
      '$C = A - B$',
    ],
    ditanyakan: 'Nilai $\\det(C)$, $\\operatorname{tr}(C)$, $\\det(B)$, dan entri $(2,3)$ dari $2A - B$.',
    langkahPenyelesaian: [
      'Hitung $C = A - B = \\begin{pmatrix} 2 & 0 & 2 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & 2 \\end{pmatrix}$.',
      'L1: $\\det(C) = 2(2\\cdot 2 - 1\\cdot 1) - 0 + 2(1\\cdot 1 - 2\\cdot 0) = 2(3) + 2(1) = 6 + 2 = 8$ (R_OPT_3).',
      'L2: $\\operatorname{tr}(C) = 2 + 2 + 2 = 6$ (R_OPT_4).',
      'L3: $\\det(B) = 1(2\\cdot 3 - (-2)\\cdot 0) - 1((-1)\\cdot 3 - (-2)\\cdot 2) + 0 = 1(6) - 1(-3 + 4) = 6 - 1 = 5$ (R_OPT_1).',
      'L4: Elemen baris ke-2 kolom ke-3 dari $(2A - B)$ adalah $2A_{23} - B_{23} = 2(-1) - (-2) = -2 + 2 = 0$ (R_OPT_2).',
    ],
    hasilAkhir: 'L1 $\\to 8$, L2 $\\to 6$, L3 $\\to 5$, L4 $\\to 0$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_3 ($8$).',
      'L2 $\\to$ R_OPT_4 ($6$).',
      'L3 $\\to$ R_OPT_1 ($5$).',
      'L4 $\\to$ R_OPT_2 ($0$).',
      'R_OPT_5 ($12$) adalah pengecoh.',
    ],
    highlights: {
      rumusUtama: '$\\operatorname{tr}(A - B) = \\operatorname{tr}(A) - \\operatorname{tr}(B)$',
      sifatPenting: 'Baris ke-1 matriks $C$ dan $B$ memiliki entri nol yang mempercepat ekspansi kofaktor.',
      trikPenyelesaian: 'Untuk mencari satu elemen tertentu dari $2A - B$, tidak perlu menghitung seluruh $9$ entri matriks.',
      kesalahanUmum: 'Salah menentukan indeks baris dan kolom ($(2,3)$ berarti baris ke-2 kolom ke-3, bukan sebaliknya).',
    },
  },
  31: {
    questionId: 31,
    konsepDasar:
      'Menentukan invers matriks $2 \\times 2$, penyelesaian persamaan matriks kiri ($AX = B$) dan kanan ($YA = B$), serta sifat determinan perkalian dan invers.',
    landasanTeoretis:
      '$\\det(A^{-1}B) = \\dfrac{\\det(B)}{\\det(A)}$. Selain itu, $X = A^{-1}B$ dan $Y = BA^{-1}$.',
    rumusPenting: [
      '\\det(A^{-1}B) = \\dfrac{\\det(B)}{\\det(A)}',
      'X = A^{-1}B, \\quad Y = B A^{-1}',
    ],
    diketahui: [
      '$A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$, $B = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$',
    ],
    ditanyakan: 'Nilai $\\det(A^{-1}B)$, jumlah elemen $A^{-1}$, entri $X_{11}$, dan entri $Y_{22}$.',
    langkahPenyelesaian: [
      'Hitung $\\det(A) = 2(3) - 1(5) = 6 - 5 = 1$ dan $\\det(B) = 4(3) - 2(1) = 12 - 2 = 10$.',
      'L1: $\\det(A^{-1}B) = \\dfrac{\\det(B)}{\\det(A)} = \\dfrac{10}{1} = 10$ (R_OPT_3).',
      'Tentukan $A^{-1} = \\dfrac{1}{1}\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix} = \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}$.',
      'L2: Jumlah semua elemen $A^{-1} = 3 + (-1) + (-5) + 2 = -1$ (R_OPT_1).',
      'L3: Karena $AX = B$, maka $X = A^{-1}B$. Entri $X_{11} = (\\text{baris 1 } A^{-1}) \\cdot (\\text{kolom 1 } B) = 3(4) + (-1)(1) = 12 - 1 = 11$ (R_OPT_4).',
      'L4: Karena $YA = B$, maka $Y = BA^{-1}$. Entri $Y_{22} = (\\text{baris 2 } B) \\cdot (\\text{kolom 2 } A^{-1}) = 1(-1) + 3(2) = -1 + 6 = 5$ (R_OPT_2).',
    ],
    hasilAkhir: 'L1 $\\to 10$, L2 $\\to -1$, L3 $\\to 11$, L4 $\\to 5$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_3 ($10$).',
      'L2 $\\to$ R_OPT_1 ($-1$).',
      'L3 $\\to$ R_OPT_4 ($11$).',
      'L4 $\\to$ R_OPT_2 ($5$).',
      'R_OPT_5 ($-4$) adalah nilai $X_{22}$, berfungsi sebagai pengecoh.',
    ],
    highlights: {
      rumusUtama: '$\\det(A^{-1}) = \\dfrac{1}{\\det(A)}$',
      sifatPenting: 'Urutan perkalian untuk $X$ dan $Y$ berkebalikan ($A^{-1}B$ vs $BA^{-1}$).',
      trikPenyelesaian: 'Untuk menemukan satu entri matriks hasil kali, cukup kalikan satu baris dengan satu kolom yang bersesuaian.',
      kesalahanUmum: 'Lupa menukar tanda pada elemen diagonal sekunder saat membentuk $A^{-1}$.',
    },
  },
  32: {
    questionId: 32,
    konsepDasar:
      'Menentukan amplitudo, periode, nilai maksimum, dan nilai minimum dari persamaan fungsi sinus dan kosinus.',
    landasanTeoretis:
      'Pada $y = A\\sin(Bx + C) + D$ atau $y = A\\cos(Bx + C) + D$: amplitudo $= |A|$, periode $T = \\dfrac{360^\\circ}{|B|}$, nilai maksimum $= D + |A|$, dan nilai minimum $= D - |A|$.',
    rumusPenting: [
      '\\text{Amplitudo} = |A|, \\quad T = \\dfrac{360^\\circ}{|B|}',
      'y_{\\text{maks}} = D + |A|, \\quad y_{\\text{min}} = D - |A|',
    ],
    diketahui: ['Empat persamaan fungsi trigonometri (L1–L4).'],
    ditanyakan: 'Karakteristik grafik (amplitudo, periode, dan ekstremum) masing-masing fungsi.',
    langkahPenyelesaian: [
      'L1: $y = 4\\sin(3x - 30^\\circ) + 2 \\implies$ amplitudo $|4| = 4$, periode $360^\\circ / 3 = 120^\\circ$, maksimum $2 + 4 = 6$ (R_OPT_3).',
      'L2: $y = -3\\cos(2x) + 1 \\implies$ amplitudo $|-3| = 3$, periode $360^\\circ / 2 = 180^\\circ$, minimum $1 - 3 = -2$ (R_OPT_1).',
      'L3: $y = 2\\sin(\\frac{1}{2}x) - 3 \\implies$ amplitudo $|2| = 2$, periode $360^\\circ / (1/2) = 720^\\circ$, maksimum $-3 + 2 = -1$ (R_OPT_4).',
      'L4: $y = 5\\cos(4x + 60^\\circ) \\implies$ amplitudo $|5| = 5$, periode $360^\\circ / 4 = 90^\\circ$, minimum $0 - 5 = -5$ (R_OPT_2).',
    ],
    hasilAkhir: 'L1 $\\to$ R_OPT_3, L2 $\\to$ R_OPT_1, L3 $\\to$ R_OPT_4, L4 $\\to$ R_OPT_2.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_3 (Amplitudo $4$, periode $120^\\circ$, maksimum $6$).',
      'L2 $\\to$ R_OPT_1 (Amplitudo $3$, periode $180^\\circ$, minimum $-2$).',
      'L3 $\\to$ R_OPT_4 (Amplitudo $2$, periode $720^\\circ$, maksimum $-1$).',
      'L4 $\\to$ R_OPT_2 (Amplitudo $5$, periode $90^\\circ$, minimum $-5$).',
      'R_OPT_5 (periode $240^\\circ$) adalah pengecoh.',
    ],
    highlights: {
      rumusUtama: '$T = \\dfrac{360^\\circ}{B}$ (dalam derajat) atau $\\dfrac{2\\pi}{B}$ (dalam radian)',
      sifatPenting: 'Amplitudo selalu bernilai non-negatif ($|A|$), bahkan bila koefisien di depan $\\sin$ atau $\\cos$ bertanda negatif.',
      trikPenyelesaian: 'Jika koefisien $x$ berupa pecahan seperti $1/2$, periodenya justru membesar menjadi $2 \\times 360^\\circ = 720^\\circ$.',
      kesalahanUmum: 'Membagi $360^\\circ$ oleh pergeseran fase $30^\\circ$ alih-alih koefisien $x$.',
    },
  },
  33: {
    questionId: 33,
    konsepDasar:
      'Menghitung kosinus sudut dalam jajar genjang, panjang diagonal kedua, dan luas jajar genjang dengan Aturan Cosinus.',
    landasanTeoretis:
      'Pada jajar genjang $KLMN$: $\\cos\\angle LKN = \\dfrac{KL^2 + KN^2 - LN^2}{2\\cdot KL\\cdot KN}$, $\\angle KNM = 180^\\circ - \\angle LKN$, dan $KM^2 + LN^2 = 2(KL^2 + KN^2)$.',
    rumusPenting: [
      '\\cos \\angle LKN = \\dfrac{KL^2 + KN^2 - LN^2}{2\\cdot KL \\cdot KN}',
      'KM^2 + LN^2 = 2(KL^2 + KN^2)',
    ],
    diketahui: [
      'Jajar genjang $KLMN$ dengan $KL = 5\\text{ cm}$, $KN = 4\\text{ cm}$, dan $LN = \\sqrt{21}\\text{ cm}$.',
    ],
    ditanyakan: 'Nilai $\\cos\\angle LKN$, $\\cos\\angle KNM$, panjang diagonal $KM$, dan luas $KLMN$.',
    langkahPenyelesaian: [
      'L1: $\\cos \\angle LKN = \\dfrac{5^2 + 4^2 - (\\sqrt{21})^2}{2(5)(4)} = \\dfrac{25 + 16 - 21}{40} = \\dfrac{20}{40} = \\dfrac{1}{2}$ (R_OPT_4).',
      'L2: Karena $\\angle KNM$ berdekatan (berpelurus) dengan $\\angle LKN$, maka $\\cos \\angle KNM = -\\cos \\angle LKN = -\\dfrac{1}{2}$ (R_OPT_2).',
      'L3: Dari $KM^2 + LN^2 = 2(KL^2 + KN^2)$, diperoleh $KM^2 + 21 = 2(25 + 16) = 82 \\implies KM^2 = 61 \\implies KM = \\sqrt{61}\\text{ cm}$ (R_OPT_1).',
      'L4: Karena $\\cos\\angle LKN = \\frac{1}{2}$, maka $\\angle LKN = 60^\\circ$ sehingga $\\sin\\angle LKN = \\frac{\\sqrt{3}}{2}$. Luas $= KL \\cdot KN \\cdot \\sin 60^\\circ = 5 \\cdot 4 \\cdot \\frac{\\sqrt{3}}{2} = 10\\sqrt{3}\\text{ cm}^2$ (R_OPT_3).',
    ],
    hasilAkhir: 'L1 $\\to \\frac{1}{2}$, L2 $\\to -\\frac{1}{2}$, L3 $\\to \\sqrt{61}\\text{ cm}$, L4 $\\to 10\\sqrt{3}\\text{ cm}^2$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_4 ($1/2$).',
      'L2 $\\to$ R_OPT_2 ($-1/2$).',
      'L3 $\\to$ R_OPT_1 ($\\sqrt{61}\\text{ cm}$).',
      'L4 $\\to$ R_OPT_3 ($10\\sqrt{3}\\text{ cm}^2$).',
      'R_OPT_5 ($20\\sqrt{3}\\text{ cm}^2$) adalah pengecoh bila lupa membagi $2$ dari $\\sin 60^\\circ = \\sqrt{3}/2$.',
    ],
    highlights: {
      rumusUtama: 'Identitas jajar genjang: $d_1^2 + d_2^2 = 2(a^2 + b^2)$',
      sifatPenting: 'Dua sudut berurutan dalam jajar genjang memiliki nilai kosinus yang berlawanan tanda, tetapi nilai sinus yang sama.',
      trikPenyelesaian: 'Mengkuadratkan $\\sqrt{21}$ langsung memberi $21$, membuat perhitungan Aturan Cosinus sangat bersih.',
      kesalahanUmum: 'Mengalikan luas dengan $1/2$ tambahan atau lupa faktor $1/2$ pada $\\sin 60^\\circ = \\sqrt{3}/2$.',
    },
  },
  34: {
    questionId: 34,
    konsepDasar:
      'Konversi vektor perpindahan dari format polar bearing ($r, \\theta$) menuju koordinat Kartesius $(x, y)$ dengan acuan Timur sebagai $+x$ dan Utara sebagai $+y$.',
    landasanTeoretis:
      'Untuk arah bearing $\\theta$ (diukur searah jarum jam dari Utara $000^\\circ$) dan jarak $r$: komponen Timur $x = r\\sin\\theta$ dan komponen Utara $y = r\\cos\\theta$.',
    rumusPenting: [
      'x = r \\sin\\theta, \\quad y = r \\cos\\theta',
    ],
    diketahui: ['Jarak tempuh tetap $r = 12\\text{ km}$ dengan 4 sudut bearing berbeda.'],
    ditanyakan: 'Vektor posisi $(x, y)$ untuk masing-masing arah bearing.',
    langkahPenyelesaian: [
      'L1 ($\\% \\theta = 030^\\circ$, Kuadran I Timur-Utara): $x = 12\\sin 30^\\circ = 6$, $y = 12\\cos 30^\\circ = 6\\sqrt{3} \\implies (6, 6\\sqrt{3})$ (R_OPT_2).',
      'L2 ($\\% \\theta = 120^\\circ$, Kuadran IV Timur-Selatan): $x = 12\\sin 120^\\circ = 6\\sqrt{3}$, $y = 12\\cos 120^\\circ = -6 \\implies (6\\sqrt{3}, -6)$ (R_OPT_4).',
      'L3 ($\\% \\theta = 240^\\circ$, Kuadran III Barat-Selatan): $x = 12\\sin 240^\\circ = -6\\sqrt{3}$, $y = 12\\cos 240^\\circ = -6 \\implies (-6\\sqrt{3}, -6)$ (R_OPT_1).',
      'L4 ($\\% \\theta = 315^\\circ$, Kuadran II Barat-Utara): $x = 12\\sin 315^\\circ = -6\\sqrt{2}$, $y = 12\\cos 315^\\circ = 6\\sqrt{2} \\implies (-6\\sqrt{2}, 6\\sqrt{2})$ (R_OPT_3).',
    ],
    hasilAkhir: 'L1 $\\to (6, 6\\sqrt{3})$, L2 $\\to (6\\sqrt{3}, -6)$, L3 $\\to (-6\\sqrt{3}, -6)$, L4 $\\to (-6\\sqrt{2}, 6\\sqrt{2})$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_2 ($(6, 6\\sqrt{3})$).',
      'L2 $\\to$ R_OPT_4 ($(6\\sqrt{3}, -6)$).',
      'L3 $\\to$ R_OPT_1 ($(-6\\sqrt{3}, -6)$).',
      'L4 $\\to$ R_OPT_3 ($(-6\\sqrt{2}, 6\\sqrt{2})$).',
      'R_OPT_5 ($(-6, 6\\sqrt{3})$) setara bearing $330^\\circ$, berfungsi sebagai pengecoh.',
    ],
    highlights: {
      rumusUtama: '$\\vec{v} = (r\\sin\\theta, \\; r\\cos\\theta)$ untuk sudut bearing dari Utara',
      sifatPenting: 'Cek tanda kompas: Utara ($y>0$), Selatan ($y<0$), Timur ($x>0$), Barat ($x<0$).',
      trikPenyelesaian: 'Bearing $030^\\circ$ berada di kuadran Timur–Utara ($x>0, y>0$); $120^\\circ$ di Timur–Selatan ($x>0, y<0$); $240^\\circ$ di Barat–Selatan ($x<0, y<0$); $315^\\circ$ di Barat–Utara ($x<0, y>0$).',
      kesalahanUmum: 'Menukar $\\sin$ dan $\\cos$ pada sistem bearing.',
    },
  },
  35: {
    questionId: 35,
    konsepDasar:
      'Pemilihan strategi penyelesaian segitiga sembarang menggunakan Luas Segitiga Trigonometri, Aturan Sinus, dan Aturan Cosinus.',
    landasanTeoretis:
      'Luas $\\triangle ABC = \\dfrac{1}{2}ab\\sin C$; Aturan Sinus $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$; Aturan Cosinus $a^2 = b^2 + c^2 - 2bc\\cos A$.',
    rumusPenting: [
      'L = \\dfrac{1}{2}ab\\sin C',
      '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}',
      'a^2 = b^2 + c^2 - 2bc\\cos A',
    ],
    diketahui: ['Empat masalah segitiga berbeda (L1–L4).'],
    ditanyakan: 'Hasil perhitungan eksak setiap persoalan segitiga.',
    langkahPenyelesaian: [
      'L1: Luas $= \\dfrac{1}{2}(8)(6)\\sin 60^\\circ = 24 \\cdot \\dfrac{\\sqrt{3}}{2} = 12\\sqrt{3}\\text{ cm}^2$ (R_OPT_2).',
      'L2: Aturan Sinus $\\dfrac{b}{\\sin 60^\\circ} = \\dfrac{6\\sqrt{2}}{\\sin 45^\\circ} \\implies b = \\dfrac{6\\sqrt{2}}{\\sqrt{2}/2} \\cdot \\dfrac{\\sqrt{3}}{2} = 12 \\cdot \\dfrac{\\sqrt{3}}{2} = 6\\sqrt{3}\\text{ cm}$ (R_OPT_4).',
      'L3: Aturan Cosinus $\\cos B = \\dfrac{a^2 + c^2 - b^2}{2ac} = \\dfrac{5^2 + 8^2 - 7^2}{2(5)(8)} = \\dfrac{25 + 64 - 49}{80} = \\dfrac{40}{80} = \\dfrac{1}{2}$ (R_OPT_1).',
      'L4: Aturan Cosinus $a^2 = 10^2 + (6\\sqrt{3})^2 - 2(10)(6\\sqrt{3})\\cos 30^\\circ = 100 + 108 - 120\\sqrt{3}\\left(\\dfrac{\\sqrt{3}}{2}\\right) = 208 - 180 = 28 \\implies a = \\sqrt{28} = 2\\sqrt{7}\\text{ cm}$ (R_OPT_3).',
    ],
    hasilAkhir: 'L1 $\\to 12\\sqrt{3}\\text{ cm}^2$, L2 $\\to 6\\sqrt{3}\\text{ cm}$, L3 $\\to \\frac{1}{2}$, L4 $\\to 2\\sqrt{7}\\text{ cm}$.',
    analisisJawaban: [
      'L1 $\\to$ R_OPT_2 ($12\\sqrt{3}\\text{ cm}^2$).',
      'L2 $\\to$ R_OPT_4 ($6\\sqrt{3}\\text{ cm}$).',
      'L3 $\\to$ R_OPT_1 ($1/2$).',
      'L4 $\\to$ R_OPT_3 ($2\\sqrt{7}\\text{ cm}$).',
      'R_OPT_5 ($6\\sqrt{2}\\text{ cm}$) adalah pengecoh.',
    ],
    highlights: {
      rumusUtama: 'Pilih Aturan Sinus jika diketahui pasangan sisi–sudut berhadapan; pilih Aturan Cosinus jika diketahui S-Sd-S atau S-S-S.',
      sifatPenting: 'Segitiga dengan sisi $5, 7, 8$ selalu memiliki sudut $60^\\circ$ di hadapan sisi $7$ (karena $\\cos B = 1/2$).',
      trikPenyelesaian: 'Pada L4, $\\sqrt{3} \\cdot \\sqrt{3} = 3$ menghilangkan seluruh bentuk akar pada suku $-2bc\\cos A$.',
      kesalahanUmum: 'Lupa menarik akar kuadrat setelah menghitung $a^2 = 28$ pada Aturan Cosinus.',
    },
  },
};
