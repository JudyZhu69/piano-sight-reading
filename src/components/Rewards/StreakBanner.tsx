import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import './rewards.css';

interface StreakBannerProps {
  streak: number;
}

const MESSAGES: Record<number, string> = {
  3: 'Amazing! &#x1F389;',
  5: 'SUPER! &#x1F31F;',
  10: 'SUPERSTAR! &#x1F31F;&#x1F31F;&#x1F31F;',
};

export default function StreakBanner({ streak }: StreakBannerProps) {
  const [message, setMessage] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (streak === 3 || streak === 5 || streak === 10) {
      setMessage(MESSAGES[streak]);
      setShow(true);

      if (streak >= 5) {
        confetti({
          particleCount: streak >= 10 ? 150 : 60,
          spread: streak >= 10 ? 100 : 60,
          origin: { y: 0.6 },
          colors: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1'],
        });
      }

      const t = setTimeout(() => setShow(false), 1500);
      return () => clearTimeout(t);
    }
  }, [streak]);

  if (!show) return null;

  return (
    <div
      className="streak-banner"
      dangerouslySetInnerHTML={{ __html: message }}
    />
  );
}
