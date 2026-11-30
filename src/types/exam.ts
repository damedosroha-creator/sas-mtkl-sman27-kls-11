export type QuestionType =
  | 'pg_biasa'
  | 'pg_kompleks'
  | 'benar_salah'
  | 'menjodohkan';

export type DifficultyLevel = 'Sedang' | 'Sulit' | 'Sangat Sulit';

export type IndicatorId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface IndicatorInfo {
  id: IndicatorId;
  topicGroup:
    | 'Polinomial'
    | 'Penerapan Polinomial'
    | 'Matriks'
    | 'Trigonometri & Grafik'
    | 'Geometri & Sudut'
    | 'Vektor & Bearing'
    | 'Segitiga & Trigonometri';
  code: string;
  title: string;
  description: string;
}

export type VisualStimulus =
  | {
      kind: 'balok';
      lengthLabel: string;
      widthLabel: string;
      heightLabel: string;
      volumeLabel?: string;
      caption?: string;
    }
  | {
      kind: 'matrix';
      matrices: Array<{
        name: string;
        rows: string[][];
      }>;
      relationLabel?: string;
      caption?: string;
    }
  | {
      kind: 'trig_graph';
      fnType: 'sin' | 'cos';
      amplitude: number;
      frequency: number;
      phaseDeg: number;
      verticalShift: number;
      xMinDeg: number;
      xMaxDeg: number;
      xStepDeg: number;
      highlightPoints?: Array<{
        xDeg: number;
        y: number;
        label: string;
      }>;
      caption?: string;
    }
  | {
      kind: 'parallelogram';
      ab: number;
      ad: number;
      bd: number;
      labels?: {
        A?: string;
        B?: string;
        C?: string;
        D?: string;
        ab?: string;
        ad?: string;
        bd?: string;
      };
      highlightAngle?: 'A' | 'D';
      caption?: string;
    }
  | {
      kind: 'triangle';
      a: number;
      b: number;
      c: number;
      labels?: {
        A?: string;
        B?: string;
        C?: string;
        a?: string;
        b?: string;
        c?: string;
      };
      showAngleAt?: 'A' | 'B' | 'C';
      angleValueLabel?: string;
      caption?: string;
    }
  | {
      kind: 'bearing';
      mode: 'from_origin' | 'sequential';
      legs: Array<{
        label: string;
        bearingDeg: number;
        distance: number;
        distanceLabel: string;
        detail?: string;
        color?: string;
      }>;
      showSeparation?: boolean;
      separationLabel?: string;
      caption?: string;
    }
  | {
      kind: 'table';
      headers: string[];
      rows: string[][];
      caption?: string;
    };

export interface OptionItem {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface TrueFalseStatement {
  id: 'P1' | 'P2' | 'P3';
  text: string;
}

export interface MatchingItem {
  id: string;
  leftText: string;
}

export interface MatchingRightOption {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  type: QuestionType;
  indicatorId: IndicatorId;
  difficulty: DifficultyLevel;
  stimulusText: string;
  visualStimulus?: VisualStimulus;
  prompt: string;
  options?: OptionItem[]; // pg_biasa & pg_kompleks
  statements?: TrueFalseStatement[]; // benar_salah (exactly 3)
  matchingLeft?: MatchingItem[]; // menjodohkan
  matchingRightOptions?: MatchingRightOption[]; // menjodohkan (shuffled)
}

export type AnswerKey =
  | {
      type: 'pg_biasa';
      correctKey: 'A' | 'B' | 'C' | 'D' | 'E';
    }
  | {
      type: 'pg_kompleks';
      correctKeys: Array<'A' | 'B' | 'C' | 'D' | 'E'>;
    }
  | {
      type: 'benar_salah';
      correctMap: Record<'P1' | 'P2' | 'P3', boolean>;
    }
  | {
      type: 'menjodohkan';
      correctPairs: Record<string, string>; // leftId -> rightId
    };

export interface ExplanationHighlights {
  rumusUtama: string;
  sifatPenting: string;
  trikPenyelesaian: string;
  kesalahanUmum: string;
}

export interface QuestionExplanation {
  questionId: number;
  konsepDasar: string;
  landasanTeoretis: string;
  rumusPenting: string[];
  diketahui: string[];
  ditanyakan: string;
  langkahPenyelesaian: string[];
  hasilAkhir: string;
  analisisJawaban: string[];
  highlights: ExplanationHighlights;
}

export type StudentAnswer =
  | {
      type: 'pg_biasa';
      selectedKey: 'A' | 'B' | 'C' | 'D' | 'E' | null;
    }
  | {
      type: 'pg_kompleks';
      selectedKeys: Array<'A' | 'B' | 'C' | 'D' | 'E'>;
    }
  | {
      type: 'benar_salah';
      choices: Partial<Record<'P1' | 'P2' | 'P3', boolean>>;
    }
  | {
      type: 'menjodohkan';
      pairs: Record<string, string>;
    };

export type AnswersMap = Record<number, StudentAnswer>;

export type AppScreen =
  | 'opening'
  | 'login'
  | 'instructions'
  | 'exam'
  | 'results'
  | 'teacher';

export interface StudentProfile {
  fullName: string;
  className: string;
}

export interface ExamProgressState {
  version: number;
  student: StudentProfile | null;
  screen: AppScreen;
  currentQuestionIndex: number; // 0..34
  answers: AnswersMap;
  remainingSeconds: number; // starts at 5400 (90 min)
  lastTickTimestamp: number | null;
  startedAt: number | null;
  submittedAt: number | null;
  isSubmitted: boolean;
  timeUsedSeconds: number;
}
