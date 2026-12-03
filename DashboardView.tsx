import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers } from 'lucide-react';
import { ALGORITHMS, ALL_ALGORITHMS_LIST, getAlgorithmsByModule, MODULES } from '../data/algorithmsCatalog';
import { AlgorithmId, ModuleId } from '../types/dsa';

interface DashboardViewProps {
  completedIds: AlgorithmId[];
  recentIds: AlgorithmId[];
  onSelectAlgorithm: (moduleId: ModuleId, algorithmId: AlgorithmId) => void;
}

export function DashboardView({
  completedIds,
  recentIds,
  onSelectAlgorithm,
}: DashboardViewProps) {
  const totalAlgos = ALL_ALGORITHMS_LIST.length;
  const progressPct = Math.round((completedIds.length / totalAlgos) * 100);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-display font-bold text-white">
            Learning Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Track algorithm mastery and launch interactive step-by-step visualizations across 9 modules.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelectAlgorithm('sorting', 'quick-sort')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          Quick Launch: Quick Sort
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-[#0D1428] border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Algorithms</span>
            <BookOpen className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-2 tabular-nums">
            {totalAlgos}
          </div>
          <div className="text-xs text-slate-400 mt-1">Interactive visualizations</div>
        </div>

        <div className="p-5 rounded-xl bg-[#0D1428] border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Data Structure Categories</span>
            <Layers className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-2 tabular-nums">
            {MODULES.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Linear, Trees, Graphs & Hashing</div>
        </div>

        <div className="p-5 rounded-xl bg-[#0D1428] border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Learning Progress</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-2 tabular-nums">
            {progressPct}%
          </div>
          <div className="text-xs text-slate-400 mt-1 tabular-nums">
            {completedIds.length} of {totalAlgos} completed
          </div>
        </div>

        <div className="p-5 rounded-xl bg-[#0D1428] border border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Recently Viewed</span>
            <Clock className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-display font-bold text-white mt-2 tabular-nums">
            {recentIds.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Recent session history</div>
        </div>
      </div>

      {/* Recently Viewed + Progress by Module */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 p-6 rounded-xl bg-[#0D1428] border border-slate-800/80 flex flex-col">
          <h2 className="text-base font-display font-semibold text-white mb-4">
            Recently Viewed Algorithms
          </h2>
          {recentIds.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 border border-dashed border-slate-800 rounded-lg">
              <p className="text-sm text-slate-300 font-medium">No algorithms viewed yet</p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs">
                Open any module on the right or from the sidebar to begin stepping through algorithms.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/70">
              {recentIds.map((id) => {
                const algo = ALGORITHMS[id];
                if (!algo) return null;
                const isDone = completedIds.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectAlgorithm(algo.moduleId, algo.id)}
                    className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-800/30 px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-white truncate">
                        {algo.title}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {algo.complexity.average} avg · {algo.complexity.space} space
                        {isDone ? ' · Completed' : ''}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Quick Access to all 9 Modules */}
        <section className="lg:col-span-7">
          <h2 className="text-base font-display font-semibold text-white mb-4">
            Quick Access to All 9 Modules
          </h2>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {MODULES.map((mod) => {
              const modAlgos = getAlgorithmsByModule(mod.id);
              const modCompleted = modAlgos.filter((a) => completedIds.includes(a.id)).length;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectAlgorithm(mod.id, mod.defaultAlgorithmId)}
                  className="text-left p-4 rounded-xl bg-[#0D1428] border border-slate-800/80 hover:border-indigo-500/60 hover:bg-[#111A33] transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-slate-400 mb-1 tabular-nums truncate">
                      {mod.categoryLabel} · {modCompleted}/{modAlgos.length} done
                    </div>
                    <h3 className="text-base font-display font-semibold text-white">
                      {mod.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {mod.shortDesc}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-800/70 flex items-center justify-between text-xs font-medium text-indigo-300">
                    <span>Open Module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
