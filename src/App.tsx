import { useEffect, useMemo, useState } from 'react';
import { DemandTable } from './components/DemandTable';
import { Filters } from './components/Filters';
import { Header } from './components/Header';
import { PipelineChart } from './components/PipelineChart';
import { SummaryCards } from './components/SummaryCards';
import { DEMANDS, PIPELINE_STAGES } from './data/pipeline';
import type { Priority, Stage } from './types';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const storedTheme = window.localStorage.getItem('dataquality-theme');

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
import { isOverdue } from './utils/date';

function App() {
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState<Priority | 'Todas'>('Todas');
  const [seller, setSeller] = useState('Todos');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const sellers = useMemo(() => {
    return [...new Set(DEMANDS.map((demand) => demand.seller))].sort();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('dataquality-theme', theme);
  }, [theme]);

  const filteredDemands = useMemo(() => {
    return DEMANDS.filter((demand) => {
      const normalizedSearch = search.trim().toLowerCase();
      const matchesSearch =
        demand.clinicName.toLowerCase().includes(normalizedSearch) ||
        demand.city.toLowerCase().includes(normalizedSearch);
      const matchesPriority = priority === 'Todas' || demand.priority === priority;
      const matchesSeller = seller === 'Todos' || demand.seller === seller;

      return matchesSearch && matchesPriority && matchesSeller;
    });
  }, [search, priority, seller]);

  const stageTotals = useMemo(() => {
    return PIPELINE_STAGES.map((stage) => {
      const total = filteredDemands.filter((demand) => demand.stage === stage).length;
      const percent = filteredDemands.length > 0 ? Math.round((total / filteredDemands.length) * 100) : 0;

      return { stage, total, percent };
    });
  }, [filteredDemands]);

  const displayedDemands = selectedStage
    ? filteredDemands.filter((demand) => demand.stage === selectedStage)
    : filteredDemands;

  const totalWon = filteredDemands.filter((demand) => demand.stage === 'Closed Won').length;
  const totalLost = filteredDemands.filter((demand) => demand.stage === 'Closed Lost').length;
  const totalOnHold = filteredDemands.filter((demand) => demand.stage === 'On hold').length;
  const totalActivation = filteredDemands.filter((demand) => demand.stage === 'Follow up activation').length;
  const totalOverdue = filteredDemands.filter((demand) => isOverdue(demand.deadline, demand.stage)).length;

  function handleClearFilters() {
    setSearch('');
    setPriority('Todas');
    setSeller('Todos');
    setSelectedStage(null);
  }

  return (
    <main className="page-shell">
      <Header
        total={filteredDemands.length}
        selectedStage={selectedStage}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
      />

      <SummaryCards
        total={filteredDemands.length}
        won={totalWon}
        lost={totalLost}
        onHold={totalOnHold}
        overdue={totalOverdue}
        activation={totalActivation}
      />

      <Filters
        search={search}
        onSearchChange={setSearch}
        priority={priority}
        onPriorityChange={setPriority}
        seller={seller}
        onSellerChange={setSeller}
        sellers={sellers}
        onClear={handleClearFilters}
      />

      <PipelineChart
        stageTotals={stageTotals}
        selectedStage={selectedStage}
        onSelectStage={(stage) => setSelectedStage((current) => (current === stage ? null : stage))}
      />

      <DemandTable
        title={selectedStage ? `Clínicas em: ${selectedStage}` : 'Todas as demandas'}
        demands={displayedDemands}
        onClose={selectedStage ? () => setSelectedStage(null) : null}
      />
    </main>
  );
}

export default App;
