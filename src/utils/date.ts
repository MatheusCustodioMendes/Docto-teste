import type { Demand, Stage, StageHistoryItem } from '../types';

export function formatDate(dateString: string): string {
  if (!dateString) return '-';

  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}

export function formatDateTime(dateString: string): string {
  if (!dateString) return '-';

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return '-';

  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function isFinalStage(stage: Stage): boolean {
  return stage === 'Closed Won' || stage === 'Closed Lost';
}

export function isOverdue(dateString: string, stage: Stage): boolean {
  if (!dateString) return false;
  if (isFinalStage(stage)) return false;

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

export function getDurationInMinutes(start: string, end?: string | null): number {
  const startDate = new Date(start);
  const endDate = end ? new Date(end) : new Date();

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return 0;
  }

  return Math.max(0, Math.floor((endDate.getTime() - startDate.getTime()) / 60000));
}

export function formatDuration(minutes: number): string {
  if (minutes <= 0) return 'menos de 1min';

  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = minutes % 60;

  if (days > 0 && hours > 0) {
    return `${days} ${days === 1 ? 'dia' : 'dias'} e ${hours}h`;
  }

  if (days > 0) {
    return `${days} ${days === 1 ? 'dia' : 'dias'}`;
  }

  if (hours > 0 && mins > 0) {
    return `${hours}h ${mins}min`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  return `${mins}min`;
}

export function getCurrentStageHistory(demand: Demand): StageHistoryItem | null {
  return [...demand.stageHistory].reverse().find((item) => item.stage === demand.stage) ?? null;
}

export function getSlaInfo(demand: Demand) {
  const currentStageHistory = getCurrentStageHistory(demand);

  if (!currentStageHistory) {
    return {
      label: 'Sem histórico',
      detail: 'Histórico não informado',
      minutes: 0,
      isHigh: false,
      isFinal: isFinalStage(demand.stage),
    };
  }

  const final = isFinalStage(demand.stage);
  const durationEnd = final
    ? currentStageHistory.exitedAt ?? currentStageHistory.enteredAt
    : currentStageHistory.exitedAt ?? null;
  const minutes = getDurationInMinutes(currentStageHistory.enteredAt, durationEnd);
  const durationText = formatDuration(minutes);

  if (final) {
    return {
      label: 'Finalizado',
      detail: `${durationText} na etapa final`,
      minutes,
      isHigh: false,
      isFinal: true,
    };
  }

  return {
    label: `${durationText} parado`,
    detail: `Desde ${formatDateTime(currentStageHistory.enteredAt)}`,
    minutes,
    isHigh: minutes >= 4320,
    isFinal: false,
  };
}

export function getStageHistoryText(item: StageHistoryItem): string {
  const minutes = getDurationInMinutes(item.enteredAt, item.exitedAt ?? null);
  const duration = formatDuration(minutes);

  if (item.exitedAt) {
    return `${item.stage}: ${formatDateTime(item.enteredAt)} até ${formatDateTime(item.exitedAt)} — ${duration}`;
  }

  return `${item.stage}: desde ${formatDateTime(item.enteredAt)} — ${duration} parado`;
}
