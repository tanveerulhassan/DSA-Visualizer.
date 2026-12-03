import { ArrowRight, BookOpen, Code2, Cpu, GitBranch, Layers, Play, Search, SortAsc, Table2 } from 'lucide-react';
import { ALL_ALGORITHMS_LIST, MODULES } from '../data/algorithmsCatalog';
import { AlgorithmId, ModuleId } from '../types/dsa';

interface LandingPageProps {
  onEnterWorkspace: (moduleId?: ModuleId, algorithmId?: AlgorithmId) => void;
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

export function LandingPage({ onEnterWorkspace }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#070B19] text-slate-100 flex flex-col">
      {/* Subtle atmospheric dark navy/indigo backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[960px] h-[460px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at center, rgba(99, 102, 241, 0.45), rgba(124, 58, 237, 0.18) 55%, transparent 75%)',
          }}
        />
      </div>

      {/* 3-Zone Top Bar Contract */}
      <header className="relative z-10 border-b border-slate-800/80 bg-[#070B19]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            DSA Visualizer
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#curriculum"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Curriculum
            </a>
            <a
              href="#methodology"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Methodology
            </a>
            <a
              href="#algorithms"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Algorithms
            </a>
            <button
              type="button"
              onClick={() => onEnterWorkspace()}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Dashboard
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onEnterWorkspace()}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Open Workspace
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 flex-1">
        {/* Hero Split Section */}
        <section className="max-w-7xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-indigo-300 tracking-wide mb-3">
                University Computer Science Interactive Lab
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.1] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
              >
                Learn Data Structures and Algorithms Visually
              </h1>
              <p className="text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
                Step through real algorithm executions line by line. Inspect pointer movements, tree rotations, graph frontiers, hash collisions, and live pseudocode synchronized with Big-O complexity breakdowns.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onEnterWorkspace()}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                >
                  <Play className="w-4 h-4" />
                  Launch Visualizer Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => onEnterWorkspace('sorting', 'quick-sort')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-slate-200 bg-slate-900/90 border border-slate-700/80 hover:border-indigo-500/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Try Quick Sort Live
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#0D1326] min-h-[280px] lg:min-h-[380px]">
                <img
                  src="/src/assets/images/hero_dsa_architecture_1796192892688.jpg"
                  alt="Isometric architectural diagram of binary trees, linked node chains, and graph pathways"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070B19]/85 via-[#070B19]/20 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Deterministic Step Engine
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      9 Core Modules · {ALL_ALGORITHMS_LIST.length} Interactive Algorithms · Custom Inputs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column summary strip below hero split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-800/80 pt-8">
            <div className="p-4 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <div className="text-2xl font-display font-bold text-white tabular-nums">
                {ALL_ALGORITHMS_LIST.length}
              </div>
              <div className="text-sm text-slate-400 mt-1">Executable Algorithms</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <div className="text-2xl font-display font-bold text-white tabular-nums">9</div>
              <div className="text-sm text-slate-400 mt-1">CS Curriculum Modules</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <div className="text-2xl font-display font-bold text-white tabular-nums">0.25x–4x</div>
              <div className="text-sm text-slate-400 mt-1">Adjustable Step Speed</div>
            </div>
            <div className="p-4 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <div className="text-2xl font-display font-bold text-white">Line-by-Line</div>
              <div className="text-sm text-slate-400 mt-1">Synced Pseudocode Trace</div>
            </div>
          </div>
        </section>

        {/* 9 Modules Curriculum Section */}
        <section id="curriculum" className="max-w-7xl mx-auto px-6 py-14 border-t border-slate-800/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl lg:text-3xl font-display font-bold text-white">
                Complete 9-Module Curriculum
              </h2>
              <p className="text-slate-400 mt-2 max-w-2xl">
                Select any module below to jump straight into its interactive visualization workspace.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnterWorkspace()}
              className="text-sm font-medium text-indigo-300 hover:text-indigo-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              View Full Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MODULES.map((mod, idx) => {
              const Icon = MODULE_ICONS[mod.id];
              const count = ALL_ALGORITHMS_LIST.filter((a) => a.moduleId === mod.id).length;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onEnterWorkspace(mod.id, mod.defaultAlgorithmId)}
                  className="group text-left p-6 rounded-xl bg-[#0D1428] border border-slate-800/90 hover:border-indigo-500/60 hover:bg-[#101933] transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-medium text-slate-400">
                        0{idx + 1}. {mod.categoryLabel} · {count} algorithms
                      </span>
                      <Icon className="w-4 h-4 text-indigo-400 group-hover:text-indigo-300 shrink-0" />
                    </div>
                    <h3 className="text-lg font-display font-semibold text-white group-hover:text-indigo-200 transition-colors">
                      {mod.name}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      {mod.shortDesc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-medium text-indigo-300">
                    <span>Explore {mod.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Methodology Section */}
        <section id="methodology" className="max-w-7xl mx-auto px-6 py-14 border-t border-slate-800/70">
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-white mb-8">
            Built for Deep Algorithmic Intuition
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <Play className="w-5 h-5 text-indigo-400 mb-3" />
              <h3 className="text-base font-display font-semibold text-white">
                Deterministic Playback Control
              </h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Play, pause, step forward, step backward, or scrub animation speed while testing custom datasets and edge cases.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <Code2 className="w-5 h-5 text-violet-400 mb-3" />
              <h3 className="text-base font-display font-semibold text-white">
                Synchronized Pseudocode Trace
              </h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Every visual transition highlights the exact executing line of pseudocode alongside a plain-English explanation of state changes.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#0D1428] border border-slate-800/80">
              <BookOpen className="w-5 h-5 text-sky-400 mb-3" />
              <h3 className="text-base font-display font-semibold text-white">
                Complete Reference Sheet
              </h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                Each topic includes formal definitions, Best/Average/Worst time and space complexity, and real-world engineering applications.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Algorithms Quick Launch */}
        <section id="algorithms" className="max-w-7xl mx-auto px-6 py-14 border-t border-slate-800/70">
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-white mb-6">
            Popular Interactive Visualizations
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(
              [
                'avl-tree',
                'quick-sort',
                'graph-bfs',
                'hash-linear-probing',
                'binary-search',
                'circular-linked-list',
                'circular-queue',
                'merge-sort',
              ] as AlgorithmId[]
            ).map((id) => {
              const algo = ALL_ALGORITHMS_LIST.find((a) => a.id === id)!;
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => onEnterWorkspace(algo.moduleId, algo.id)}
                  className="text-left p-4 rounded-xl bg-[#0D1428] border border-slate-800 hover:border-indigo-500/60 transition-colors cursor-pointer"
                >
                  <div className="text-xs text-slate-400 mb-1.5">
                    {algo.complexity.average} avg · {algo.complexity.space} space
                  </div>
                  <div className="font-display font-semibold text-white text-sm">
                    {algo.title}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 bg-[#070B19] py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>DSA Visualizer – Interactive Computer Science Learning Platform</span>
          <button
            type="button"
            onClick={() => onEnterWorkspace()}
            className="text-indigo-300 hover:text-indigo-200 cursor-pointer"
          >
            Enter Learning Workspace
          </button>
        </div>
      </footer>
    </div>
  );
}
