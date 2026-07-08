import type { Priority } from '../types';

interface FiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  priority: Priority | 'Todas';
  onPriorityChange: (value: Priority | 'Todas') => void;
  seller: string;
  onSellerChange: (value: string) => void;
  sellers: string[];
  onClear: () => void;
}

export function Filters({
  search,
  onSearchChange,
  priority,
  onPriorityChange,
  seller,
  onSellerChange,
  sellers,
  onClear,
}: FiltersProps) {
  return (
    <section className="filters-card" aria-label="Filtros do dashboard">
      <div className="filters-title">
        <div>
          <h2>Filtros rápidos</h2>
          <p>Encontre clínicas por nome, prioridade ou vendedor responsável.</p>
        </div>
        <button type="button" className="ghost-button" onClick={onClear}>
          Limpar filtros
        </button>
      </div>

      <div className="filters-grid">
        <div className="field field-search">
          <label htmlFor="search">Buscar clínica</label>
          <div className="input-shell">
            <span aria-hidden="true">⌕</span>
            <input
              id="search"
              type="text"
              placeholder="Digite o nome da clínica..."
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="priority">Prioridade</label>
          <select
            id="priority"
            value={priority}
            onChange={(event) => onPriorityChange(event.target.value as Priority | 'Todas')}
          >
            <option value="Todas">Todas</option>
            <option value="Alta">Alta</option>
            <option value="Média">Média</option>
            <option value="Baixa">Baixa</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="seller">Vendedor</label>
          <select
            id="seller"
            value={seller}
            onChange={(event) => onSellerChange(event.target.value)}
          >
            <option value="Todos">Todos</option>
            {sellers.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
