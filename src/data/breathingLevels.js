export const BREATHING_LEVELS = [
  {
    id: 1,
    inhaleBase: 4,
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
      { inhale: 6, hold: 10, exhale: 10, highlighted: true },
      { inhale: 6, hold: 12, exhale: 10, highlighted: false },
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
