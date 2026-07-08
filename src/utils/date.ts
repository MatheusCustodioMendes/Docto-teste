import type { Stage } from '../types';

export function formatDate(dateString: string): string {
  if (!dateString) return '-';

  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}

export function isOverdue(dateString: string, stage: Stage): boolean {
  if (!dateString) return false;
  if (stage === 'Closed Won' || stage === 'Closed Lost') return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(`${dateString}T00:00:00`);
  return deadline < today;
}

export function daysUntil(dateString: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(`${dateString}T00:00:00`);
  const difference = deadline.getTime() - today.getTime();

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
}
