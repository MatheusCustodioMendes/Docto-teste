import { useEffect, useState } from 'react';
import { LINK_COLUMNS } from '../data/linkColumns';
import type { Demand, ExternalLink, LinkFieldKey } from '../types';
import { Modal } from './Modal';

interface LinkEditorModalProps {
  demand: Demand;
  field: LinkFieldKey;
  onClose: () => void;
  onSave: (demandId: number, field: LinkFieldKey, link: ExternalLink | null) => void;
}

function normalizeUrl(url: string): string {
  const cleanUrl = url.trim();

  if (!cleanUrl) return '';
  if (/^https?:\/\//i.test(cleanUrl)) return cleanUrl;

  return `https://${cleanUrl}`;
}

export function LinkEditorModal({ demand, field, onClose, onSave }: LinkEditorModalProps) {
  const column = LINK_COLUMNS.find((item) => item.key === field);
  const label = column?.label ?? 'Link';
  const currentLink = demand.links[field];
  const [url, setUrl] = useState(currentLink?.url ?? '');
  const [displayName, setDisplayName] = useState(currentLink?.displayName ?? '');

  useEffect(() => {
    setUrl(currentLink?.url ?? '');
    setDisplayName(currentLink?.displayName ?? '');
  }, [currentLink?.displayName, currentLink?.url]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedUrl = normalizeUrl(url);

    if (!normalizedUrl) {
      onSave(demand.id, field, null);
      onClose();
      return;
    }

    onSave(demand.id, field, {
      url: normalizedUrl,
      displayName: displayName.trim() || undefined,
    });
    onClose();
  }

  return (
    <Modal
      title={`Editar ${label}`}
      subtitle={`Clínica: ${demand.clinicName}. O nome amigável será usado na tabela.`}
      size="md"
      onClose={onClose}
    >
      <form className="link-editor" onSubmit={handleSubmit}>
        <label className="field">
          <span>URL externa</span>
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://..."
            autoFocus
          />
        </label>

        <label className="field">
          <span>Nome de exibição opcional</span>
          <input
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            placeholder={`${label} ${demand.clinicName || 'Nome da clínica'}`}
          />
        </label>

        <div className="link-preview-box">
          <span>Prévia do nome amigável</span>
          <strong>{displayName.trim() || `${label} ${demand.clinicName || 'Link'}`}</strong>
        </div>

        <div className="modal-actions">
          {currentLink?.url && (
            <button
              type="button"
              className="danger-button"
              onClick={() => {
                onSave(demand.id, field, null);
                onClose();
              }}
            >
              Remover link
            </button>
          )}

          <button type="button" className="ghost-button" onClick={onClose}>
            Cancelar
          </button>

          <button type="submit" className="primary-button">
            Salvar link
          </button>
        </div>
      </form>
    </Modal>
  );
}
