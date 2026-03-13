import { useEffect, useState } from 'react';
import './rewards.css';

export default function StarBurst() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 600);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="star-burst">
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="star-particle"
          style={{
            '--angle': `${i * 60}deg`,
            '--delay': `${i * 0.05}s`,
          } as React.CSSProperties}
        >
          &#x2B50;
        </span>
      ))}
    </div>
  );
}
