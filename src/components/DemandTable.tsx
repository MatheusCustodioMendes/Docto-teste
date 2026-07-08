import { LINK_COLUMNS } from '../data/linkColumns';
import type { Demand, LinkFieldKey } from '../types';
import { daysUntil, formatDate, isOverdue } from '../utils/date';
import { LinkCell } from './LinkCell';
import { SlaCell } from './SlaCell';

interface DemandTableProps {
  title: string;
  demands: Demand[];
  onOpenDemand: (demand: Demand) => void;
  onEditLink: (demand: Demand, field: LinkFieldKey) => void;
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

export function DemandTable({ title, demands, onOpenDemand, onEditLink }: DemandTableProps) {
  return (
    <section className="panel demand-list">
      <div className="panel-header list-header">
        <div>
          <span className="section-kicker">Detalhamento</span>
          <h2>{title}</h2>
          <p>Clique em uma clínica para abrir o detalhamento completo em pop-up.</p>
        </div>

        <div className="table-hint">
          <span>{demands.length}</span>
          demanda(s)
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Clínica</th>
              <th>Vendedor</th>
              <th>Etapa</th>
              <th>Prioridade</th>
              <th>SLA / Tempo parado</th>
              <th>Entrada</th>
              <th>Prazo</th>
              {LINK_COLUMNS.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
              <th>Observação</th>
            </tr>
          </thead>
          <tbody>
            {demands.map((demand) => {
              const overdue = isOverdue(demand.deadline, demand.stage);

              return (
                <tr
                  key={demand.id}
                  className="clickable-row"
                  onClick={() => onOpenDemand(demand)}
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') onOpenDemand(demand);
                  }}
                >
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
                  <td><SlaCell demand={demand} /></td>
                  <td>{formatDate(demand.entryDate)}</td>
                  <td>
                    <span className={overdue ? 'deadline overdue' : 'deadline'}>
                      {formatDate(demand.deadline)}
                    </span>
                    <small className={overdue ? 'deadline-help danger' : 'deadline-help'}>{getDeadlineText(demand)}</small>
                  </td>
                  {LINK_COLUMNS.map((column) => (
                    <td key={column.key}>
                      <LinkCell demand={demand} field={column.key} label={column.label} onEdit={onEditLink} />
                    </td>
                  ))}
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
