import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { LandingPage } from './components/LandingPage';
import { Sidebar } from './components/Sidebar';
import { VisualizerWorkspace } from './components/VisualizerWorkspace';
import { ALGORITHMS, ALL_ALGORITHMS_LIST, MODULES } from './data/algorithmsCatalog';
import { AlgorithmId, ModuleId } from './types/dsa';
import {
  loadCompletedAlgorithms,
  loadRecentAlgorithms,
  recordRecentAlgorithm,
  saveCompletedAlgorithms,
} from './utils/storage';

export default function App() {
  const initialAutostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [showLanding, setShowLanding] = useState(!initialAutostart);
  const [activeView, setActiveView] = useState<'dashboard' | 'visualizer'>('dashboard');
  const [activeModule, setActiveModule] = useState<ModuleId>('sorting');
  const [activeAlgorithm, setActiveAlgorithm] = useState<AlgorithmId>('quick-sort');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [completedIds, setCompletedIds] = useState<AlgorithmId[]>(() => loadCompletedAlgorithms());
  const [recentIds, setRecentIds] = useState<AlgorithmId[]>(() => loadRecentAlgorithms());

  useEffect(() => {
    saveCompletedAlgorithms(completedIds);
  }, [completedIds]);

  const handleEnterWorkspace = (moduleId?: ModuleId, algorithmId?: AlgorithmId) => {
    setShowLanding(false);
    if (moduleId && algorithmId) {
      setActiveModule(moduleId);
      setActiveAlgorithm(algorithmId);
      setActiveView('visualizer');
      setRecentIds(recordRecentAlgorithm(algorithmId));
    } else {
      setActiveView('dashboard');
    }
  };

  const handleSelectAlgorithm = (moduleId: ModuleId, algorithmId: AlgorithmId) => {
    setShowLanding(false);
    setActiveModule(moduleId);
    setActiveAlgorithm(algorithmId);
    setActiveView('visualizer');
    setRecentIds(recordRecentAlgorithm(algorithmId));
  };

  const handleToggleComplete = (id: AlgorithmId) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (showLanding) {
    return <LandingPage onEnterWorkspace={handleEnterWorkspace} />;
  }

  const currentModuleName = MODULES.find((m) => m.id === activeModule)?.name ?? '';
  const currentAlgoName = ALGORITHMS[activeAlgorithm]?.shortName ?? '';

  return (
    <div className="min-h-screen bg-[#070B19] text-slate-100 flex">
      <Sidebar
        activeView={activeView}
        activeModule={activeModule}
        activeAlgorithm={activeAlgorithm}
        completedIds={completedIds}
        totalAlgorithms={ALL_ALGORITHMS_LIST.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectDashboard={() => setActiveView('dashboard')}
        onSelectAlgorithm={handleSelectAlgorithm}
        onBackToLanding={() => setShowLanding(true)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact Workspace Top Bar */}
        <header className="sticky top-0 z-30 bg-[#070B19]/90 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xs sm:text-sm text-slate-400 truncate">
              <button
                type="button"
                onClick={() => setActiveView('dashboard')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Dashboard
              </button>
              {activeView === 'visualizer' && (
                <>
                  <span className="mx-2 text-slate-600">/</span>
                  <span className="text-slate-300">{currentModuleName}</span>
                  <span className="mx-2 text-slate-600">/</span>
                  <span className="text-white font-medium">{currentAlgoName}</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              activeView === 'dashboard'
                ? handleSelectAlgorithm('sorting', 'quick-sort')
                : setActiveView('dashboard')
            }
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700/80 text-slate-200 hover:border-indigo-500/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {activeView === 'dashboard' ? 'Open Visualizer' : 'Back to Dashboard'}
          </button>
        </header>

        <main className="flex-1">
          {activeView === 'dashboard' ? (
            <DashboardView
              completedIds={completedIds}
              recentIds={recentIds}
              onSelectAlgorithm={handleSelectAlgorithm}
            />
          ) : (
            <VisualizerWorkspace
              moduleId={activeModule}
              algorithmId={activeAlgorithm}
              completedIds={completedIds}
              onToggleComplete={handleToggleComplete}
              onSelectAlgorithm={handleSelectAlgorithm}
            />
          )}
        </main>
      </div>
    </div>
  );
}
