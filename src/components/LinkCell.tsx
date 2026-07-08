import type { Demand, LinkFieldKey } from '../types';

interface LinkCellProps {
  demand: Demand;
  field: LinkFieldKey;
  label: string;
  onEdit: (demand: Demand, field: LinkFieldKey) => void;
}

export function LinkCell({ demand, field, label, onEdit }: LinkCellProps) {
  const link = demand.links[field];
  const displayName = link?.displayName?.trim() || `${label} ${demand.clinicName || 'Link'}`;

  if (!link?.url) {
    return (
      <button
        type="button"
        className="add-link-button"
        onClick={(event) => {
          event.stopPropagation();
          onEdit(demand, field);
        }}
      >
        <span>＋</span>
        Adicionar link
      </button>
    );
  }

  return (
    <div className="link-cell">
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer"
        className="external-link"
        onClick={(event) => event.stopPropagation()}
        title={link.url}
      >
        {displayName}
      </a>

      <button
        type="button"
        className="link-edit-button"
        onClick={(event) => {
          event.stopPropagation();
          onEdit(demand, field);
        }}
        aria-label={`Editar link ${label} da clínica ${demand.clinicName}`}
        title="Editar link"
      >
        ✎
      </button>
    </div>
  );
}
