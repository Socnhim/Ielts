import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatBand(band: number): string {
  return band % 1 === 0 ? band.toFixed(1) : band.toString();
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function rawScoreToBand(rawScore: number, total: number, table: { rawScore: number; bandScore: number }[]): number {
  const scaled = Math.round((rawScore / total) * 40);
  for (const entry of table) {
    if (scaled >= entry.rawScore) return entry.bandScore;
  }
  return 2.5;
}

export function calculateOverallBand(scores: number[]): number {
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  return Math.round(avg * 2) / 2;
}

export function getBandColor(band: number): string {
  if (band >= 7) return 'text-emerald-600';
  if (band >= 6) return 'text-blue-600';
  if (band >= 5) return 'text-amber-600';
  return 'text-red-600';
}

export function getBandBgColor(band: number): string {
  if (band >= 7) return 'bg-emerald-50 border-emerald-200';
  if (band >= 6) return 'bg-blue-50 border-blue-200';
  if (band >= 5) return 'bg-amber-50 border-amber-200';
  return 'bg-red-50 border-red-200';
}

export function getSkillIcon(skill: string): string {
  switch (skill) {
    case 'LISTENING': return '🎧';
    case 'READING': return '📖';
    case 'WRITING': return '✍️';
    case 'SPEAKING': return '🎤';
    default: return '📝';
  }
}

export function getXpForAction(action: string): number {
  switch (action) {
    case 'complete_test': return 50;
    case 'practice_question': return 5;
    case 'writing_submission': return 30;
    case 'speaking_practice': return 25;
    case 'flashcard_review': return 3;
    case 'daily_login': return 10;
    default: return 1;
  }
}
