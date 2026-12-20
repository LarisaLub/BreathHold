export const BREATHING_LEVELS = [
  {
    id: 1,
    inhaleBase: 4,
    part: null,
    rows: [
      { inhale: 4, hold: 4, exhale: 4, highlighted: true },
      { inhale: 4, hold: 6, exhale: 4, highlighted: false },
      { inhale: 4, hold: 8, exhale: 4, highlighted: false },
      { inhale: 4, hold: 6, exhale: 6, highlighted: true },
      { inhale: 4, hold: 8, exhale: 6, highlighted: false },
      { inhale: 4, hold: 10, exhale: 6, highlighted: false },
      { inhale: 4, hold: 12, exhale: 6, highlighted: false },
      { inhale: 4, hold: 8, exhale: 8, highlighted: true },
      { inhale: 4, hold: 10, exhale: 8, highlighted: false },
      { inhale: 4, hold: 12, exhale: 8, highlighted: false },
      { inhale: 4, hold: 14, exhale: 8, highlighted: false },
      { inhale: 4, hold: 16, exhale: 8, highlighted: false },
    ],
  },
  {
    id: 2,
    inhaleBase: 6,
    part: 'I',
    rows: [
      { inhale: 6, hold: 6, exhale: 6, highlighted: true },
      { inhale: 6, hold: 8, exhale: 6, highlighted: false },
      { inhale: 6, hold: 10, exhale: 6, highlighted: false },
      { inhale: 6, hold: 12, exhale: 6, highlighted: false },
      { inhale: 6, hold: 8, exhale: 8, highlighted: true },
      { inhale: 6, hold: 10, exhale: 8, highlighted: false },
      { inhale: 6, hold: 12, exhale: 8, highlighted: false },
      { inhale: 6, hold: 14, exhale: 8, highlighted: false },
      { inhale: 6, hold: 16, exhale: 8, highlighted: false },
    ],
  },
  {
    id: 3,
    inhaleBase: 6,
    part: 'II',
    rows: [
      { inhale: 6, hold: 10, exhale: 10, highlighted: true },
      { inhale: 6, hold: 12, exhale: 10, highlighted: false },
      { inhale: 6, hold: 14, exhale: 10, highlighted: false },
      { inhale: 6, hold: 16, exhale: 10, highlighted: false },
      { inhale: 6, hold: 18, exhale: 10, highlighted: false },
      { inhale: 6, hold: 20, exhale: 10, highlighted: false },
      { inhale: 6, hold: 12, exhale: 12, highlighted: true },
      { inhale: 6, hold: 14, exhale: 12, highlighted: false },
      { inhale: 6, hold: 16, exhale: 12, highlighted: false },
      { inhale: 6, hold: 18, exhale: 12, highlighted: false },
      { inhale: 6, hold: 20, exhale: 12, highlighted: false },
      { inhale: 6, hold: 22, exhale: 12, highlighted: false },
      { inhale: 6, hold: 24, exhale: 12, highlighted: false },
    ],
  },
  {
    id: 4,
    inhaleBase: 8,
    part: 'I',
    rows: [
      { inhale: 8, hold: 8, exhale: 8, highlighted: true },
      { inhale: 8, hold: 10, exhale: 8, highlighted: false },
      { inhale: 8, hold: 12, exhale: 8, highlighted: false },
      { inhale: 8, hold: 14, exhale: 8, highlighted: false },
      { inhale: 8, hold: 16, exhale: 8, highlighted: false },
      { inhale: 8, hold: 10, exhale: 10, highlighted: true },
      { inhale: 8, hold: 12, exhale: 10, highlighted: false },
      { inhale: 8, hold: 14, exhale: 10, highlighted: false },
      { inhale: 8, hold: 16, exhale: 10, highlighted: false },
      { inhale: 8, hold: 18, exhale: 10, highlighted: false },
      { inhale: 8, hold: 20, exhale: 10, highlighted: false },
    ],
  },
  {
    id: 5,
    inhaleBase: 8,
    part: 'II',
    rows: [
      { inhale: 8, hold: 12, exhale: 12, highlighted: true },
      { inhale: 8, hold: 14, exhale: 12, highlighted: false },
      { inhale: 8, hold: 16, exhale: 12, highlighted: false },
      { inhale: 8, hold: 18, exhale: 12, highlighted: false },
      { inhale: 8, hold: 20, exhale: 12, highlighted: false },
      { inhale: 8, hold: 22, exhale: 12, highlighted: false },
      { inhale: 8, hold: 24, exhale: 12, highlighted: false },
      { inhale: 8, hold: 14, exhale: 14, highlighted: true },
      { inhale: 8, hold: 16, exhale: 14, highlighted: false },
      { inhale: 8, hold: 18, exhale: 14, highlighted: false },
      { inhale: 8, hold: 20, exhale: 14, highlighted: false },
      { inhale: 8, hold: 22, exhale: 14, highlighted: false },
      { inhale: 8, hold: 24, exhale: 14, highlighted: false },
      { inhale: 8, hold: 26, exhale: 14, highlighted: false },
      { inhale: 8, hold: 28, exhale: 14, highlighted: false },
    ],
  },
  {
    id: 6,
    inhaleBase: 8,
    part: 'III',
    rows: [
      { inhale: 8, hold: 16, exhale: 16, highlighted: true },
      { inhale: 8, hold: 18, exhale: 16, highlighted: false },
      { inhale: 8, hold: 20, exhale: 16, highlighted: false },
      { inhale: 8, hold: 22, exhale: 16, highlighted: false },
      { inhale: 8, hold: 24, exhale: 16, highlighted: false },
      { inhale: 8, hold: 26, exhale: 16, highlighted: false },
      { inhale: 8, hold: 28, exhale: 16, highlighted: false },
      { inhale: 8, hold: 30, exhale: 16, highlighted: false },
      { inhale: 8, hold: 32, exhale: 16, highlighted: false },
    ],
  },
];

export function getRowDuration(row) {
  return row.inhale + row.hold + row.exhale;
}

export function getLevelTotalDuration(level) {
  return level.rows.reduce((sum, row) => sum + getRowDuration(row), 0);
}

export function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
