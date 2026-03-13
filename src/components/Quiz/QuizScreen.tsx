import { useEffect } from 'react';
import type { ClefSetting } from '../../types';
import { useQuiz } from '../../hooks/useQuiz';
import Staff from '../Staff/Staff';
import ChoiceButtons from './ChoiceButtons';
import StarBurst from '../Rewards/StarBurst';
import StreakBanner from '../Rewards/StreakBanner';
import './quiz.css';

interface QuizScreenProps {
  clefSetting: ClefSetting;
  onBack: () => void;
  disabled?: boolean;
}

export default function QuizScreen({ clefSetting, onBack, disabled = false }: QuizScreenProps) {
  const { state, startQuiz, answer, cleanup } = useQuiz(clefSetting);

  useEffect(() => {
    startQuiz();
    return cleanup;
  }, []);

  if (!state.currentQuestion) return null;

  return (
    <div className="quiz-screen">
      <button className="back-btn" onClick={onBack}>
        &larr;
      </button>

      {/* Score bar */}
      <div className="score-bar">
        <span className="score-item">
          <span role="img" aria-label="score">&#x1F3AF;</span> {state.score}
        </span>
        <span className="score-item">
          <span role="img" aria-label="streak">&#x1F525;</span> {state.streak}
        </span>
        <span className="score-item">
          <span role="img" aria-label="correct">&#x2705;</span> {state.totalCorrect}/{state.totalAttempted}
        </span>
      </div>

      {/* Staff */}
      <div className="staff-container">
        <Staff
          clef={state.currentQuestion.note.clef}
          note={state.currentQuestion.note}
          key={state.currentQuestion.note.id + '-' + state.totalAttempted}
        />
      </div>

      {/* Feedback */}
      <div className={`feedback-text ${state.isCorrect === true ? 'correct-text' : state.isCorrect === false ? 'wrong-text' : ''}`}>
        {state.isCorrect === true && <span>&#x2B50; Correct!</span>}
        {state.isCorrect === false && (
          <span>The answer is {state.currentQuestion.correctAnswer}</span>
        )}
      </div>

      {/* Answer buttons */}
      <ChoiceButtons
        options={state.currentQuestion.options}
        onSelect={answer}
        disabled={state.answered || disabled}
        selectedAnswer={state.selectedAnswer}
        correctAnswer={state.currentQuestion.correctAnswer}
        answered={state.answered}
      />

      {/* Reward animations */}
      {state.isCorrect && <StarBurst />}
      <StreakBanner streak={state.streak} />
    </div>
  );
}
