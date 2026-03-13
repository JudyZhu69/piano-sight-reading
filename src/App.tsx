import { useState } from 'react';
import type { Screen, ClefSetting } from './types';
import { useSessionTimer } from './hooks/useSessionTimer';
import HomeScreen from './components/Home/HomeScreen';
import QuizScreen from './components/Quiz/QuizScreen';
import ChallengeScreen from './components/Challenge/ChallengeScreen';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [clefSetting, setClefSetting] = useState<ClefSetting>('both');
  const session = useSessionTimer();

  const goHome = () => setScreen('home');

  return (
    <div className="app-container">
      {screen === 'home' && (
        <HomeScreen
          onNavigate={setScreen}
          clefSetting={clefSetting}
          onClefChange={setClefSetting}
          elapsedMinutes={session.elapsedMinutes}
          elapsedSeconds={session.elapsedSeconds}
        />
      )}
      {screen === 'practice' && (
        <QuizScreen
          clefSetting={clefSetting}
          onBack={goHome}
          disabled={session.expired}
        />
      )}
      {screen === 'challenge' && (
        <ChallengeScreen
          clefSetting={clefSetting}
          onBack={goHome}
          disabled={session.expired}
        />
      )}

      {session.expired && (
        <div className="expired-overlay">
          <div className="expired-modal">
            <div className="expired-emoji">&#x1F3B5;</div>
            <h2>Great Practice!</h2>
            <p>Time for a break. Rest your eyes!</p>
            <button className="expired-ok-btn" onClick={goHome}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}
