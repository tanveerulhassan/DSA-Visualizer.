import {
  ChevronDown,
  ChevronRight,
  Cpu,
  GitBranch,
  Home,
  Layers,
  LayoutDashboard,
  Search,
  SortAsc,
  Table2,
  X,
  Code2,
} from 'lucide-react';
import { useState } from 'react';
import { getAlgorithmsByModule, MODULES } from '../data/algorithmsCatalog';
import { AlgorithmId, ModuleId } from '../types/dsa';

interface SidebarProps {
  activeView: 'dashboard' | 'visualizer';
  activeModule: ModuleId;
  activeAlgorithm: AlgorithmId;
  completedIds: AlgorithmId[];
  totalAlgorithms: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectDashboard: () => void;
  onSelectAlgorithm: (moduleId: ModuleId, algorithmId: AlgorithmId) => void;
  onBackToLanding: () => void;
}

const MODULE_ICONS: Record<ModuleId, typeof Layers> = {
  array: Table2,
  'linked-list': GitBranch,
  stack: Layers,
  queue: Layers,
  searching: Search,
  sorting: SortAsc,
  trees: GitBranch,
  graph: Cpu,
  hashing: Code2,
};

export function Sidebar({
  activeView,
  activeModule,
  activeAlgorithm,
  completedIds,
  totalAlgorithms,
  mobileOpen,
  onCloseMobile,
  onSelectDashboard,
  onSelectAlgorithm,
  onBackToLanding,
}: SidebarProps) {
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    [activeModule]: true,
  });

  const toggleModule = (id: ModuleId) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const progressPct =
    totalAlgorithms > 0 ? Math.round((completedIds.length / totalAlgorithms) * 100) : 0;

  const content = (
    <div className="flex flex-col h-full bg-[#0A1022] border-r border-slate-800/80 text-slate-200 w-[264px]">
      {/* Brand header */}
      <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onSelectDashboard}
          className="font-display font-bold text-base tracking-tight text-white text-left cursor-pointer whitespace-nowrap"
        >
          DSA Visualizer
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Top quick links */}
      <div className="px-3 pt-4 pb-2 space-y-1">
        <button
          type="button"
          onClick={() => {
            onSelectDashboard();
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeView === 'dashboard'
              ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/30'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          Dashboard Overview
        </button>
        <button
          type="button"
          onClick={() => {
            onBackToLanding();
            onCloseMobile();
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          <Home className="w-4 h-4 shrink-0" />
          Home Page
        </button>
      </div>

      {/* Modules Tree */}
      <div className="px-3 py-2 flex-1 overflow-y-auto">
        <div className="px-3 pb-2 text-xs font-medium text-slate-400">
          Curriculum Modules
        </div>
        <nav aria-label="Algorithm modules" className="space-y-1">
          {MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            const algos = getAlgorithmsByModule(mod.id);
            const isExpanded = expandedModules[mod.id] || (activeView === 'visualizer' && activeModule === mod.id);
            const isActiveMod = activeView === 'visualizer' && activeModule === mod.id;

            return (
              <div key={mod.id}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleModule(mod.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActiveMod
                      ? 'text-white bg-slate-800/80'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActiveMod ? 'text-indigo-400' : 'text-slate-400'}`} />
                    <span className="truncate">{mod.name}</span>
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="mt-1 ml-4 pl-3 border-l border-slate-800 space-y-0.5">
                    {algos.map((algo) => {
                      const isCurrent = activeView === 'visualizer' && activeAlgorithm === algo.id;
                      const isDone = completedIds.includes(algo.id);
                      return (
                        <button
                          key={algo.id}
                          type="button"
                          onClick={() => {
                            onSelectAlgorithm(mod.id, algo.id);
                            onCloseMobile();
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer text-left ${
                            isCurrent
                              ? 'bg-indigo-600/25 text-indigo-200'
                              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                          }`}
                        >
                          <span className="truncate">{algo.shortName}</span>
                          {isDone && (
                            <span className="text-[11px] text-emerald-400 shrink-0" aria-label="Completed">
                              Done
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Learning progress summary footer */}
      <div className="p-4 border-t border-slate-800/80 bg-[#080D1B]">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-400 font-medium">Learning Progress</span>
          <span className="text-slate-200 font-mono tabular-nums">
            {completedIds.length}/{totalAlgorithms} ({progressPct}%)
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">{content}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
