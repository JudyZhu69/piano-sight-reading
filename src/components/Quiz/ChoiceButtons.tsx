import type { NoteName } from '../../types';
import './quiz.css';

const BUTTON_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'];

interface ChoiceButtonsProps {
  options: NoteName[];
  onSelect: (note: NoteName) => void;
  disabled: boolean;
  selectedAnswer: NoteName | null;
  correctAnswer: NoteName;
  answered: boolean;
}

export default function ChoiceButtons({
  options,
  onSelect,
  disabled,
  selectedAnswer,
  correctAnswer,
  answered,
}: ChoiceButtonsProps) {
  return (
    <div className="choices-grid">
      {options.map((note, i) => {
        let className = 'choice-btn';
        if (answered) {
          if (note === correctAnswer) {
            className += ' correct';
          } else if (note === selectedAnswer) {
            className += ' wrong';
          }
        }

        return (
          <button
            key={`${note}-${i}`}
            className={className}
            style={{ '--btn-color': BUTTON_COLORS[i] } as React.CSSProperties}
            onClick={() => onSelect(note)}
            disabled={disabled}
          >
            {note}
          </button>
        );
      })}
    </div>
  );
}
