import { motion } from 'motion/react';
import { SearchSortStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

interface SearchSortVisualizerProps {
  step: SearchSortStep;
}

export function SearchSortVisualizer({ step }: SearchSortVisualizerProps) {
  const values = step.items;
  const maxAbs = Math.max(1, ...values.map((v) => Math.abs(v)));
  const minVal = Math.min(0, ...values);
  const range = Math.max(1, maxAbs - minVal);

  return (
    <div className="flex flex-col justify-between min-h-[320px] py-4 px-4">
      {/* Live telemetry counters */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/70 text-xs">
        <div className="flex items-center gap-6 font-mono tabular-nums">
          <span className="text-slate-300">
            Comparisons: <strong className="text-white">{step.comparisons}</strong>
          </span>
          <span className="text-slate-300">
            Swaps / Writes: <strong className="text-white">{step.swaps}</strong>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" /> Comparing
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-rose-500" /> Swapping
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-violet-500" /> Pivot / Key
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500" /> Sorted / Found
          </span>
        </div>
      </div>

      {/* Bars stage */}
      <div className="flex items-end justify-center gap-2 sm:gap-3 min-h-[240px] pt-6 pb-2 overflow-x-auto">
        {values.map((val, idx) => {
          const state = step.highlights[idx] ?? 'default';
          const style = STATE_STYLES[state];
          const normalized = ((val - minVal) / range) * 130 + 22;
          const pointer = step.pointers[idx];

          return (
            <motion.div
              key={`bar-${idx}`}
              layout
              transition={{ duration: 0.18 }}
              className="flex flex-col items-center justify-end shrink-0"
              style={{ minWidth: values.length > 12 ? '28px' : '40px' }}
            >
              <span className="text-xs font-mono font-semibold text-slate-200 mb-1 tabular-nums">
                {val}
              </span>
              <div
                className={`w-full rounded-t-md border transition-colors duration-150 ${style.bar}`}
                style={{ height: `${Math.round(normalized)}px` }}
              />
              <span className="text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
                {idx}
              </span>
              <div className="h-4 text-[10px] font-mono text-indigo-300 font-semibold whitespace-nowrap">
                {pointer ?? ''}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
