import { LINK_COLUMNS } from '../data/linkColumns';
import type { Demand, LinkFieldKey } from '../types';
import { formatDate, getSlaInfo, getStageHistoryText } from '../utils/date';
import { LinkCell } from './LinkCell';
import { Modal } from './Modal';
import { SlaCell } from './SlaCell';

interface DemandDetailsModalProps {
  demand: Demand;
  onClose: () => void;
  onEditLink: (demand: Demand, field: LinkFieldKey) => void;
}

export function DemandDetailsModal({ demand, onClose, onEditLink }: DemandDetailsModalProps) {
  const sla = getSlaInfo(demand);

  return (
    <Modal
      title={demand.clinicName}
      subtitle={`${demand.city} · ${demand.seller} · ${demand.stage}`}
      size="xl"
      onClose={onClose}
    >
      <div className="details-layout">
        <section className="details-main">
          <div className="detail-grid">
            <div className="detail-card">
              <span>Vendedor</span>
              <strong>{demand.seller}</strong>
            </div>
            <div className="detail-card">
              <span>Responsável</span>
              <strong>{demand.owner}</strong>
            </div>
            <div className="detail-card">
              <span>Prioridade</span>
              <strong>{demand.priority}</strong>
            </div>
            <div className="detail-card">
              <span>Entrada</span>
              <strong>{formatDate(demand.entryDate)}</strong>
            </div>
            <div className="detail-card">
              <span>Prazo</span>
              <strong>{formatDate(demand.deadline)}</strong>
            </div>
            <div className="detail-card">
              <span>SLA atual</span>
              <strong>{sla.label}</strong>
              <small>{sla.detail}</small>
            </div>
          </div>

          <div className="notes-box">
            <span>Observação</span>
            <p>{demand.notes}</p>
          </div>

          <div className="modal-section-title">
            <h3>Links externos</h3>
            <p>Abra em nova aba ou edite o vínculo de cada sistema.</p>
          </div>

          <div className="links-grid">
            {LINK_COLUMNS.map((column) => (
              <div className="link-detail-card" key={column.key}>
                <span>{column.label}</span>
                <LinkCell demand={demand} field={column.key} label={column.label} onEdit={onEditLink} />
              </div>
            ))}
          </div>
        </section>

        <aside className="history-panel">
          <div className="modal-section-title compact">
            <h3>Histórico de etapas</h3>
            <p>SLA completo do processo.</p>
          </div>

          <SlaCell demand={demand} />

          <div className="history-list">
            {demand.stageHistory.map((item, index) => (
              <div className="history-item" key={`${item.stage}-${item.enteredAt}-${index}`}>
                <span>{item.stage}</span>
                <p>{getStageHistoryText(item)}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </Modal>
  );
}
