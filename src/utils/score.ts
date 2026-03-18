import { CategoryScore, PalmCategory, CATEGORIES } from '../types/palm';

export function getCategoryAverage(scores: CategoryScore): number {
  const values = [scores.param1, scores.param2, scores.param3, scores.param4];
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

export function getOverallScore(categories: PalmCategory[]): number {
  if (categories.length === 0) return 0;
  const averages = categories.map((c) => getCategoryAverage(c.scores));
  return Math.round(averages.reduce((a, b) => a + b, 0) / averages.length);
}

export function getScoresArray(scores: CategoryScore): number[] {
  return [scores.param1, scores.param2, scores.param3, scores.param4];
}

export function getCategoryAverages(categories: PalmCategory[]): number[] {
  return CATEGORIES.map((meta) => {
    const category = categories.find((c) => c.id === meta.id);
    return category ? getCategoryAverage(category.scores) : 0;
  });
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return '極めて高い';
  if (score >= 75) return '高い';
  if (score >= 60) return 'やや高い';
  if (score >= 45) return '普通';
  if (score >= 30) return 'やや低い';
  return '伸びしろあり';
}
