const BEST_SCORE_KEY = 'piano-best-scores';

interface BestScores {
  treble: number;
  bass: number;
  both: number;
}

export function calcPoints(streak: number): number {
  const base = 10;
  const streakBonus = streak >= 3 ? 5 : 0;
  return base + streakBonus;
}

export function getStars(correct: number): number {
  if (correct >= 15) return 3;
  if (correct >= 10) return 2;
  if (correct >= 5) return 1;
  return 0;
}

export function loadBestScores(): BestScores {
  try {
    const data = localStorage.getItem(BEST_SCORE_KEY);
    return data ? JSON.parse(data) : { treble: 0, bass: 0, both: 0 };
  } catch {
    return { treble: 0, bass: 0, both: 0 };
  }
}

export function saveBestScore(clef: 'treble' | 'bass' | 'both', score: number): boolean {
  const best = loadBestScores();
  if (score > best[clef]) {
    best[clef] = score;
    localStorage.setItem(BEST_SCORE_KEY, JSON.stringify(best));
    return true; // new record
  }
  return false;
}

export function getTotalStars(): number {
  try {
    const data = localStorage.getItem('piano-total-stars');
    return data ? parseInt(data, 10) : 0;
  } catch {
    return 0;
  }
}

export function addStars(count: number) {
  const current = getTotalStars();
  localStorage.setItem('piano-total-stars', String(current + count));
}
