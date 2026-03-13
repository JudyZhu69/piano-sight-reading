import type { NoteDefinition, NoteName, Question, ClefSetting } from '../types';
import { getNotes, NOTE_NAMES } from './notes';
import { pickWeightedNote } from './noteTracker';

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getNeighborNotes(name: NoteName): NoteName[] {
  const idx = NOTE_NAMES.indexOf(name);
  const neighbors: NoteName[] = [];
  if (idx > 0) neighbors.push(NOTE_NAMES[idx - 1]);
  if (idx < NOTE_NAMES.length - 1) neighbors.push(NOTE_NAMES[idx + 1]);
  // Wrap around
  if (idx === 0) neighbors.push(NOTE_NAMES[NOTE_NAMES.length - 1]);
  if (idx === NOTE_NAMES.length - 1) neighbors.push(NOTE_NAMES[0]);
  return neighbors;
}

export function generateQuestion(clefSetting: ClefSetting, lastNote?: NoteDefinition): Question {
  const availableNotes = getNotes(clefSetting);

  // Pick a note (weighted by error rate), avoid repeating the same note
  let note: NoteDefinition;
  let attempts = 0;
  do {
    note = pickWeightedNote(availableNotes);
    attempts++;
  } while (lastNote && note.id === lastNote.id && attempts < 10);

  // Generate wrong answers
  const correctAnswer = note.name;
  const neighbors = getNeighborNotes(correctAnswer);

  // Always include at least one neighbor
  const wrongAnswers: NoteName[] = [];
  const neighborPick = neighbors[Math.floor(Math.random() * neighbors.length)];
  wrongAnswers.push(neighborPick);

  // Fill remaining 2 wrong answers from other note names
  const remaining = NOTE_NAMES.filter(
    (n) => n !== correctAnswer && !wrongAnswers.includes(n)
  );
  const shuffledRemaining = shuffle(remaining);
  wrongAnswers.push(shuffledRemaining[0], shuffledRemaining[1]);

  const options = shuffle([correctAnswer, ...wrongAnswers]);

  return { note, options, correctAnswer };
}
