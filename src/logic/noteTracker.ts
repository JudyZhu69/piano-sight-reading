import type { NoteDefinition } from '../types';

const STORAGE_KEY = 'piano-note-tracker';

interface NoteStats {
  correct: number;
  wrong: number;
}

type TrackerData = Record<string, NoteStats>;

function load(): TrackerData {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function save(data: TrackerData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function recordAnswer(noteId: string, correct: boolean) {
  const data = load();
  if (!data[noteId]) {
    data[noteId] = { correct: 0, wrong: 0 };
  }
  if (correct) {
    data[noteId].correct++;
  } else {
    data[noteId].wrong++;
  }
  save(data);
}

/**
 * Pick a note with bias toward notes the player gets wrong more often.
 * Notes with higher error rates have higher weight.
 */
export function pickWeightedNote(notes: NoteDefinition[]): NoteDefinition {
  const data = load();

  const weights = notes.map((note) => {
    const stats = data[note.id];
    if (!stats || stats.correct + stats.wrong === 0) {
      // Never seen → medium-high weight (encourage exploring new notes)
      return 3;
    }
    const total = stats.correct + stats.wrong;
    const errorRate = stats.wrong / total;
    // Weight: 1 (mastered) to 5 (frequently wrong)
    return 1 + errorRate * 4;
  });

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;

  for (let i = 0; i < notes.length; i++) {
    random -= weights[i];
    if (random <= 0) return notes[i];
  }

  return notes[notes.length - 1];
}
