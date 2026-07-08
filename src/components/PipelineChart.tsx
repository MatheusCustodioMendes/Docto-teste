import type { Stage, StageTotal } from '../types';

interface PipelineChartProps {
  stageTotals: StageTotal[];
  onSelectStage: (stage: Stage) => void;
  selectedStage: Stage | null;
}

export function PipelineChart({ stageTotals, onSelectStage, selectedStage }: PipelineChartProps) {
  const maxValue = Math.max(...stageTotals.map((item) => item.total), 1);
  const total = stageTotals.reduce((sum, item) => sum + item.total, 0);

  return (
    <section className="panel chart-panel">
      <div className="panel-header">
        <div>
          <span className="section-kicker">Pipeline</span>
          <h2>Demandas por etapa</h2>
          <p>Passe o mouse para ver a quantidade. Clique em uma coluna para abrir as clínicas daquela etapa.</p>
        </div>

        <div className="chart-total">
          <span>Total filtrado</span>
          <strong>{total}</strong>
        </div>
      </div>

      <div className="chart" role="list" aria-label="Gráfico de demandas por etapa">
        {stageTotals.map((item) => {
          const height = item.total === 0 ? 22 : Math.round((item.total / maxValue) * 236) + 34;
          const isActive = selectedStage === item.stage;

          return (
            <button
              type="button"
              className={`chart-item ${isActive ? 'active' : ''}`}
              key={item.stage}
              onClick={() => onSelectStage(item.stage)}
              aria-label={`${item.stage}: ${item.total} demanda(s)`}
            >
              <div className="bar-area">
                <div
                  className="bar"
                  style={{ height: `${height}px` }}
                  data-tooltip={`${item.total} demanda(s) · ${item.percent}%`}
                >
                  <span>{item.total}</span>
                </div>
              </div>

              <span className="stage-label">{item.stage}</span>
              <span className="stage-percent">{item.percent}% do total</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
