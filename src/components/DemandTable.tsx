import type { Demand } from '../types';
import { daysUntil, formatDate, isOverdue } from '../utils/date';

interface DemandTableProps {
  title: string;
  demands: Demand[];
  onClose?: (() => void) | null;
}

function getDeadlineText(demand: Demand): string {
  if (demand.stage === 'Closed Won' || demand.stage === 'Closed Lost') {
    return 'Finalizada';
  }

  const days = daysUntil(demand.deadline);

  if (days < 0) return `${Math.abs(days)} dia(s) atrasada`;
  if (days === 0) return 'Vence hoje';
  return `${days} dia(s) restantes`;
}

export function DemandTable({ title, demands, onClose }: DemandTableProps) {
  return (
    <section className="panel demand-list">
      <div className="panel-header list-header">
        <div>
          <span className="section-kicker">Detalhamento</span>
          <h2>{title}</h2>
          <p>{demands.length} demanda(s) encontrada(s) com a seleção atual.</p>
        </div>

        {onClose && (
          <button type="button" className="primary-button" onClick={onClose}>
            Ver todas as demandas
          </button>
        )}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Clínica</th>
              <th>Vendedor</th>
              <th>Etapa</th>
              <th>Prioridade</th>
              <th>Entrada</th>
              <th>Prazo</th>
              <th>Observação</th>
            </tr>
          </thead>
          <tbody>
            {demands.map((demand) => {
              const overdue = isOverdue(demand.deadline, demand.stage);

              return (
                <tr key={demand.id}>
                  <td>
                    <div className="clinic-cell">
                      <span className="clinic-avatar">{demand.clinicName.slice(0, 2).toUpperCase()}</span>
                      <div>
                        <strong>{demand.clinicName}</strong>
                        <small>{demand.city} · {demand.owner}</small>
                      </div>
                    </div>
                  </td>
                  <td>{demand.seller}</td>
                  <td><span className="stage-chip">{demand.stage}</span></td>
                  <td><span className={`priority priority-${demand.priority}`}>{demand.priority}</span></td>
                  <td>{formatDate(demand.entryDate)}</td>
                  <td>
                    <span className={overdue ? 'deadline overdue' : 'deadline'}>
                      {formatDate(demand.deadline)}
                    </span>
                    <small className={overdue ? 'deadline-help danger' : 'deadline-help'}>{getDeadlineText(demand)}</small>
                  </td>
                  <td>{demand.notes}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {demands.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">⌕</div>
            <strong>Nenhuma demanda encontrada</strong>
            <p>Ajuste os filtros ou clique em “Limpar filtros”.</p>
          </div>
        )}
      </div>
    </section>
  );
}
