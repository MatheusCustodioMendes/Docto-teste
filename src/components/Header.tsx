interface HeaderProps {
  total: number;
  selectedStage?: string | null;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ total, selectedStage, theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="hero-card">
      <div className="hero-content">
        <div className="hero-topline">
          <div className="brand-row">
            <span className="brand-mark">DQ</span>
            <span className="eyebrow">Doctoralia · Data Quality</span>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
            title={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
          >
            <span className="theme-toggle-track" aria-hidden="true">
              <span className="theme-toggle-thumb">{theme === 'light' ? '☀️' : '🌙'}</span>
            </span>
            <span className="theme-toggle-label">{theme === 'light' ? 'Claro' : 'Escuro'}</span>
          </button>
        </div>

        <h1>Pipeline de Demandas</h1>
        <p className="hero-description">
          Controle visual das clínicas vendidas pelo comercial, com acompanhamento por etapa,
          prioridade, prazo e responsável.
        </p>

        <div className="hero-actions" aria-label="Indicadores do dashboard">
          <span className="status-pill live">
            <span className="pulse" /> Dashboard online
          </span>
          <span className="status-pill">{total} demandas filtradas</span>
          {selectedStage && <span className="status-pill selected">Etapa: {selectedStage}</span>}
        </div>
      </div>

      <aside className="hero-panel" aria-label="Resumo operacional">
        <span className="hero-panel-label">Visão do dia</span>
        <strong>{total}</strong>
        <small>clínicas no pipeline atual</small>
      </aside>
    </header>
  );
}
