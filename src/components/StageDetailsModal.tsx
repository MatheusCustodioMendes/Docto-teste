import type { Demand, LinkFieldKey, Stage } from '../types';
import { Modal } from './Modal';
import { SlaCell } from './SlaCell';

interface StageDetailsModalProps {
  stage: Stage;
  demands: Demand[];
  onClose: () => void;
  onOpenDemand: (demand: Demand) => void;
}

export function StageDetailsModal({ stage, demands, onClose, onOpenDemand }: StageDetailsModalProps) {
  return (
    <Modal
      title={stage}
      subtitle={`${demands.length} demanda(s) encontrada(s) nesta etapa.`}
      size="xl"
      onClose={onClose}
    >
      {demands.length > 0 ? (
        <div className="stage-modal-grid">
          {demands.map((demand) => (
            <button
              key={demand.id}
              type="button"
              className="stage-demand-card"
              onClick={() => onOpenDemand(demand)}
            >
              <div className="stage-demand-top">
                <span className="clinic-avatar">{demand.clinicName.slice(0, 2).toUpperCase()}</span>
                <div>
                  <strong>{demand.clinicName}</strong>
                  <small>{demand.city} · {demand.seller}</small>
                </div>
              </div>

              <div className="stage-demand-meta">
                <span className={`priority priority-${demand.priority}`}>{demand.priority}</span>
                <SlaCell demand={demand} />
              </div>

              <p>{demand.notes}</p>
              <span className="details-link">Ver detalhes completos →</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-state in-modal">
          <div className="empty-icon">⌕</div>
          <strong>Nenhuma clínica nesta etapa</strong>
          <p>Ajuste os filtros aplicados ou escolha outra coluna do pipeline.</p>
        </div>
      )}
    </Modal>
  );
}
