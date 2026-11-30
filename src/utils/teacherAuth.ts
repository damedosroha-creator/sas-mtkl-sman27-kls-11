const TEACHER_PASSCODE = 'ABC';
const TEACHER_SESSION_KEY = 'lsas_mat_lanjut_pro_teacher_unlocked_v1';

export function validateTeacherPassword(input: string): boolean {
  return input.trim() === TEACHER_PASSCODE;
}

export function isTeacherUnlockedInSession(): boolean {
  try {
    return window.sessionStorage.getItem(TEACHER_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setTeacherUnlockedInSession(unlocked: boolean): void {
  try {
    if (unlocked) {
      window.sessionStorage.setItem(TEACHER_SESSION_KEY, 'true');
    } else {
      window.sessionStorage.removeItem(TEACHER_SESSION_KEY);
    }
  } catch {
    // Ignore storage unavailability
  }
}
