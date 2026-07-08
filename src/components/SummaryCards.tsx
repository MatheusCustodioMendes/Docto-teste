interface SummaryCardsProps {
  total: number;
  won: number;
  lost: number;
  onHold: number;
  overdue: number;
  activation: number;
}

const cardConfig = [
  {
    key: 'total',
    label: 'Total de demandas',
    hint: 'Todas as clínicas filtradas',
    icon: '◷',
    tone: 'blue',
  },
  {
    key: 'won',
    label: 'Closed Won',
    hint: 'Finalizadas com sucesso',
    icon: '✓',
    tone: 'green',
  },
  {
    key: 'lost',
    label: 'Closed Lost',
    hint: 'Perdidas ou canceladas',
    icon: '×',
    tone: 'red',
  },
  {
    key: 'onHold',
    label: 'On hold',
    hint: 'Pausadas temporariamente',
    icon: 'Ⅱ',
    tone: 'amber',
  },
  {
    key: 'overdue',
    label: 'Atrasadas',
    hint: 'Fora do prazo definido',
    icon: '!',
    tone: 'purple',
  },
  {
    key: 'activation',
    label: 'Follow up',
    hint: 'Perto da ativação',
    icon: '↗',
    tone: 'cyan',
  },
] as const;

export function SummaryCards({ total, won, lost, onHold, overdue, activation }: SummaryCardsProps) {
  const values = { total, won, lost, onHold, overdue, activation };

  return (
    <section className="summary-grid" aria-label="Resumo das demandas">
      {cardConfig.map((card) => (
        <article className={`summary-card tone-${card.tone}`} key={card.key}>
          <div className="summary-icon" aria-hidden="true">{card.icon}</div>
          <div>
            <span>{card.label}</span>
            <strong>{values[card.key]}</strong>
            <small>{card.hint}</small>
          </div>
        </article>
      ))}
    </section>
  );
}
