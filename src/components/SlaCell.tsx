import type { Demand } from '../types';
import { getSlaInfo, getStageHistoryText } from '../utils/date';

interface SlaCellProps {
  demand: Demand;
}

export function SlaCell({ demand }: SlaCellProps) {
  const sla = getSlaInfo(demand);

  const historyTitle = demand.stageHistory.map(getStageHistoryText).join('\n');

  return (
    <div className="sla-cell" title={`Histórico de etapas\n${historyTitle}`}>
      <span className={`sla-badge ${sla.isHigh ? 'sla-high' : ''} ${sla.isFinal ? 'sla-final' : ''}`}>
        <span aria-hidden="true">{sla.isFinal ? '✓' : sla.isHigh ? '⚠' : '⏱'}</span>
        {sla.label}
      </span>
      <small>{sla.detail}</small>

      <div className="sla-tooltip" role="tooltip">
        <strong>Histórico de etapas</strong>
        {demand.stageHistory.map((item, index) => (
          <p key={`${item.stage}-${item.enteredAt}-${index}`}>{getStageHistoryText(item)}</p>
        ))}
      </div>
    </div>
  );
}
