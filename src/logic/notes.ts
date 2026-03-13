import type { NoteDefinition, NoteName, Clef } from '../types';

const NOTE_NAMES: NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

/**
 * Staff position mapping:
 * - Position 0 = first ledger line below staff
 * - Position 1 = space below first line
 * - Position 2 = first (bottom) line of staff
 * - Position 3 = first space
 * - Position 4 = second line
 * - ...
 * - Position 10 = fifth (top) line
 * - Position 11+ = above staff
 *
 * Treble clef: bottom line (pos 2) = E4
 * Bass clef: bottom line (pos 2) = G2
 */

function buildTrebleNotes(): NoteDefinition[] {
  // Treble clef: C4 to C6
  // E4 is on the bottom line (position 2)
  // So C4 is 2 steps below E4 → position 0 (first ledger line below)
  // D4 → position 1
  // E4 → position 2 (bottom line)
  // F4 → position 3
  // G4 → position 4 (second line)
  // A4 → position 5
  // B4 → position 6 (third line)
  // C5 → position 7
  // D5 → position 8 (fourth line)
  // E5 → position 9
  // F5 → position 10 (top line)
  // G5 → position 11
  // A5 → position 12 (first ledger line above)
  // B5 → position 13
  // C6 → position 14 (second ledger line above)

  const mapping: [NoteName, number, number][] = [
    ['C', 4, 0],
    ['D', 4, 1],
    ['E', 4, 2],
    ['F', 4, 3],
    ['G', 4, 4],
    ['A', 4, 5],
    ['B', 4, 6],
    ['C', 5, 7],
    ['D', 5, 8],
    ['E', 5, 9],
    ['F', 5, 10],
    ['G', 5, 11],
    ['A', 5, 12],
    ['B', 5, 13],
    ['C', 6, 14],
  ];

  return mapping.map(([name, octave, staffPosition]) => ({
    name,
    octave,
    clef: 'treble' as Clef,
    staffPosition,
    id: `treble-${name}${octave}`,
  }));
}

function buildBassNotes(): NoteDefinition[] {
  // Bass clef: C2 to C4
  // G2 is on the bottom line (position 2)
  // So working backwards/forwards:
  // C2 → 5 steps below G2 → position -3
  // D2 → position -2
  // E2 → position -1
  // F2 → position 0
  // G2 → position 1
  // A2 → position 2 (bottom line)
  // B2 → position 3
  // Wait, let me reconsider. Bass clef bottom line = G2.

  // Actually: Bass clef lines from bottom to top: G2, B2, D3, F3, A3
  // So G2 = position 2 (bottom line)
  // Position 0 would be... let me think step by step
  // Each position is a half-step on the staff (line or space)
  // pos 2 = G2 (bottom line)
  // pos 3 = A2 (first space)
  // pos 4 = B2 (second line)
  // pos 5 = C3 (second space)
  // pos 6 = D3 (third line / middle)
  // pos 7 = E3
  // pos 8 = F3 (fourth line)
  // pos 9 = G3
  // pos 10 = A3 (top line)
  // Going below: pos 1 = F2, pos 0 = E2, pos -1 = D2, pos -2 = C2

  const mapping: [NoteName, number, number][] = [
    ['C', 2, -2],
    ['D', 2, -1],
    ['E', 2, 0],
    ['F', 2, 1],
    ['G', 2, 2],
    ['A', 2, 3],
    ['B', 2, 4],
    ['C', 3, 5],
    ['D', 3, 6],
    ['E', 3, 7],
    ['F', 3, 8],
    ['G', 3, 9],
    ['A', 3, 10],
    ['B', 3, 11],
    ['C', 4, 12],
  ];

  return mapping.map(([name, octave, staffPosition]) => ({
    name,
    octave,
    clef: 'bass' as Clef,
    staffPosition,
    id: `bass-${name}${octave}`,
  }));
}

export const TREBLE_NOTES = buildTrebleNotes();
export const BASS_NOTES = buildBassNotes();
export const ALL_NOTES = [...TREBLE_NOTES, ...BASS_NOTES];

export function getNotes(clef: Clef | 'both'): NoteDefinition[] {
  if (clef === 'treble') return TREBLE_NOTES;
  if (clef === 'bass') return BASS_NOTES;
  return ALL_NOTES;
}

export { NOTE_NAMES };
