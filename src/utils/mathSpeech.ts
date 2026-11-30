/**
 * Converts LaTeX math and academic notation into natural spoken Indonesian
 * so Mr Jo reads formulas accurately without ever pronouncing raw LaTeX symbols.
 */
export function mathToIndonesianSpeech(input: string): string {
  if (!input) return '';

  let text = input;

  // Strip display/inline math delimiters while keeping spaces
  text = text.replace(/\$\$/g, ' ');
  text = text.replace(/\$/g, ' ');

  // Handle common matrices like \begin{pmatrix} ... \end{pmatrix} or \begin{bmatrix} ... \end{bmatrix}
  text = text.replace(
    /\\begin\{[pbv]?matrix\}([\s\S]*?)\\end\{[pbv]?matrix\}/g,
    (_m, inner: string) => {
      const rows = inner
        .split(/\\\\/)
        .map((r) => r.trim())
        .filter(Boolean)
        .map((r, idx) => `baris ke-${idx + 1}: ${r.replace(/&/g, ', ')}`);
      return ` matriks dengan ${rows.join('; ')} `;
    }
  );

  // Fractions: \frac{a}{b} or \dfrac{a}{b}
  for (let i = 0; i < 3; i++) {
    text = text.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, ' $1 per $2 ');
  }

  // Square roots: \sqrt{x}
  text = text.replace(/\\sqrt\{([^{}]+)\}/g, ' akar $1 ');
  text = text.replace(/\\sqrt\s*([A-Za-z0-9]+)/g, ' akar $1 ');

  // Trig and math functions
  text = text.replace(/\\sin\b/g, ' sinus ');
  text = text.replace(/\\cos\b/g, ' kosinus ');
  text = text.replace(/\\tan\b/g, ' tangen ');
  text = text.replace(/\\arctan\b/g, ' arkus tangen ');
  text = text.replace(/\\det\b/g, ' determinan ');
  text = text.replace(/\\text\{([^{}]+)\}/g, ' $1 ');
  text = text.replace(/\\mathrm\{([^{}]+)\}/g, ' $1 ');
  text = text.replace(/\\operatorname\{tr\}/g, ' trace ');

  // Geometry & symbols
  text = text.replace(/\\angle/g, ' sudut ');
  text = text.replace(/\\triangle/g, ' segitiga ');
  text = text.replace(/\\pi/g, ' pi ');
  text = text.replace(/\\theta/g, ' teta ');
  text = text.replace(/\\alpha/g, ' alfa ');
  text = text.replace(/\\beta/g, ' beta ');
  text = text.replace(/\\gamma/g, ' gama ');
  text = text.replace(/\\cdot/g, ' dikali ');
  text = text.replace(/\\times/g, ' dikali ');
  text = text.replace(/\\div/g, ' dibagi ');
  text = text.replace(/\\pm/g, ' plus minus ');
  text = text.replace(/\\le/g, ' kurang dari atau sama dengan ');
  text = text.replace(/\\ge/g, ' lebih dari atau sama dengan ');
  text = text.replace(/\\neq/g, ' tidak sama dengan ');
  text = text.replace(/\\approx/g, ' kira-kira sama dengan ');
  text = text.replace(/\\Rightarrow/g, ', maka ');
  text = text.replace(/\\implies/g, ', sehingga ');
  text = text.replace(/\\iff/g, ' jika dan hanya jika ');
  text = text.replace(/\\in/g, ' anggota ');

  // Degrees
  text = text.replace(/\^\{\\circ\}/g, ' derajat ');
  text = text.replace(/\^\\circ/g, ' derajat ');
  text = text.replace(/°/g, ' derajat ');

  // Inverse / Transpose / Powers
  text = text.replace(/\^\{-1\}/g, ' invers ');
  text = text.replace(/\^\{T\}/g, ' transpos ');
  text = text.replace(/\^T\b/g, ' transpos ');
  text = text.replace(/\^\{2\}|\^2\b/g, ' kuadrat ');
  text = text.replace(/\^\{3\}|\^3\b/g, ' pangkat tiga ');
  text = text.replace(/\^\{4\}|\^4\b/g, ' pangkat empat ');
  text = text.replace(/\^\{([^{}]+)\}/g, ' pangkat $1 ');
  text = text.replace(/\^([A-Za-z0-9]+)/g, ' pangkat $1 ');

  // Subscripts
  text = text.replace(/_\{([^{}]+)\}/g, ' $1 ');
  text = text.replace(/_([A-Za-z0-9]+)/g, ' $1 ');

  // Unicode superscripts & roots
  text = text.replace(/²/g, ' kuadrat ');
  text = text.replace(/³/g, ' pangkat tiga ');
  text = text.replace(/√([0-9A-Za-z]+)/g, ' akar $1 ');
  text = text.replace(/√/g, ' akar ');
  text = text.replace(/∠/g, ' sudut ');
  text = text.replace(/△/g, ' segitiga ');
  text = text.replace(/×/g, ' kali ');
  text = text.replace(/≤/g, ' kurang dari sama dengan ');
  text = text.replace(/≥/g, ' lebih dari sama dengan ');
  text = text.replace(/≠/g, ' tidak sama dengan ');

  // Clean remaining LaTeX braces & commands
  text = text.replace(/\\left|\\right/g, '');
  text = text.replace(/\\quad|\\qquad|\\,|\\;|\\!/g, ' ');
  text = text.replace(/\\[a-zA-Z]+/g, ' ');
  text = text.replace(/[{}]/g, '');

  // Operators surrounded by math tokens
  text = text.replace(/\s*=\s*/g, ' sama dengan ');
  text = text.replace(/\s*\+\s*/g, ' ditambah ');
  text = text.replace(/(\w|\))\s*-\s*(\w|\()/g, '$1 dikurangi $2');
  text = text.replace(/(^|\s)-(\d)/g, '$1negatif $2');

  // Collapse extra spaces
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}
