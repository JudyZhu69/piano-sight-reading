import type { NoteDefinition, Clef } from '../../types';
import './staff.css';

interface StaffProps {
  clef: Clef;
  note?: NoteDefinition;
  showNote?: boolean;
}

const STAFF_TOP = 30;
const LINE_SPACING = 12;
const NOTE_X = 130;

/** Convert staff position to Y coordinate */
function positionToY(staffPosition: number): number {
  // Position 2 = bottom line (index 0 from bottom = line at STAFF_TOP + 4*LINE_SPACING)
  // Position 10 = top line (index 4 from bottom = line at STAFF_TOP)
  // Each position step = LINE_SPACING / 2
  const bottomLineY = STAFF_TOP + 4 * LINE_SPACING;
  return bottomLineY - (staffPosition - 2) * (LINE_SPACING / 2);
}

/** Get ledger lines needed for a note */
function getLedgerLines(staffPosition: number): number[] {
  const lines: number[] = [];
  // Below staff: positions 0, -2, -4, ... need ledger lines
  if (staffPosition <= 0) {
    for (let pos = 0; pos >= staffPosition; pos -= 2) {
      lines.push(positionToY(pos));
    }
  }
  // Above staff: positions 12, 14, ... need ledger lines
  if (staffPosition >= 12) {
    for (let pos = 12; pos <= staffPosition; pos += 2) {
      lines.push(positionToY(pos));
    }
  }
  return lines;
}

export default function Staff({ clef, note, showNote = true }: StaffProps) {
  const staffLines = Array.from({ length: 5 }, (_, i) => STAFF_TOP + i * LINE_SPACING);
  const noteY = note ? positionToY(note.staffPosition) : 0;
  const ledgerLines = note ? getLedgerLines(note.staffPosition) : [];

  // Stem goes up if note is below middle line (position 6), down if above
  const stemUp = note ? note.staffPosition < 6 : true;
  const stemLength = 36;

  return (
    <svg viewBox="0 0 200 110" className="staff-svg" role="img" aria-label={note ? `Note ${note.name}${note.octave} on ${clef} clef` : `${clef} clef staff`}>
      {/* Staff lines */}
      {staffLines.map((y, i) => (
        <line key={i} x1="25" y1={y} x2="185" y2={y} stroke="#333" strokeWidth="1" />
      ))}

      {/* Clef symbol */}
      {clef === 'treble' ? (
        <text
          x={32}
          y={STAFF_TOP + 3 * LINE_SPACING}
          className="clef-symbol"
          fontSize={48}
          textAnchor="middle"
          dominantBaseline="central"
        >
          𝄞
        </text>
      ) : (
        <text
          x={34}
          y={STAFF_TOP + 1 * LINE_SPACING}
          className="clef-symbol"
          fontSize={32}
          textAnchor="middle"
          dominantBaseline="central"
        >
          𝄢
        </text>
      )}

      {/* Note */}
      {note && showNote && (
        <g className="note-group note-appear">
          {/* Ledger lines */}
          {ledgerLines.map((ly, i) => (
            <line
              key={`ledger-${i}`}
              x1={NOTE_X - 14}
              y1={ly}
              x2={NOTE_X + 14}
              y2={ly}
              stroke="#333"
              strokeWidth="1"
            />
          ))}

          {/* Note head (filled ellipse) */}
          <ellipse
            cx={NOTE_X}
            cy={noteY}
            rx={6.5}
            ry={4.8}
            fill="#222"
            transform={`rotate(-15, ${NOTE_X}, ${noteY})`}
          />

          {/* Stem */}
          <line
            x1={stemUp ? NOTE_X + 6 : NOTE_X - 6}
            y1={noteY}
            x2={stemUp ? NOTE_X + 6 : NOTE_X - 6}
            y2={stemUp ? noteY - stemLength : noteY + stemLength}
            stroke="#222"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
}
