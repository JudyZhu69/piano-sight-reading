import { useState, useCallback } from 'react';
import type { ClefSetting, Screen } from '../../types';
import { getTotalStars, loadBestScores } from '../../logic/scoring';
import { saveSettings, loadSettings } from '../../hooks/useSessionTimer';
import type { ParentSettings } from '../../hooks/useSessionTimer';
import './home.css';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  clefSetting: ClefSetting;
  onClefChange: (clef: ClefSetting) => void;
  elapsedMinutes: number;
  elapsedSeconds: number;
}

export default function HomeScreen({
  onNavigate,
  clefSetting,
  onClefChange,
  elapsedMinutes,
  elapsedSeconds,
}: HomeScreenProps) {
  const totalStars = getTotalStars();
  const bestScores = loadBestScores();
  const [showParentSettings, setShowParentSettings] = useState(false);
  const [parentSettings, setParentSettings] = useState<ParentSettings>(loadSettings());
  const tapCountRef = { current: 0 };

  const handleTitleTap = useCallback(() => {
    tapCountRef.current += 1;
    if (tapCountRef.current >= 5) {
      setShowParentSettings(true);
      tapCountRef.current = 0;
    }
    setTimeout(() => { tapCountRef.current = 0; }, 2000);
  }, []);

  const handleLimitChange = (minutes: number) => {
    const newSettings = { ...parentSettings, sessionLimitMinutes: minutes };
    setParentSettings(newSettings);
    saveSettings(newSettings);
  };

  return (
    <div className="home-screen">
      <div className="home-header">
        <h1 className="home-title" onClick={handleTitleTap}>
          &#x1F3B9; Piano Notes
        </h1>
        <div className="home-stars">
          &#x2B50; {totalStars}
        </div>
      </div>

      <div className="session-time">
        {elapsedMinutes}:{elapsedSeconds.toString().padStart(2, '0')} played
      </div>

      {/* Clef selector */}
      <div className="clef-selector">
        <button
          className={`clef-btn ${clefSetting === 'treble' ? 'active' : ''}`}
          onClick={() => onClefChange('treble')}
        >
          &#x1D11E; Right Hand
        </button>
        <button
          className={`clef-btn ${clefSetting === 'bass' ? 'active' : ''}`}
          onClick={() => onClefChange('bass')}
        >
          &#x1D122; Left Hand
        </button>
        <button
          className={`clef-btn ${clefSetting === 'both' ? 'active' : ''}`}
          onClick={() => onClefChange('both')}
        >
          &#x1F3B5; Both
        </button>
      </div>

      {/* Mode buttons */}
      <div className="mode-buttons">
        <button className="mode-btn practice-btn" onClick={() => onNavigate('practice')}>
          <span className="mode-icon">&#x1F4DA;</span>
          <span className="mode-label">Practice</span>
          <span className="mode-desc">Learn at your own pace</span>
        </button>
        <button className="mode-btn challenge-btn" onClick={() => onNavigate('challenge')}>
          <span className="mode-icon">&#x23F1;</span>
          <span className="mode-label">Challenge</span>
          <span className="mode-desc">Race against the clock!</span>
        </button>
      </div>

      {/* Best scores */}
      <div className="best-scores">
        <h3>Best Scores</h3>
        <div className="score-row">
          <span>Right Hand</span>
          <span className="score-value">{bestScores.treble}</span>
        </div>
        <div className="score-row">
          <span>Left Hand</span>
          <span className="score-value">{bestScores.bass}</span>
        </div>
        <div className="score-row">
          <span>Both Hands</span>
          <span className="score-value">{bestScores.both}</span>
        </div>
      </div>

      {/* Hidden parent settings */}
      {showParentSettings && (
        <div className="parent-overlay" onClick={() => setShowParentSettings(false)}>
          <div className="parent-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Parent Settings</h3>
            <p>Session time limit:</p>
            <div className="limit-options">
              {[0, 5, 10, 15, 20].map((min) => (
                <button
                  key={min}
                  className={`limit-btn ${parentSettings.sessionLimitMinutes === min ? 'active' : ''}`}
                  onClick={() => handleLimitChange(min)}
                >
                  {min === 0 ? 'No limit' : `${min} min`}
                </button>
              ))}
            </div>
            <button className="close-settings-btn" onClick={() => setShowParentSettings(false)}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
