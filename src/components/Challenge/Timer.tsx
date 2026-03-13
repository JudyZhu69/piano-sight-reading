import './challenge.css';

interface TimerProps {
  remaining: number;
  progress: number;
}

export default function Timer({ remaining, progress }: TimerProps) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);
  const isLow = remaining <= 10;

  return (
    <div className={`timer-ring ${isLow ? 'timer-low' : ''}`}>
      <svg width="70" height="70" viewBox="0 0 70 70">
        <circle cx="35" cy="35" r={radius} fill="none" stroke="#eee" strokeWidth="5" />
        <circle
          cx="35"
          cy="35"
          r={radius}
          fill="none"
          stroke={isLow ? '#E74C3C' : '#4ECDC4'}
          strokeWidth="5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 35 35)"
          style={{ transition: 'stroke-dashoffset 1s linear' }}
        />
      </svg>
      <span className="timer-text">{remaining}</span>
    </div>
  );
}
