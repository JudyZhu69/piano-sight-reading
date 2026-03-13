import { useState, useEffect, useCallback } from 'react';
import type { ClefSetting } from '../../types';
import { useQuiz } from '../../hooks/useQuiz';
import { useTimer } from '../../hooks/useTimer';
import { getStars, saveBestScore, addStars } from '../../logic/scoring';
import Staff from '../Staff/Staff';
import ChoiceButtons from '../Quiz/ChoiceButtons';
import Timer from './Timer';
import StreakBanner from '../Rewards/StreakBanner';
import StarBurst from '../Rewards/StarBurst';
import confetti from 'canvas-confetti';
import './challenge.css';
import '../Quiz/quiz.css';

interface ChallengeScreenProps {
  clefSetting: ClefSetting;
  onBack: () => void;
  disabled?: boolean;
}

type Phase = 'pick-duration' | 'playing' | 'results';

export default function ChallengeScreen({ clefSetting, onBack, disabled = false }: ChallengeScreenProps) {
  const [phase, setPhase] = useState<Phase>('pick-duration');
  const [duration, setDuration] = useState(60);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const { state, startQuiz, answer, getSessionStats, cleanup } = useQuiz(clefSetting);

  const onTimerExpire = useCallback(() => {
    setPhase('results');
    const stats = getSessionStats();
    const stars = getStars(stats.correct);
    if (stars > 0) addStars(stars);
    const newRecord = saveBestScore(clefSetting, stats.score);
    setIsNewRecord(newRecord);
    if (stars >= 2) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }
  }, [getSessionStats, clefSetting]);

  const timer = useTimer(duration, onTimerExpire);

  useEffect(() => cleanup, [cleanup]);

  const startChallenge = (seconds: number) => {
    setDuration(seconds);
    setPhase('playing');
    startQuiz();
    // Timer will start on next render when duration is set
  };

  useEffect(() => {
    if (phase === 'playing' && !timer.running) {
      timer.start();
    }
  }, [phase]);

  if (phase === 'pick-duration') {
    return (
      <div className="challenge-screen">
        <button className="back-btn" onClick={onBack}>&larr;</button>
        <div className="duration-picker">
          <h2>Choose Time</h2>
          <div className="duration-options">
            <button className="duration-btn" onClick={() => startChallenge(30)}>30s</button>
            <button className="duration-btn" onClick={() => startChallenge(60)}>60s</button>
            <button className="duration-btn" onClick={() => startChallenge(90)}>90s</button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const stats = getSessionStats();
    const stars = getStars(stats.correct);
    const accuracy = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;

    return (
      <div className="challenge-screen">
        <div className="results-screen">
          <h2>Time's Up!</h2>
          <div className="results-stars">
            {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </div>
          {isNewRecord && <div className="new-record">New Record!</div>}
          <div className="results-stats">
            <div className="results-stat">
              <span>Score</span>
              <span className="results-stat-value">{stats.score}</span>
            </div>
            <div className="results-stat">
              <span>Correct</span>
              <span className="results-stat-value">{stats.correct} / {stats.attempted}</span>
            </div>
            <div className="results-stat">
              <span>Accuracy</span>
              <span className="results-stat-value">{accuracy}%</span>
            </div>
            <div className="results-stat">
              <span>Best Streak</span>
              <span className="results-stat-value">{stats.bestStreak}</span>
            </div>
          </div>
          <button className="play-again-btn" onClick={() => { setPhase('pick-duration'); setIsNewRecord(false); }}>
            Play Again
          </button>
          <button className="home-btn" onClick={onBack}>Back Home</button>
        </div>
      </div>
    );
  }

  if (!state.currentQuestion) return null;

  return (
    <div className="challenge-screen">
      <button className="back-btn" onClick={onBack}>&larr;</button>

      <div className="challenge-header">
        <span className="score-item">
          <span role="img" aria-label="score">&#x1F3AF;</span> {state.score}
        </span>
        <Timer remaining={timer.remaining} progress={timer.progress} />
        <span className="score-item">
          <span role="img" aria-label="streak">&#x1F525;</span> {state.streak}
        </span>
      </div>

      <div className="staff-container">
        <Staff
          clef={state.currentQuestion.note.clef}
          note={state.currentQuestion.note}
          key={state.currentQuestion.note.id + '-' + state.totalAttempted}
        />
      </div>

      <div className={`feedback-text ${state.isCorrect === true ? 'correct-text' : state.isCorrect === false ? 'wrong-text' : ''}`}>
        {state.isCorrect === true && <span>&#x2B50; Correct!</span>}
        {state.isCorrect === false && (
          <span>The answer is {state.currentQuestion.correctAnswer}</span>
        )}
      </div>

      <ChoiceButtons
        options={state.currentQuestion.options}
        onSelect={answer}
        disabled={state.answered || disabled}
        selectedAnswer={state.selectedAnswer}
        correctAnswer={state.currentQuestion.correctAnswer}
        answered={state.answered}
      />

      {state.isCorrect && <StarBurst />}
      <StreakBanner streak={state.streak} />
    </div>
  );
}
