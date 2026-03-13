import { useState, useCallback, useRef } from 'react';
import type { QuizState, NoteName, ClefSetting, SessionStats } from '../types';
import { generateQuestion } from '../logic/quizEngine';
import { recordAnswer } from '../logic/noteTracker';
import { calcPoints } from '../logic/scoring';

const FEEDBACK_DELAY = 1500; // ms to show correct answer after wrong

export function useQuiz(clefSetting: ClefSetting) {
  const [state, setState] = useState<QuizState>({
    currentQuestion: null,
    score: 0,
    streak: 0,
    totalCorrect: 0,
    totalAttempted: 0,
    answered: false,
    selectedAnswer: null,
    isCorrect: null,
  });

  const bestStreakRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const nextQuestion = useCallback(() => {
    const lastNote = state.currentQuestion?.note;
    const question = generateQuestion(clefSetting, lastNote);
    setState((prev) => ({
      ...prev,
      currentQuestion: question,
      answered: false,
      selectedAnswer: null,
      isCorrect: null,
    }));
  }, [clefSetting, state.currentQuestion?.note]);

  const startQuiz = useCallback(() => {
    bestStreakRef.current = 0;
    const question = generateQuestion(clefSetting);
    setState({
      currentQuestion: question,
      score: 0,
      streak: 0,
      totalCorrect: 0,
      totalAttempted: 0,
      answered: false,
      selectedAnswer: null,
      isCorrect: null,
    });
  }, [clefSetting]);

  const answer = useCallback(
    (selected: NoteName) => {
      if (state.answered || !state.currentQuestion) return;

      const correct = selected === state.currentQuestion.correctAnswer;
      recordAnswer(state.currentQuestion.note.id, correct);

      const newStreak = correct ? state.streak + 1 : 0;
      if (newStreak > bestStreakRef.current) {
        bestStreakRef.current = newStreak;
      }

      setState((prev) => ({
        ...prev,
        answered: true,
        selectedAnswer: selected,
        isCorrect: correct,
        totalAttempted: prev.totalAttempted + 1,
        totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
        score: prev.score + (correct ? calcPoints(prev.streak) : 0),
        streak: newStreak,
      }));

      // Auto-advance after delay
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        const question = generateQuestion(clefSetting, state.currentQuestion?.note);
        setState((prev) => ({
          ...prev,
          currentQuestion: question,
          answered: false,
          selectedAnswer: null,
          isCorrect: null,
        }));
      }, correct ? 800 : FEEDBACK_DELAY);
    },
    [state.answered, state.currentQuestion, state.streak, clefSetting]
  );

  const getSessionStats = useCallback((): SessionStats => {
    return {
      correct: state.totalCorrect,
      attempted: state.totalAttempted,
      bestStreak: bestStreakRef.current,
      score: state.score,
    };
  }, [state.totalCorrect, state.totalAttempted, state.score]);

  const cleanup = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  return { state, startQuiz, answer, nextQuestion, getSessionStats, cleanup };
}
