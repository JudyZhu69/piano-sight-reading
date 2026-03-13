export type NoteName = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
export type Clef = 'treble' | 'bass';

export interface NoteDefinition {
  name: NoteName;
  octave: number;
  clef: Clef;
  /** Position on staff: 0 = bottom line, each +1 = next space or line */
  staffPosition: number;
  /** Unique id like "treble-C4" */
  id: string;
}

export interface Question {
  note: NoteDefinition;
  options: NoteName[];
  correctAnswer: NoteName;
}

export interface QuizState {
  currentQuestion: Question | null;
  score: number;
  streak: number;
  totalCorrect: number;
  totalAttempted: number;
  answered: boolean;
  selectedAnswer: NoteName | null;
  isCorrect: boolean | null;
}

export type Screen = 'home' | 'practice' | 'challenge';
export type ClefSetting = 'treble' | 'bass' | 'both';

export interface SessionStats {
  correct: number;
  attempted: number;
  bestStreak: number;
  score: number;
}
