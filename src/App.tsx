import { useCallback, useEffect, useRef, useState } from 'react';
import { ExamWorkspace } from './components/ExamWorkspace';
import { InstructionsPage } from './components/InstructionsPage';
import { LoginPage } from './components/LoginPage';
import { OpeningPage } from './components/OpeningPage';
import { ResultsPage } from './components/ResultsPage';
import { TeacherModePage } from './components/TeacherModePage';
import { AppScreen, ExamProgressState, StudentAnswer, StudentProfile } from './types/exam';
import { mrJoNarrator } from './utils/narrator';
import {
  clearProgressState,
  createInitialProgressState,
  loadProgressState,
  saveProgressState,
  TOTAL_EXAM_SECONDS,
} from './utils/storage';
import { isTeacherUnlockedInSession } from './utils/teacherAuth';

function getInitialAppState(): ExamProgressState {
  const loaded = loadProgressState();
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && loaded.screen === 'opening') {
      return {
        ...loaded,
        student: loaded.student ?? { fullName: 'Peserta Latihan', className: 'XI IPA 1' },
        screen: loaded.isSubmitted ? 'results' : 'exam',
        startedAt: loaded.startedAt ?? Date.now(),
        lastTickTimestamp: Date.now(),
      };
    }
  }
  return loaded;
}

export default function App() {
  const [state, setState] = useState<ExamProgressState>(getInitialAppState);
  const [teacherUnlocked, setTeacherUnlocked] = useState<boolean>(isTeacherUnlockedInSession);
  const returnScreenRef = useRef<AppScreen>('opening');

  // Persist every progress change automatically
  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  const handleSubmitExam = useCallback(() => {
    mrJoNarrator.stop();
    setState((prev) => {
      if (prev.isSubmitted) return prev;
      const used = Math.max(0, TOTAL_EXAM_SECONDS - prev.remainingSeconds);
      return {
        ...prev,
        isSubmitted: true,
        submittedAt: Date.now(),
        timeUsedSeconds: used,
        screen: 'results',
      };
    });
  }, []);

  // Active 90-minute countdown timer during exam
  useEffect(() => {
    if (state.screen !== 'exam' || state.isSubmitted) return;

    if (state.remainingSeconds <= 0) {
      handleSubmitExam();
      return;
    }

    const timer = window.setInterval(() => {
      setState((prev) => {
        if (prev.screen !== 'exam' || prev.isSubmitted) return prev;
        const nextRemaining = Math.max(0, prev.remainingSeconds - 1);
        if (nextRemaining <= 0) {
          return {
            ...prev,
            remainingSeconds: 0,
            lastTickTimestamp: Date.now(),
            isSubmitted: true,
            submittedAt: Date.now(),
            timeUsedSeconds: TOTAL_EXAM_SECONDS,
            screen: 'results',
          };
        }
        return {
          ...prev,
          remainingSeconds: nextRemaining,
          lastTickTimestamp: Date.now(),
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [state.screen, state.isSubmitted, state.remainingSeconds, handleSubmitExam]);

  const handleStartNew = () => {
    mrJoNarrator.stop();
    setState((prev) => ({
      ...prev,
      screen: 'login',
    }));
  };

  const handleResumeSession = () => {
    mrJoNarrator.stop();
    setState((prev) => ({
      ...prev,
      screen: prev.isSubmitted ? 'results' : prev.student ? 'exam' : 'login',
      lastTickTimestamp: Date.now(),
    }));
  };

  const handleLoginSubmit = (profile: StudentProfile) => {
    mrJoNarrator.stop();
    setState((prev) => {
      // If a different student logs in after a previous submitted session, reset cleanly
      const isNewStudent =
        prev.student &&
        (prev.student.fullName !== profile.fullName ||
          prev.student.className !== profile.className);
      if (isNewStudent || prev.isSubmitted) {
        return {
          ...createInitialProgressState(),
          student: profile,
          screen: 'instructions',
        };
      }
      return {
        ...prev,
        student: profile,
        screen: 'instructions',
      };
    });
  };

  const handleBeginExamFromInstructions = () => {
    mrJoNarrator.stop();
    setState((prev) => ({
      ...prev,
      screen: 'exam',
      startedAt: prev.startedAt ?? Date.now(),
      lastTickTimestamp: Date.now(),
    }));
  };

  const handleSelectQuestionIndex = (index: number) => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: Math.max(0, Math.min(34, index)),
    }));
  };

  const handleUpdateAnswer = (questionId: number, answer: StudentAnswer) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answer,
      },
    }));
  };

  const handleResetProgress = () => {
    mrJoNarrator.stop();
    clearProgressState();
    setState(createInitialProgressState());
  };

  const handleOpenTeacherMode = (fromScreen: AppScreen) => {
    mrJoNarrator.stop();
    returnScreenRef.current = fromScreen;
    setState((prev) => ({
      ...prev,
      screen: 'teacher',
    }));
  };

  const handleBackFromTeacher = () => {
    mrJoNarrator.stop();
    const fallback: AppScreen = state.isSubmitted
      ? 'results'
      : state.student
        ? 'exam'
        : 'opening';
    const target =
      returnScreenRef.current === 'teacher' ? fallback : returnScreenRef.current;
    setState((prev) => ({
      ...prev,
      screen: target,
      lastTickTimestamp: target === 'exam' ? Date.now() : prev.lastTickTimestamp,
    }));
  };

  const hasSavedSession = Boolean(
    state.student && (Object.keys(state.answers).length > 0 || state.startedAt || state.isSubmitted)
  );

  if (state.screen === 'teacher') {
    return (
      <TeacherModePage
        isUnlocked={teacherUnlocked}
        onUnlockChange={setTeacherUnlocked}
        answers={state.answers}
        hasStudentSession={Boolean(state.student)}
        onBack={handleBackFromTeacher}
      />
    );
  }

  if (state.screen === 'login') {
    return (
      <LoginPage
        initialProfile={state.student}
        onSubmit={handleLoginSubmit}
        onBack={() => setState((prev) => ({ ...prev, screen: 'opening' }))}
      />
    );
  }

  if (state.screen === 'instructions' && state.student) {
    return (
      <InstructionsPage
        student={state.student}
        onStartExam={handleBeginExamFromInstructions}
        onBackToLogin={() => setState((prev) => ({ ...prev, screen: 'login' }))}
      />
    );
  }

  if (state.screen === 'exam' && state.student && !state.isSubmitted) {
    return (
      <ExamWorkspace
        student={state.student}
        answers={state.answers}
        currentQuestionIndex={state.currentQuestionIndex}
        remainingSeconds={state.remainingSeconds}
        onSelectQuestionIndex={handleSelectQuestionIndex}
        onUpdateAnswer={handleUpdateAnswer}
        onSubmitExam={handleSubmitExam}
        onResetExam={handleResetProgress}
        onOpenTeacherMode={() => handleOpenTeacherMode('exam')}
      />
    );
  }

  if (state.screen === 'results' && state.student) {
    return (
      <ResultsPage
        student={state.student}
        answers={state.answers}
        timeUsedSeconds={state.timeUsedSeconds}
        onOpenTeacherMode={() => handleOpenTeacherMode('results')}
        onResetExam={handleResetProgress}
      />
    );
  }

  return (
    <OpeningPage
      hasSavedSession={hasSavedSession}
      savedStudentName={state.student?.fullName}
      onStart={handleStartNew}
      onResume={handleResumeSession}
      onOpenTeacherMode={() => handleOpenTeacherMode('opening')}
    />
  );
}
