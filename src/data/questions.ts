import { Question } from '../types/exam';

export const QUESTIONS: Question[] = [
  // =====================================================================
  // BAGIAN I: PILIHAN GANDA BIASA (SOAL 1 - 9)
  // =====================================================================
  {
    id: 1,
    type: 'pg_biasa',
    indicatorId: 1,
    difficulty: 'Sedang',
    stimulusText:
      'Diberikan suatu polinomial berderajat tiga $P(x) = 3x^3 + 4x^2 + 8x - 1$ yang akan dibagi oleh polinomial kuadrat $D(x) = x^2 + 2x + 3$. Pembagian dilakukan menggunakan algoritma pembagian bersusun hingga diperoleh hasil bagi $H(x)$ dan sisa pembagian $S(x)$ berderajat kurang dari $2$.',
    prompt:
      'Pasangan hasil bagi $H(x)$ dan sisa pembagian $S(x)$ yang tepat adalah ...',
    options: [
      { key: 'A', text: '$H(x) = 3x - 2$ dan $S(x) = 3x + 5$' },
      { key: 'B', text: '$H(x) = 3x + 2$ dan $S(x) = -5x - 7$' },
      { key: 'C', text: '$H(x) = 3x - 2$ dan $S(x) = 13x - 7$' },
      { key: 'D', text: '$H(x) = 3x + 10$ dan $S(x) = -21x - 31$' },
      { key: 'E', text: '$H(x) = 3x - 2$ dan $S(x) = -3x + 5$' },
    ],
  },
  {
    id: 2,
    type: 'pg_biasa',
    indicatorId: 2,
    difficulty: 'Sedang',
    stimulusText:
      'Diketahui persamaan polinomial berderajat tiga $x^3 - 3x^2 - 6x + 8 = 0$ memiliki tiga akar real yang memenuhi urutan $x_1 < x_2 < x_3$.',
    prompt:
      'Nilai dari bentuk aljabar $x_3^2 - 2x_1 x_2 + x_3$ adalah ...',
    options: [
      { key: 'A', text: '$12$' },
      { key: 'B', text: '$16$' },
      { key: 'C', text: '$20$' },
      { key: 'D', text: '$24$' },
      { key: 'E', text: '$28$' },
    ],
  },
  {
    id: 3,
    type: 'pg_biasa',
    indicatorId: 3,
    difficulty: 'Sulit',
    stimulusText:
      'Sebuah suku banyak $P(x) = 2x^3 + 5x^2 + ax + b$ memberikan sisa $1$ apabila dibagi oleh $(x + 1)$, dan memberikan sisa $43$ apabila dibagi oleh $(x - 2)$.',
    prompt:
      'Jika polinomial $P(x)$ tersebut kemudian dibagi oleh $(2x - 1)$, maka sisa pembagiannya adalah ...',
    options: [
      { key: 'A', text: '$1$' },
      { key: 'B', text: '$2$' },
      { key: 'C', text: '$4$' },
      { key: 'D', text: '$7$' },
      { key: 'E', text: '$11$' },
    ],
  },
  {
    id: 4,
    type: 'pg_biasa',
    indicatorId: 4,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Persamaan suku banyak $2x^3 + px^2 - 13x + 6 = 0$ memiliki konstanta real $p$ dan diketahui bahwa salah satu akarnya adalah $x_1 = 2$. Misalkan $x_2$ dan $x_3$ adalah dua akar lainnya dari persamaan tersebut.',
    prompt:
      'Nilai dari $4(x_2^2 + x_3^2) + p$ adalah ...',
    options: [
      { key: 'A', text: '$26$' },
      { key: 'B', text: '$34$' },
      { key: 'C', text: '$37$' },
      { key: 'D', text: '$38$' },
      { key: 'E', text: '$42$' },
    ],
  },
  {
    id: 5,
    type: 'pg_biasa',
    indicatorId: 6,
    difficulty: 'Sulit',
    stimulusText:
      'Sebuah pabrik kemasan membuat kotak penyimpanan berbentuk balok dengan ukuran panjang $5x\\text{ cm}$, lebar $(2x + 6)\\text{ cm}$, dan tinggi $(3x + 9)\\text{ cm}$ seperti pada diagram. Jika volume kotak tersebut tepat $81.000\\text{ cm}^3$, pabrik perlu menghitung luas karton minimum untuk menutup seluruh permukaan luar kotak.',
    visualStimulus: {
      kind: 'balok',
      lengthLabel: '5x cm',
      widthLabel: '(2x + 6) cm',
      heightLabel: '(3x + 9) cm',
      volumeLabel: 'Volume = 81.000 cm³',
      caption: 'Diagram kemasan berbentuk balok dengan dimensi aljabar',
    },
    prompt:
      'Luas permukaan seluruh sisi kotak balok tersebut adalah ...',
    options: [
      { key: 'A', text: '$9.450\\text{ cm}^2$' },
      { key: 'B', text: '$10.800\\text{ cm}^2$' },
      { key: 'C', text: '$11.700\\text{ cm}^2$' },
      { key: 'D', text: '$12.600\\text{ cm}^2$' },
      { key: 'E', text: '$13.500\\text{ cm}^2$' },
    ],
  },
  {
    id: 6,
    type: 'pg_biasa',
    indicatorId: 7,
    difficulty: 'Sulit',
    stimulusText:
      'Diberikan dua matriks berordo $3 \\times 3$, yaitu matriks $A$ dan matriks $B$. Matriks $C$ didefinisikan sebagai hasil pengurangan matriks $C = A - B$.',
    visualStimulus: {
      kind: 'matrix',
      matrices: [
        {
          name: 'A',
          rows: [
            ['2', '4', '-1'],
            ['3', '3', '-2'],
            ['-2', '2', '5'],
          ],
        },
        {
          name: 'B',
          rows: [
            ['1', '2', '-4'],
            ['0', '1', '-3'],
            ['-3', '1', '2'],
          ],
        },
      ],
      relationLabel: 'C = A - B',
      caption: 'Matriks A dan B berordo 3 × 3',
    },
    prompt: 'Nilai determinan dari matriks $C$ ($\\det(C)$) adalah ...',
    options: [
      { key: 'A', text: '$-14$' },
      { key: 'B', text: '$-8$' },
      { key: 'C', text: '$-4$' },
      { key: 'D', text: '$8$' },
      { key: 'E', text: '$14$' },
    ],
  },
  {
    id: 7,
    type: 'pg_biasa',
    indicatorId: 8,
    difficulty: 'Sedang',
    stimulusText:
      'Diketahui matriks $A$ dan matriks $Y$ berordo $2 \\times 2$ seperti tersaji pada diagram berikut. Matriks $X$ berordo $2 \\times 2$ memenuhi persamaan matriks $AX = Y$.',
    visualStimulus: {
      kind: 'matrix',
      matrices: [
        {
          name: 'A',
          rows: [
            ['2', '-1'],
            ['1', '3'],
          ],
        },
        {
          name: 'Y',
          rows: [
            ['-8', '8'],
            ['10', '25'],
          ],
        },
      ],
      relationLabel: 'AX = Y',
      caption: 'Persamaan matriks berordo 2 × 2',
    },
    prompt: 'Nilai determinan dari matriks $X$ adalah ...',
    options: [
      { key: 'A', text: '$-40$' },
      { key: 'B', text: '$-28$' },
      { key: 'C', text: '$-16$' },
      { key: 'D', text: '$28$' },
      { key: 'E', text: '$40$' },
    ],
  },
  {
    id: 8,
    type: 'pg_biasa',
    indicatorId: 9,
    difficulty: 'Sulit',
    stimulusText:
      'Perhatikan grafik fungsi trigonometri $y = f(x)$ pada interval $0^\\circ \\le x \\le 360^\\circ$ di bawah ini. Grafik tersebut mencapai titik puncak di $(75^\\circ, 4)$ dan $(255^\\circ, 4)$, titik lembah di $(165^\\circ, -2)$ dan $(345^\\circ, -2)$, serta memotong garis kesetimbangan $y = 1$ sambil bergerak naik di titik $(30^\\circ, 1)$ dan $(210^\\circ, 1)$.',
    visualStimulus: {
      kind: 'trig_graph',
      fnType: 'sin',
      amplitude: 3,
      frequency: 2,
      phaseDeg: -60,
      verticalShift: 1,
      xMinDeg: 0,
      xMaxDeg: 360,
      xStepDeg: 60,
      highlightPoints: [
        { xDeg: 30, y: 1, label: '(30°, 1)' },
        { xDeg: 75, y: 4, label: '(75°, 4)' },
        { xDeg: 165, y: -2, label: '(165°, -2)' },
        { xDeg: 255, y: 4, label: '(255°, 4)' },
      ],
      caption: 'Grafik fungsi trigonometri y = f(x) pada [0°, 360°]',
    },
    prompt: 'Persamaan fungsi trigonometri yang sesuai dengan grafik tersebut adalah ...',
    options: [
      { key: 'A', text: '$y = 3\\sin(2x - 30^\\circ) + 1$' },
      { key: 'B', text: '$y = 3\\sin(2x - 60^\\circ) + 1$' },
      { key: 'C', text: '$y = 3\\sin(x - 30^\\circ) + 1$' },
      { key: 'D', text: '$y = 3\\cos(2x - 60^\\circ) + 1$' },
      { key: 'E', text: '$y = 2\\sin(3x - 60^\\circ) + 1$' },
    ],
  },
  {
    id: 9,
    type: 'pg_biasa',
    indicatorId: 10,
    difficulty: 'Sedang',
    stimulusText:
      'Suatu jajar genjang $ABCD$ mempunyai panjang sisi $AB = 7\\text{ cm}$, $AD = 6\\text{ cm}$, dan panjang diagonal $BD = 8\\text{ cm}$ seperti ditunjukkan pada gambar.',
    visualStimulus: {
      kind: 'parallelogram',
      ab: 7,
      ad: 6,
      bd: 8,
      labels: {
        A: 'A',
        B: 'B',
        C: 'C',
        D: 'D',
        ab: '7 cm',
        ad: '6 cm',
        bd: '8 cm',
      },
      highlightAngle: 'D',
      caption: 'Jajar genjang ABCD dengan sisi dan diagonal diketahui',
    },
    prompt: 'Nilai $\\cos \\angle ADC$ adalah ...',
    options: [
      { key: 'A', text: '$-\\dfrac{3}{4}$' },
      { key: 'B', text: '$-\\dfrac{1}{4}$' },
      { key: 'C', text: '$\\dfrac{1}{8}$' },
      { key: 'D', text: '$\\dfrac{1}{4}$' },
      { key: 'E', text: '$\\dfrac{3}{4}$' },
    ],
  },

  // =====================================================================
  // BAGIAN II: PILIHAN GANDA KOMPLEKS (SOAL 10 - 18)
  // =====================================================================
  {
    id: 10,
    type: 'pg_kompleks',
    indicatorId: 2,
    difficulty: 'Sulit',
    stimulusText:
      'Diketahui polinomial $P(x) = x^3 - 3x^2 - 6x + 8$ dengan akar-akar persamaan $P(x) = 0$ adalah $x_1, x_2,$ dan $x_3$.',
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang bernilai BENAR terkait polinomial $P(x)$:',
    options: [
      {
        key: 'A',
        text: '$(x - 1)$ dan $(x + 2)$ merupakan faktor linear dari $P(x)$.',
      },
      {
        key: 'B',
        text: 'Salah satu akar persamaan $P(x) = 0$ adalah $x = -4$.',
      },
      {
        key: 'C',
        text: 'Jumlah kuadrat ketiga akar ($x_1^2 + x_2^2 + x_3^2$) sama dengan $21$.',
      },
      {
        key: 'D',
        text: 'Hasil kali ketiga akar ($x_1 \\cdot x_2 \\cdot x_3$) sama dengan $8$.',
      },
      {
        key: 'E',
        text: 'Nilai dari $P(3)$ adalah $-10$.',
      },
    ],
  },
  {
    id: 11,
    type: 'pg_kompleks',
    indicatorId: 4,
    difficulty: 'Sulit',
    stimulusText:
      'Persamaan suku banyak $2x^3 + px^2 + 7x - 6 = 0$ memiliki parameter real $p$ dan diketahui salah satu akarnya adalah $-3$.',
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR mengenai persamaan tersebut:',
    options: [
      { key: 'A', text: 'Nilai parameter $p$ adalah $9$.' },
      {
        key: 'B',
        text: '$(2x - 1)$ merupakan salah satu faktor linear polinomial tersebut.',
      },
      {
        key: 'C',
        text: 'Kedua akar lainnya dari persamaan tersebut sama-sama bernilai negatif.',
      },
      {
        key: 'D',
        text: 'Jumlah seluruh akar persamaan tersebut adalah $-\\dfrac{9}{2}$.',
      },
      {
        key: 'E',
        text: 'Jika ruas kiri dibagi $(x + 2)$, hasil baginya adalah $2x^2 + 5x + 3$.',
      },
    ],
  },
  {
    id: 12,
    type: 'pg_kompleks',
    indicatorId: 5,
    difficulty: 'Sulit',
    stimulusText:
      'Diketahui persamaan suku banyak $x^3 + ax^2 - 8x + b = 0$ memiliki akar-akar $x_1, x_2, x_3$ serta faktor-faktornya antara lain $(x + 1)$ dan $(x - 2)$.',
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR tentang koefisien dan akar-akar persamaan tersebut:',
    options: [
      { key: 'A', text: 'Nilai $a + b$ adalah $-7$.' },
      {
        key: 'B',
        text: 'Faktor linear ketiga dari polinomial tersebut adalah $(x - 6)$.',
      },
      {
        key: 'C',
        text: 'Akar terkecil dari persamaan tersebut adalah $-6$.',
      },
      {
        key: 'D',
        text: 'Selisih antara akar terbesar dan akar terkecil adalah $8$.',
      },
      {
        key: 'E',
        text: 'Hasil kali ketiga akar ($x_1 \\cdot x_2 \\cdot x_3$) bernilai $-12$.',
      },
    ],
  },
  {
    id: 13,
    type: 'pg_kompleks',
    indicatorId: 6,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Sebuah tangki kaca akuarium berbentuk balok tanpa tutup memiliki ukuran bagian dalam: panjang $(x + 6)\\text{ dm}$, lebar $(x + 1)\\text{ dm}$, dan tinggi $(2x - 4)\\text{ dm}$. Volume maksimum air yang dapat ditampung akuarium tersebut adalah $72\\text{ liter}$ ($1\\text{ liter} = 1\\text{ dm}^3$).',
    visualStimulus: {
      kind: 'balok',
      lengthLabel: '(x + 6) dm',
      widthLabel: '(x + 1) dm',
      heightLabel: '(2x - 4) dm',
      volumeLabel: 'Kapasitas = 72 liter',
      caption: 'Model geometri akuarium berbentuk balok tanpa tutup',
    },
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR berdasarkan pemodelan matematis dan kelayakan dimensi akuarium:',
    options: [
      {
        key: 'A',
        text: 'Syarat kelayakan fisik dimensi positif mengharuskan nilai $x > 2$.',
      },
      {
        key: 'B',
        text: 'Nilai $x = -4$ merupakan akar persamaan volume, tetapi ditolak secara geometris.',
      },
      {
        key: 'C',
        text: 'Tinggi akuarium yang memenuhi kondisi volume tersebut adalah $4\\text{ dm}$.',
      },
      {
        key: 'D',
        text: 'Luas alas akuarium tersebut adalah $36\\text{ dm}^2$.',
      },
      {
        key: 'E',
        text: 'Total panjang seluruh $12$ rusuk kerangka balok tersebut adalah $60\\text{ dm}$.',
      },
    ],
  },
  {
    id: 14,
    type: 'pg_kompleks',
    indicatorId: 7,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Diberikan matriks $P$ dan $Q$ berordo $3 \\times 3$ dengan satu entri tak diketahui $k$ seperti tersaji di bawah ini. Didefinisikan $R = P - Q$ dan diketahui $\\det(R) = 13$.',
    visualStimulus: {
      kind: 'matrix',
      matrices: [
        {
          name: 'P',
          rows: [
            ['k', '3', '1'],
            ['2', '5', '-1'],
            ['1', '2', '4'],
          ],
        },
        {
          name: 'Q',
          rows: [
            ['1', '1', '1'],
            ['1', '2', '-2'],
            ['2', '0', '1'],
          ],
        },
      ],
      relationLabel: 'R = P - Q, det(R) = 13',
      caption: 'Matriks P dan Q berordo 3 × 3 dengan parameter k',
    },
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR mengenai matriks $R$:',
    options: [
      { key: 'A', text: 'Nilai parameter $k$ adalah $4$.' },
      {
        key: 'B',
        text: 'Jumlah elemen diagonal utama ($\\text{trace}$) matriks $R$ adalah $9$.',
      },
      { key: 'C', text: 'Nilai $\\det(2R)$ adalah $26$.' },
      {
        key: 'D',
        text: 'Matriks $R$ merupakan matriks nonsingular sehingga memiliki invers.',
      },
      { key: 'E', text: 'Nilai determinan transpos matriks $R$ ($\\det(R^T)$) adalah $-13$.' },
    ],
  },
  {
    id: 15,
    type: 'pg_kompleks',
    indicatorId: 9,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Ketinggian air laut $h(t)$ (dalam meter) di suatu dermaga pada waktu $t$ jam setelah pukul $00.00$ dimodelkan oleh fungsi $h(t) = 3 + 2\\cos(30^\\circ t)$ untuk $0 \\le t \\le 24$. Kapal logistik hanya boleh bersandar apabila ketinggian air laut minimal $4\\text{ meter}$. (Pada grafik di bawah, sumbu mendatar menyatakan waktu $t$ dalam satuan derajat fase $30^\\circ t$ dengan $t = x / 30^\\circ$, misalnya $360^\\circ$ setara $t = 12\\text{ jam}$).',
    visualStimulus: {
      kind: 'trig_graph',
      fnType: 'cos',
      amplitude: 2,
      frequency: 1,
      phaseDeg: 0,
      verticalShift: 3,
      xMinDeg: 0,
      xMaxDeg: 720,
      xStepDeg: 180,
      highlightPoints: [
        { xDeg: 0, y: 5, label: 't=0 (5m)' },
        { xDeg: 180, y: 1, label: 't=6 (1m)' },
        { xDeg: 360, y: 5, label: 't=12 (5m)' },
        { xDeg: 540, y: 1, label: 't=18 (1m)' },
      ],
      caption: 'Model ketinggian air laut h(t) = 3 + 2 cos(30°t) selama 24 jam (θ = 30°t)',
    },
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR berdasarkan model pasang surut dermaga tersebut:',
    options: [
      {
        key: 'A',
        text: 'Periode pasang surut air laut tersebut adalah $12\\text{ jam}$.',
      },
      {
        key: 'B',
        text: 'Ketinggian air terendah di dermaga adalah $1\\text{ meter}$, terjadi pertama kali pada pukul $06.00$.',
      },
      {
        key: 'C',
        text: 'Pada pukul $04.00$ ($t = 4$), kapal logistik dapat bersandar dengan aman.',
      },
      {
        key: 'D',
        text: 'Pada rentang pukul $10.00$ hingga pukul $14.00$, dermaga aman digunakan kapal untuk bersandar.',
      },
      {
        key: 'E',
        text: 'Dalam satu hari penuh ($0 \\le t \\le 24$), total durasi kapal dapat bersandar aman adalah $8\\text{ jam}$.',
      },
    ],
  },
  {
    id: 16,
    type: 'pg_kompleks',
    indicatorId: 10,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Suatu jajar genjang $PQRS$ memiliki panjang sisi $PQ = 10\\text{ cm}$, $PS = 6\\text{ cm}$, dan panjang diagonal $QS = 14\\text{ cm}$.',
    visualStimulus: {
      kind: 'parallelogram',
      ab: 10,
      ad: 6,
      bd: 14,
      labels: {
        A: 'P',
        B: 'Q',
        C: 'R',
        D: 'S',
        ab: '10 cm',
        ad: '6 cm',
        bd: '14 cm',
      },
      highlightAngle: 'A',
      caption: 'Jajar genjang PQRS dengan panjang sisi dan diagonal QS',
    },
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR mengenai ukuran sudut, diagonal, dan luas jajar genjang $PQRS$:',
    options: [
      { key: 'A', text: 'Nilai $\\cos \\angle QPS = -\\dfrac{1}{2}$.' },
      { key: 'B', text: 'Besar sudut $\\angle QPS$ adalah $120^\\circ$.' },
      { key: 'C', text: 'Panjang diagonal kedua $PR$ adalah $8\\text{ cm}$.' },
      {
        key: 'D',
        text: 'Luas jajar genjang $PQRS$ adalah $30\\sqrt{3}\\text{ cm}^2$.',
      },
      { key: 'E', text: 'Nilai $\\sin \\angle PSR = \\dfrac{1}{2}$.' },
    ],
  },
  {
    id: 17,
    type: 'pg_kompleks',
    indicatorId: 11,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Dua buah kapal bertolak secara bersamaan dari Pelabuhan $O$. Kapal $A$ berlayar dengan arah bearing $240^\\circ$ berkecepatan tetap $10\\text{ km/jam}$, sedangkan Kapal $B$ berlayar dengan arah bearing $180^\\circ$ berkecepatan tetap $15\\text{ km/jam}$. Keduanya diamati setelah berlayar selama $2\\text{ jam}$ (diagram menggunakan acuan Utara = $000^\\circ$, Timur = $+x$, Utara = $+y$).',
    visualStimulus: {
      kind: 'bearing',
      mode: 'from_origin',
      legs: [
        {
          label: 'Kapal A',
          bearingDeg: 240,
          distance: 20,
          distanceLabel: '20 km',
          detail: '240° (10 km/jam × 2 jam)',
          color: '#0d9488',
        },
        {
          label: 'Kapal B',
          bearingDeg: 180,
          distance: 30,
          distanceLabel: '30 km',
          detail: '180° (15 km/jam × 2 jam)',
          color: '#0284c7',
        },
      ],
      showSeparation: true,
      separationLabel: 'Jarak AB',
      caption: 'Diagram vektor perpindahan dan arah bearing kedua kapal dari Pelabuhan O',
    },
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang BENAR mengenai posisi dan jarak kedua kapal:',
    options: [
      {
        key: 'A',
        text: 'Sudut apit $\\angle AOB$ yang dibentuk lintasan kedua kapal adalah $60^\\circ$.',
      },
      {
        key: 'B',
        text: 'Jarak kedua kapal setelah berlayar selama $2\\text{ jam}$ adalah $10\\sqrt{7}\\text{ km}$.',
      },
      {
        key: 'C',
        text: 'Vektor perpindahan Kapal $A$ dari Pelabuhan $O$ adalah $(-10, -10\\sqrt{3})\\text{ km}$.',
      },
      {
        key: 'D',
        text: 'Setelah $2\\text{ jam}$, Kapal $B$ berada tepat $30\\text{ km}$ di sebelah selatan pelabuhan.',
      },
      {
        key: 'E',
        text: 'Jika keduanya terus berlayar dengan arah dan kecepatan tetap hingga total $4\\text{ jam}$, jarak antarkapal menjadi $20\\sqrt{7}\\text{ km}$.',
      },
    ],
  },
  {
    id: 18,
    type: 'pg_kompleks',
    indicatorId: 12,
    difficulty: 'Sulit',
    stimulusText:
      'Dalam kajian sudut berelasi dan sudut majemuk trigonometri, dikaji bentuk eksak dari $\\sin 240^\\circ$, $\\sin 255^\\circ$, dan $\\cos 315^\\circ$.',
    prompt:
      'Pilihlah SEMUA pernyataan berikut yang bernilai BENAR terkait nilai eksak fungsi trigonometri tersebut:',
    options: [
      {
        key: 'A',
        text: 'Nilai $\\sin 240^\\circ = -\\dfrac{\\sqrt{3}}{2}$.',
      },
      {
        key: 'B',
        text: 'Nilai $\\sin 255^\\circ = -\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.',
      },
      {
        key: 'C',
        text: 'Nilai $\\cos 315^\\circ = -\\dfrac{\\sqrt{2}}{2}$.',
      },
      {
        key: 'D',
        text: 'Nilai $\\sin 240^\\circ + \\sin 255^\\circ + \\cos 315^\\circ = \\dfrac{\\sqrt{2} - \\sqrt{6} - 2\\sqrt{3}}{4}$.',
      },
      {
        key: 'E',
        text: 'Nilai $\\sin 255^\\circ + \\cos 315^\\circ = \\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$.',
      },
    ],
  },

  // =====================================================================
  // BAGIAN III: BENAR / SALAH (SOAL 19 - 26) — TEPAT 3 PERNYATAAN/SOAL
  // =====================================================================
  {
    id: 19,
    type: 'benar_salah',
    indicatorId: 1,
    difficulty: 'Sulit',
    stimulusText:
      'Polinomial berderajat empat $F(x) = 2x^4 + x^3 - 3x^2 + 10x - 4$ dibagi oleh polinomial kuadrat $G(x) = x^2 + 2x - 3$, menghasilkan hasil bagi $H(x)$ dan sisa $S(x)$.',
    prompt:
      'Tentukan apakah masing-masing pernyataan berikut bernilai BENAR atau SALAH:',
    statements: [
      {
        id: 'P1',
        text: 'Hasil bagi pembagian $F(x)$ oleh $G(x)$ adalah $H(x) = 2x^2 - 3x + 9$.',
      },
      {
        id: 'P2',
        text: 'Sisa pembagian $F(x)$ oleh $G(x)$ adalah $S(x) = -17x + 23$.',
      },
      {
        id: 'P3',
        text: 'Jika $F(x)$ dibagi oleh $(x + 3)$, maka sisa pembagiannya adalah $-28$.',
      },
    ],
  },
  {
    id: 20,
    type: 'benar_salah',
    indicatorId: 3,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Suatu suku banyak $P(x)$ apabila dibagi $(x - 2)$ bersisa $7$ dan apabila dibagi $(x + 1)$ bersisa $-2$. Selanjutnya didefinisikan polinomial baru $Q(x) = x \\cdot P(x) + 4$.',
    prompt:
      'Evaluasilah kebenaran dari ketiga pernyataan matematis berikut:',
    statements: [
      {
        id: 'P1',
        text: 'Sisa pembagian $P(x)$ oleh $(x^2 - x - 2)$ adalah $3x + 1$.',
      },
      {
        id: 'P2',
        text: 'Sisa pembagian $Q(x)$ oleh $(x + 1)$ adalah $2$.',
      },
      {
        id: 'P3',
        text: 'Sisa pembagian $Q(x)$ oleh $(x^2 - x - 2)$ adalah $4x + 10$.',
      },
    ],
  },
  {
    id: 21,
    type: 'benar_salah',
    indicatorId: 5,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Diketahui suku banyak $P(x) = x^3 + mx^2 - 5x + n$ memiliki faktor-faktor linear $(x - 1)$ dan $(x + 3)$.',
    prompt:
      'Tentukan BENAR atau SALAH untuk setiap pernyataan berikut mengenai $P(x)$:',
    statements: [
      { id: 'P1', text: 'Nilai dari $m + n$ sama dengan $4$.' },
      {
        id: 'P2',
        text: 'Ketiga akar persamaan $P(x) = 0$ semuanya merupakan bilangan real yang saling berbeda.',
      },
      {
        id: 'P3',
        text: 'Untuk setiap bilangan real $x > -3$ dengan $x \\neq 1$, berlaku $P(x) > 0$.',
      },
    ],
  },
  {
    id: 22,
    type: 'benar_salah',
    indicatorId: 6,
    difficulty: 'Sulit',
    stimulusText:
      'Sebuah bak penampungan air berbentuk balok mempunyai panjang $(2x + 4)\\text{ dm}$, lebar $(x + 2)\\text{ dm}$, dan tinggi $(x - 1)\\text{ dm}$. Kapasitas penuh bak penampungan tersebut adalah $216\\text{ liter}$.',
    visualStimulus: {
      kind: 'balok',
      lengthLabel: '(2x + 4) dm',
      widthLabel: '(x + 2) dm',
      heightLabel: '(x - 1) dm',
      volumeLabel: 'Kapasitas = 216 liter',
      caption: 'Sketsa bak penampungan air berbentuk balok',
    },
    prompt:
      'Tentukan BENAR atau SALAH untuk ketiga pernyataan terkait pemodelan bak penampungan air tersebut:',
    statements: [
      {
        id: 'P1',
        text: 'Persamaan volume balok tersebut dapat disederhanakan menjadi $x^3 + 3x^2 - 112 = 0$.',
      },
      {
        id: 'P2',
        text: 'Kelayakan ukuran geometris bak mengharuskan nilai parameter $x > 1$.',
      },
      {
        id: 'P3',
        text: 'Ukuran panjang dan tinggi bak tersebut berturut-turut adalah $10\\text{ dm}$ dan $3\\text{ dm}$.',
      },
    ],
  },
  {
    id: 23,
    type: 'benar_salah',
    indicatorId: 8,
    difficulty: 'Sulit',
    stimulusText:
      'Diberikan matriks $M$ dan $N$ berordo $2 \\times 2$ pada diagram berikut. Diketahui matriks $X$ memenuhi persamaan matriks $XM = N$.',
    visualStimulus: {
      kind: 'matrix',
      matrices: [
        {
          name: 'M',
          rows: [
            ['3', '2'],
            ['4', '3'],
          ],
        },
        {
          name: 'N',
          rows: [
            ['5', '4'],
            ['1', '2'],
          ],
        },
      ],
      relationLabel: 'XM = N',
      caption: 'Persamaan matriks dengan perkalian kanan',
    },
    prompt:
      'Tentukan BENAR atau SALAH untuk setiap pernyataan tentang matriks $X$:',
    statements: [
      {
        id: 'P1',
        text: 'Matriks $X$ diperoleh melalui perhitungan $X = M^{-1} N$.',
      },
      {
        id: 'P2',
        text: 'Elemen pada baris ke-1 kolom ke-2 dari matriks $X$ adalah $2$.',
      },
      {
        id: 'P3',
        text: 'Nilai determinan dari matriks $X$ adalah $6$.',
      },
    ],
  },
  {
    id: 24,
    type: 'benar_salah',
    indicatorId: 9,
    difficulty: 'Sulit',
    stimulusText:
      'Perhatikan grafik fungsi trigonometri $g(x) = -2\\cos(3x) + 1$ pada interval $0^\\circ \\le x \\le 240^\\circ$ yang ditampilkan di bawah ini.',
    visualStimulus: {
      kind: 'trig_graph',
      fnType: 'cos',
      amplitude: -2,
      frequency: 3,
      phaseDeg: 0,
      verticalShift: 1,
      xMinDeg: 0,
      xMaxDeg: 240,
      xStepDeg: 30,
      highlightPoints: [
        { xDeg: 0, y: -1, label: '(0°, -1)' },
        { xDeg: 60, y: 3, label: '(60°, 3)' },
        { xDeg: 120, y: -1, label: '(120°, -1)' },
        { xDeg: 180, y: 3, label: '(180°, 3)' },
      ],
      caption: 'Grafik fungsi g(x) = -2 cos(3x) + 1 pada [0°, 240°]',
    },
    prompt:
      'Tentukan BENAR atau SALAH untuk ketiga pernyataan analisis grafik berikut:',
    statements: [
      {
        id: 'P1',
        text: 'Daerah hasil (range) dari fungsi $g(x)$ adalah $[-1, 3]$.',
      },
      {
        id: 'P2',
        text: 'Periode dasar dari grafik fungsi $g(x)$ adalah $120^\\circ$.',
      },
      {
        id: 'P3',
        text: 'Pada interval $0^\\circ \\le x \\le 240^\\circ$, kurva $y = g(x)$ memotong sumbu-$x$ tepat sebanyak $2$ kali.',
      },
    ],
  },
  {
    id: 25,
    type: 'benar_salah',
    indicatorId: 11,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Sebuah kapal patroli bertolak dari Dermaga $P$ sejauh $40\\text{ km}$ dengan arah bearing $030^\\circ$ menuju Titik $Q$. Dari Titik $Q$, kapal berbelok dan melanjutkan pelayaran sejauh $30\\text{ km}$ dengan arah bearing $120^\\circ$ hingga tiba di Titik $R$.',
    visualStimulus: {
      kind: 'bearing',
      mode: 'sequential',
      legs: [
        {
          label: 'Tahap 1 (P → Q)',
          bearingDeg: 30,
          distance: 40,
          distanceLabel: '40 km',
          detail: '030°',
          color: '#0d9488',
        },
        {
          label: 'Tahap 2 (Q → R)',
          bearingDeg: 120,
          distance: 30,
          distanceLabel: '30 km',
          detail: '120°',
          color: '#0284c7',
        },
      ],
      showSeparation: true,
      separationLabel: 'PR',
      caption: 'Lintasan pelayaran dua tahap dari Dermaga P menuju Q lalu R',
    },
    prompt:
      'Tentukan BENAR atau SALAH untuk setiap pernyataan tentang rute kapal patroli tersebut:',
    statements: [
      {
        id: 'P1',
        text: 'Sudut belok $\\angle PQR$ yang dibentuk pada titik $Q$ besarnya tepat $90^\\circ$.',
      },
      {
        id: 'P2',
        text: 'Jarak garis lurus dari Dermaga $P$ ke Titik $R$ adalah $50\\text{ km}$.',
      },
      {
        id: 'P3',
        text: 'Arah bearing posisi Titik $R$ jika diukur dari Dermaga $P$ tepat sebesar $075^\\circ$.',
      },
    ],
  },
  {
    id: 26,
    type: 'benar_salah',
    indicatorId: 12,
    difficulty: 'Sulit',
    stimulusText:
      'Diketahui sebuah segitiga $ABC$ mempunyai panjang sisi-sisi $a = BC = \\sqrt{3}\\text{ cm}$, $b = AC = \\sqrt{5}\\text{ cm}$, dan $c = AB = 2\\sqrt{3}\\text{ cm}$ seperti pada ilustrasi berikut.',
    visualStimulus: {
      kind: 'triangle',
      a: Math.sqrt(3),
      b: Math.sqrt(5),
      c: 2 * Math.sqrt(3),
      labels: {
        A: 'A',
        B: 'B',
        C: 'C',
        a: '√3 cm',
        b: '√5 cm',
        c: '2√3 cm',
      },
      showAngleAt: 'C',
      angleValueLabel: '∠C',
      caption: 'Segitiga ABC dengan ketiga panjang sisi diketahui secara proporsional',
    },
    prompt:
      'Tentukan BENAR atau SALAH untuk setiap pernyataan trigonometri tentang $\\triangle ABC$:',
    statements: [
      {
        id: 'P1',
        text: 'Nilai $\\cos C$ pada segitiga tersebut adalah $-\\dfrac{2\\sqrt{15}}{15}$.',
      },
      {
        id: 'P2',
        text: 'Segitiga $ABC$ merupakan segitiga lancip di ketiga sudutnya.',
      },
      {
        id: 'P3',
        text: 'Nilai $\\cos B$ pada segitiga tersebut adalah $\\dfrac{5}{6}$.',
      },
    ],
  },

  // =====================================================================
  // BAGIAN IV: MENJODOHKAN (SOAL 27 - 35)
  // =====================================================================
  {
    id: 27,
    type: 'menjodohkan',
    indicatorId: 1,
    difficulty: 'Sulit',
    stimulusText:
      'Empat buah operasi pembagian polinomial oleh pembagi berderajat dua disajikan pada daftar sebelah kiri. Selesaikan pembagian masing-masing untuk menemukan sisa pembagian $S(x)$ yang tepat.',
    prompt:
      'Pasangkan setiap pembagian polinomial di kolom kiri dengan sisa pembagian $S(x)$ yang sesuai di kolom kanan:',
    matchingLeft: [
      { id: 'L1', leftText: '$(x^3 + 2x^2 - 5x + 4) \\div (x^2 - 1)$' },
      { id: 'L2', leftText: '$(2x^3 - x^2 + 3x + 5) \\div (x^2 + x + 1)$' },
      { id: 'L3', leftText: '$(3x^3 + 4x^2 + 5x - 6) \\div (x^2 + 2x + 3)$' },
      { id: 'L4', leftText: '$(x^4 - 3x^2 + 2x + 1) \\div (x^2 - 2x + 1)$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$S(x) = 0$' },
      { id: 'R_OPT_2', text: '$S(x) = 4x + 8$' },
      { id: 'R_OPT_3', text: '$S(x) = 1$' },
      { id: 'R_OPT_4', text: '$S(x) = -4x + 6$' },
      { id: 'R_OPT_5', text: '$S(x) = 2x - 5$' },
    ],
  },
  {
    id: 28,
    type: 'menjodohkan',
    indicatorId: 2,
    difficulty: 'Sedang',
    stimulusText:
      'Empat persamaan polinomial berderajat tiga diberikan pada kolom kiri. Tentukan akar-akar rasional dari masing-masing persamaan menggunakan Teorema Akar Rasional dan pemfaktoran.',
    prompt:
      'Jodohkan setiap persamaan polinomial dengan himpunan akar-akar yang tepat:',
    matchingLeft: [
      { id: 'L1', leftText: '$x^3 - 3x^2 - 6x + 8 = 0$' },
      { id: 'L2', leftText: '$x^3 + 3x^2 - 6x - 8 = 0$' },
      { id: 'L3', leftText: '$x^3 - 6x^2 + 11x - 6 = 0$' },
      { id: 'L4', leftText: '$x^3 - 7x + 6 = 0$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$\\{-4, -1, 2\\}$' },
      { id: 'R_OPT_2', text: '$\\{-3, 1, 2\\}$' },
      { id: 'R_OPT_3', text: '$\\{-2, 1, 4\\}$' },
      { id: 'R_OPT_4', text: '$\\{1, 2, 3\\}$' },
      { id: 'R_OPT_5', text: '$\\{-2, -1, 4\\}$' },
    ],
  },
  {
    id: 29,
    type: 'menjodohkan',
    indicatorId: 3,
    difficulty: 'Sulit',
    stimulusText:
      'Gunakan Teorema Sisa untuk menentukan koefisien yang belum diketahui pada masing-masing suku banyak berikut.',
    prompt:
      'Pasangkan setiap kondisi pembagian polinomial di kolom kiri dengan nilai konstanta yang memenuhi:',
    matchingLeft: [
      {
        id: 'L1',
        leftText:
          '$P(x) = x^3 + ax^2 - 2x + 5$ dibagi $(x - 2)$ bersisa $13$, nilai $a$',
      },
      {
        id: 'L2',
        leftText:
          '$P(x) = 2x^3 - 3x^2 + kx + 4$ habis dibagi $(x + 1)$, nilai $k$',
      },
      {
        id: 'L3',
        leftText:
          '$P(x) = x^3 + 2x^2 + mx - 6$ dibagi $(x - 1)$ bersisa $2$, nilai $m$',
      },
      {
        id: 'L4',
        leftText:
          '$P(x) = 2x^3 + 5x^2 + 3x + b$ dibagi $(x + 2)$ bersisa $1$, nilai $b$',
      },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$5$' },
      { id: 'R_OPT_2', text: '$-1$' },
      { id: 'R_OPT_3', text: '$3$' },
      { id: 'R_OPT_4', text: '$1$' },
      { id: 'R_OPT_5', text: '$-3$' },
    ],
  },
  {
    id: 30,
    type: 'menjodohkan',
    indicatorId: 7,
    difficulty: 'Sulit',
    stimulusText:
      'Diketahui dua matriks berordo $3 \\times 3$, yaitu matriks $A$ dan matriks $B$ pada diagram berikut. Didefinisikan matriks $C = A - B$.',
    visualStimulus: {
      kind: 'matrix',
      matrices: [
        {
          name: 'A',
          rows: [
            ['3', '1', '2'],
            ['0', '4', '-1'],
            ['2', '1', '5'],
          ],
        },
        {
          name: 'B',
          rows: [
            ['1', '1', '0'],
            ['-1', '2', '-2'],
            ['2', '0', '3'],
          ],
        },
      ],
      relationLabel: 'C = A - B',
      caption: 'Matriks A dan B berordo 3 × 3',
    },
    prompt:
      'Pasangkan setiap ekspresi matriks pada kolom kiri dengan nilai skalar yang tepat:',
    matchingLeft: [
      { id: 'L1', leftText: 'Nilai $\\det(C)$' },
      { id: 'L2', leftText: 'Jumlah elemen diagonal utama ($\\text{trace}$) matriks $C$' },
      { id: 'L3', leftText: 'Nilai $\\det(B)$' },
      { id: 'L4', leftText: 'Elemen baris ke-2 kolom ke-3 dari $(2A - B)$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$5$' },
      { id: 'R_OPT_2', text: '$0$' },
      { id: 'R_OPT_3', text: '$8$' },
      { id: 'R_OPT_4', text: '$6$' },
      { id: 'R_OPT_5', text: '$12$' },
    ],
  },
  {
    id: 31,
    type: 'menjodohkan',
    indicatorId: 8,
    difficulty: 'Sedang',
    stimulusText:
      'Diberikan matriks $A$ dan matriks $B$ berordo $2 \\times 2$ seperti pada gambar. Matriks $X$ memenuhi $AX = B$ dan matriks $Y$ memenuhi $YA = B$.',
    visualStimulus: {
      kind: 'matrix',
      matrices: [
        {
          name: 'A',
          rows: [
            ['2', '1'],
            ['5', '3'],
          ],
        },
        {
          name: 'B',
          rows: [
            ['4', '2'],
            ['1', '3'],
          ],
        },
      ],
      relationLabel: 'AX = B dan YA = B',
      caption: 'Dua persamaan matriks berordo 2 × 2',
    },
    prompt:
      'Jodohkan setiap besaran matriks di kolom kiri dengan hasil perhitungan yang sesuai:',
    matchingLeft: [
      { id: 'L1', leftText: 'Nilai $\\det(A^{-1}B)$' },
      { id: 'L2', leftText: 'Jumlah seluruh elemen matriks $A^{-1}$' },
      { id: 'L3', leftText: 'Elemen baris ke-1 kolom ke-1 dari matriks $X$' },
      { id: 'L4', leftText: 'Elemen baris ke-2 kolom ke-2 dari matriks $Y$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$-1$' },
      { id: 'R_OPT_2', text: '$5$' },
      { id: 'R_OPT_3', text: '$10$' },
      { id: 'R_OPT_4', text: '$11$' },
      { id: 'R_OPT_5', text: '$-4$' },
    ],
  },
  {
    id: 32,
    type: 'menjodohkan',
    indicatorId: 9,
    difficulty: 'Sulit',
    stimulusText:
      'Empat persamaan fungsi trigonometri diberikan dalam variabel sudut $x$ (dalam derajat). Analisis amplitudo, periode, dan nilai ekstremumnya.',
    prompt:
      'Pasangkan setiap persamaan fungsi trigonometri dengan karakteristik grafik yang tepat:',
    matchingLeft: [
      { id: 'L1', leftText: '$y = 4\\sin(3x - 30^\\circ) + 2$' },
      { id: 'L2', leftText: '$y = -3\\cos(2x) + 1$' },
      { id: 'L3', leftText: '$y = 2\\sin\\left(\\dfrac{1}{2}x\\right) - 3$' },
      { id: 'L4', leftText: '$y = 5\\cos(4x + 60^\\circ)$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: 'Amplitudo $3$, periode $180^\\circ$, minimum $-2$' },
      { id: 'R_OPT_2', text: 'Amplitudo $5$, periode $90^\\circ$, minimum $-5$' },
      { id: 'R_OPT_3', text: 'Amplitudo $4$, periode $120^\\circ$, maksimum $6$' },
      { id: 'R_OPT_4', text: 'Amplitudo $2$, periode $720^\\circ$, maksimum $-1$' },
      { id: 'R_OPT_5', text: 'Amplitudo $4$, periode $240^\\circ$, maksimum $6$' },
    ],
  },
  {
    id: 33,
    type: 'menjodohkan',
    indicatorId: 10,
    difficulty: 'Sedang',
    stimulusText:
      'Sebuah jajar genjang $KLMN$ mempunyai panjang sisi $KL = 5\\text{ cm}$, $KN = 4\\text{ cm}$, dan panjang diagonal $LN = \\sqrt{21}\\text{ cm}$ seperti terlihat pada diagram.',
    visualStimulus: {
      kind: 'parallelogram',
      ab: 5,
      ad: 4,
      bd: Math.sqrt(21),
      labels: {
        A: 'K',
        B: 'L',
        C: 'M',
        D: 'N',
        ab: '5 cm',
        ad: '4 cm',
        bd: '√21 cm',
      },
      highlightAngle: 'A',
      caption: 'Jajar genjang KLMN dengan diagonal LN = √21 cm',
    },
    prompt:
      'Pasangkan setiap unsur geometris jajar genjang $KLMN$ di kolom kiri dengan nilai eksaknya di kolom kanan:',
    matchingLeft: [
      { id: 'L1', leftText: 'Nilai $\\cos \\angle LKN$' },
      { id: 'L2', leftText: 'Nilai $\\cos \\angle KNM$' },
      { id: 'L3', leftText: 'Panjang diagonal $KM$' },
      { id: 'L4', leftText: 'Luas jajar genjang $KLMN$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$\\sqrt{61}\\text{ cm}$' },
      { id: 'R_OPT_2', text: '$-\\dfrac{1}{2}$' },
      { id: 'R_OPT_3', text: '$10\\sqrt{3}\\text{ cm}^2$' },
      { id: 'R_OPT_4', text: '$\\dfrac{1}{2}$' },
      { id: 'R_OPT_5', text: '$20\\sqrt{3}\\text{ cm}^2$' },
    ],
  },
  {
    id: 34,
    type: 'menjodohkan',
    indicatorId: 11,
    difficulty: 'Sulit',
    stimulusText:
      'Sebuah kapal bergerak lurus dari titik asal $O(0, 0)$ pada bidang koordinat Kartesius di mana sumbu $+x$ mengarah ke Timur ($090^\\circ$) dan sumbu $+y$ mengarah ke Utara ($000^\\circ$).',
    prompt:
      'Pasangkan setiap instruksi pelayaran sejauh $12\\text{ km}$ di kolom kiri dengan vektor posisi akhirnya $(x, y)$ dalam $\\text{km}$:',
    matchingLeft: [
      { id: 'L1', leftText: 'Berlayar $12\\text{ km}$ dengan bearing $030^\\circ$' },
      { id: 'L2', leftText: 'Berlayar $12\\text{ km}$ dengan bearing $120^\\circ$' },
      { id: 'L3', leftText: 'Berlayar $12\\text{ km}$ dengan bearing $240^\\circ$' },
      { id: 'L4', leftText: 'Berlayar $12\\text{ km}$ dengan bearing $315^\\circ$' },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$(-6\\sqrt{3}, -6)$' },
      { id: 'R_OPT_2', text: '$(6, 6\\sqrt{3})$' },
      { id: 'R_OPT_3', text: '$(-6\\sqrt{2}, 6\\sqrt{2})$' },
      { id: 'R_OPT_4', text: '$(6\\sqrt{3}, -6)$' },
      { id: 'R_OPT_5', text: '$(-6, 6\\sqrt{3})$' },
    ],
  },
  {
    id: 35,
    type: 'menjodohkan',
    indicatorId: 12,
    difficulty: 'Sangat Sulit',
    stimulusText:
      'Empat persoalan penerapan Aturan Sinus, Aturan Cosinus, dan Luas Segitiga pada $\\triangle ABC$ disajikan pada daftar berikut.',
    prompt:
      'Pasangkan setiap persoalan segitiga di kolom kiri dengan hasil perhitungan eksaknya di kolom kanan:',
    matchingLeft: [
      {
        id: 'L1',
        leftText:
          '$a = 8\\text{ cm}$, $b = 6\\text{ cm}$, $\\angle C = 60^\\circ$; tentukan luas $\\triangle ABC$',
      },
      {
        id: 'L2',
        leftText:
          '$a = 6\\sqrt{2}\\text{ cm}$, $\\angle A = 45^\\circ$, $\\angle B = 60^\\circ$; tentukan panjang $b$',
      },
      {
        id: 'L3',
        leftText:
          '$a = 5\\text{ cm}$, $b = 7\\text{ cm}$, $c = 8\\text{ cm}$; tentukan nilai $\\cos B$',
      },
      {
        id: 'L4',
        leftText:
          '$\\angle A = 30^\\circ$, $b = 10\\text{ cm}$, $c = 6\\sqrt{3}\\text{ cm}$; tentukan panjang $a$',
      },
    ],
    matchingRightOptions: [
      { id: 'R_OPT_1', text: '$\\dfrac{1}{2}$' },
      { id: 'R_OPT_2', text: '$12\\sqrt{3}\\text{ cm}^2$' },
      { id: 'R_OPT_3', text: '$2\\sqrt{7}\\text{ cm}$' },
      { id: 'R_OPT_4', text: '$6\\sqrt{3}\\text{ cm}$' },
      { id: 'R_OPT_5', text: '$6\\sqrt{2}\\text{ cm}$' },
    ],
  },
];
