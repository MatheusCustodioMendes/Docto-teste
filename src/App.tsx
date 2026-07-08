import { useEffect, useMemo, useState } from 'react';
import { DemandDetailsModal } from './components/DemandDetailsModal';
import { DemandTable } from './components/DemandTable';
import { Filters } from './components/Filters';
import { Header } from './components/Header';
import { LinkEditorModal } from './components/LinkEditorModal';
import { PipelineChart } from './components/PipelineChart';
import { StageDetailsModal } from './components/StageDetailsModal';
import { SummaryCards } from './components/SummaryCards';
import { DEMANDS, PIPELINE_STAGES } from './data/pipeline';
import type { Demand, DemandLinks, ExternalLink, LinkFieldKey, Priority, Stage } from './types';
import { isOverdue } from './utils/date';

type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'dataquality-theme';
const LINKS_STORAGE_KEY = 'dataquality-demand-links';

type SavedLinks = Record<string, Partial<DemandLinks>>;

function getInitialTheme(): Theme {
  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function loadSavedLinks(): SavedLinks {
  try {
    const savedLinks = window.localStorage.getItem(LINKS_STORAGE_KEY);
    return savedLinks ? JSON.parse(savedLinks) : {};
  } catch {
    return {};
  }
}

function mergeDemandsWithSavedLinks(): Demand[] {
  const savedLinks = loadSavedLinks();

  return DEMANDS.map((demand) => ({
    ...demand,
    links: {
      ...demand.links,
      ...(savedLinks[String(demand.id)] ?? {}),
    },
  }));
}

function saveDemandLinks(demands: Demand[]) {
  const linksByDemand = demands.reduce<SavedLinks>((accumulator, demand) => {
    accumulator[String(demand.id)] = demand.links;
    return accumulator;
  }, {});

  window.localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(linksByDemand));
}

function App() {
  const [demands, setDemands] = useState<Demand[]>(mergeDemandsWithSavedLinks);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [selectedDemand, setSelectedDemand] = useState<Demand | null>(null);
  const [linkEditor, setLinkEditor] = useState<{ demand: Demand; field: LinkFieldKey } | null>(null);
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState<Priority | 'Todas'>('Todas');
  const [seller, setSeller] = useState('Todos');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const sellers = useMemo(() => {
    return [...new Set(demands.map((demand) => demand.seller))].sort();
  }, [demands]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const filteredDemands = useMemo(() => {
    return demands.filter((demand) => {
      const normalizedSearch = search.trim().toLowerCase();
      const matchesSearch =
        demand.clinicName.toLowerCase().includes(normalizedSearch) ||
        demand.city.toLowerCase().includes(normalizedSearch) ||
        demand.seller.toLowerCase().includes(normalizedSearch);
      const matchesPriority = priority === 'Todas' || demand.priority === priority;
      const matchesSeller = seller === 'Todos' || demand.seller === seller;

      return matchesSearch && matchesPriority && matchesSeller;
    });
  }, [demands, search, priority, seller]);

  const stageTotals = useMemo(() => {
    return PIPELINE_STAGES.map((stage) => {
      const total = filteredDemands.filter((demand) => demand.stage === stage).length;
      const percent = filteredDemands.length > 0 ? Math.round((total / filteredDemands.length) * 100) : 0;

      return { stage, total, percent };
    });
  }, [filteredDemands]);

  const stageDemands = useMemo(() => {
    if (!selectedStage) return [];
    return filteredDemands.filter((demand) => demand.stage === selectedStage);
  }, [filteredDemands, selectedStage]);

  const selectedDemandFresh = useMemo(() => {
    if (!selectedDemand) return null;
    return demands.find((demand) => demand.id === selectedDemand.id) ?? selectedDemand;
  }, [demands, selectedDemand]);

  const linkEditorDemandFresh = useMemo(() => {
    if (!linkEditor) return null;
    const demand = demands.find((item) => item.id === linkEditor.demand.id) ?? linkEditor.demand;
    return { demand, field: linkEditor.field };
  }, [demands, linkEditor]);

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

  function handleEditLink(demand: Demand, field: LinkFieldKey) {
    setLinkEditor({ demand, field });
  }

  function handleSaveLink(demandId: number, field: LinkFieldKey, link: ExternalLink | null) {
    setDemands((currentDemands) => {
      const updatedDemands = currentDemands.map((demand) => {
        if (demand.id !== demandId) return demand;

        return {
          ...demand,
          links: {
            ...demand.links,
            [field]: link,
          },
        };
      });

      saveDemandLinks(updatedDemands);
      return updatedDemands;
    });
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
        onSelectStage={(stage) => setSelectedStage(stage)}
      />

      <DemandTable
        title="Todas as demandas"
        demands={filteredDemands}
        onOpenDemand={setSelectedDemand}
        onEditLink={handleEditLink}
      />

      {selectedStage && (
        <StageDetailsModal
          stage={selectedStage}
          demands={stageDemands}
          onClose={() => setSelectedStage(null)}
          onOpenDemand={setSelectedDemand}
        />
      )}

      {selectedDemandFresh && (
        <DemandDetailsModal
          demand={selectedDemandFresh}
          onClose={() => setSelectedDemand(null)}
          onEditLink={handleEditLink}
        />
      )}

      {linkEditorDemandFresh && (
        <LinkEditorModal
          demand={linkEditorDemandFresh.demand}
          field={linkEditorDemandFresh.field}
          onClose={() => setLinkEditor(null)}
          onSave={handleSaveLink}
        />
      )}
    </main>
  );
}

export default App;
