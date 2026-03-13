// SVG path data for treble and bass clef symbols
// These are simplified but recognizable clef shapes

export const TREBLE_CLEF_PATH = `
M 20 72
C 20 72, 14 60, 14 50
C 14 40, 20 30, 26 25
C 32 20, 34 28, 28 34
C 22 40, 16 38, 16 44
C 16 50, 22 56, 28 52
C 34 48, 32 40, 26 42
C 20 44, 22 52, 26 50
M 26 25
C 28 18, 24 10, 24 10
C 24 10, 22 16, 22 20
`;

// Using text-based rendering instead of complex paths
// We'll use the unicode musical symbols
export const TREBLE_CLEF_UNICODE = '\u{1D11E}'; // 𝄞
export const BASS_CLEF_UNICODE = '\u{1D122}'; // 𝄢
