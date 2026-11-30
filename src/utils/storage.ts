import { ExamProgressState } from '../types/exam';

export const TOTAL_EXAM_SECONDS = 90 * 60; // 5400 seconds (90 minutes)
export const STORAGE_KEY = 'lsas_mat_lanjut_pro_progress_v1';

export function createInitialProgressState(): ExamProgressState {
  return {
    version: 1,
    student: null,
    screen: 'opening',
    currentQuestionIndex: 0,
    answers: {},
    remainingSeconds: TOTAL_EXAM_SECONDS,
    lastTickTimestamp: null,
    startedAt: null,
    submittedAt: null,
    isSubmitted: false,
    timeUsedSeconds: 0,
  };
}

export function loadProgressState(): ExamProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = JSON.parse(raw) as ExamProgressState;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return createInitialProgressState();
    }

    // Reconcile elapsed time if student was actively in exam when page reloaded
    let remaining =
      typeof parsed.remainingSeconds === 'number'
        ? parsed.remainingSeconds
        : TOTAL_EXAM_SECONDS;

    if (
      parsed.screen === 'exam' &&
      !parsed.isSubmitted &&
      typeof parsed.lastTickTimestamp === 'number'
    ) {
      const elapsedWhileAway = Math.max(
        0,
        Math.floor((Date.now() - parsed.lastTickTimestamp) / 1000)
      );
      // Cap single-reload catchup to remaining seconds cleanly
      remaining = Math.max(0, remaining - elapsedWhileAway);
    }

    return {
      ...createInitialProgressState(),
      ...parsed,
      remainingSeconds: remaining,
      lastTickTimestamp:
        parsed.screen === 'exam' && !parsed.isSubmitted ? Date.now() : parsed.lastTickTimestamp,
    };
  } catch {
    return createInitialProgressState();
  }
}

export function saveProgressState(state: ExamProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearProgressState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
