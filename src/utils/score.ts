// =============================================================================
// TENARAI Palm Reading App - Score Calculation Utilities
// =============================================================================

/**
 * Calculate the arithmetic average of category parameter values.
 *
 * @param params - Array of { name, value } pairs.
 * @returns Average value rounded to the nearest integer, or 0 if empty.
 */
export function calculateCategoryAverage(
  params: { name: string; value: number }[],
): number {
  if (params.length === 0) return 0;
  const sum = params.reduce((acc, p) => acc + p.value, 0);
  return Math.round(sum / params.length);
}

/**
 * Return a Japanese label describing the score tier.
 *
 * - 80-100 → とても高い (very high)
 * - 60-79  → 高い (high)
 * - 40-59  → 普通 (medium)
 * - 20-39  → 低い (low)
 * - 0-19   → とても低い (very low)
 */
export function getScoreLabel(score: number): string {
  if (score >= 80) return 'とても高い';
  if (score >= 60) return '高い';
  if (score >= 40) return '普通';
  if (score >= 20) return '低い';
  return 'とても低い';
}

/**
 * Return a hex color representing the score range.
 *
 * - 80-100 → gold
 * - 60-79  → green
 * - 40-59  → blue
 * - 20-39  → orange
 * - 0-19   → red
 */
export function getScoreColor(score: number): string {
  if (score >= 80) return '#FFD700';
  if (score >= 60) return '#4CAF50';
  if (score >= 40) return '#2196F3';
  if (score >= 20) return '#FF9800';
  return '#F44336';
}

/**
 * Normalize a value to a 0-100 scale.
 *
 * @param value - The raw value to normalize.
 * @param min - Minimum of the input range (default 0).
 * @param max - Maximum of the input range (default 100).
 * @returns Clamped value between 0 and 100.
 */
export function normalizeScore(
  value: number,
  min: number = 0,
  max: number = 100,
): number {
  if (max === min) return 0;
  const normalized = ((value - min) / (max - min)) * 100;
  return Math.round(Math.min(100, Math.max(0, normalized)));
}
