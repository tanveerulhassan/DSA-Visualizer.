import { motion } from 'motion/react';
import { ArrayStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

interface ArrayVisualizerProps {
  step: ArrayStep;
}

export function ArrayVisualizer({ step }: ArrayVisualizerProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[280px] py-6 px-4">
      {step.items.length === 0 ? (
        <p className="text-sm text-slate-400">Array is empty. Add values using the controls below.</p>
      ) : (
        <div className="flex flex-wrap items-end justify-center gap-3">
          {step.items.map((val, idx) => {
            const hlState = step.highlights[idx] ?? 'default';
            const style = STATE_STYLES[hlState];
            const pointer = step.pointers[idx];

            return (
              <motion.div
                key={`arr-slot-${idx}`}
                layout
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center gap-1.5"
              >
                {/* Pointer tag above cell */}
                <div className="h-5 flex items-center justify-center">
                  {pointer && (
                    <span className="text-[11px] font-mono font-semibold text-indigo-300 tracking-tight">
                      {pointer}
                    </span>
                  )}
                </div>

                {/* Cell box */}
                <div
                  className={`w-16 h-16 rounded-xl border-2 flex flex-col items-center justify-center transition-colors duration-200 ${style.bg} ${style.border}`}
                >
                  <span className={`font-mono text-lg font-bold tabular-nums ${style.text}`}>
                    {val}
                  </span>
                </div>

                {/* Index + simulated memory offset */}
                <div className="text-center">
                  <div className="text-xs font-mono text-slate-300 tabular-nums">[{idx}]</div>
                  <div className="text-[10px] font-mono text-slate-500 tabular-nums">
                    0x{(0x100 + idx * 4).toString(16).toUpperCase()}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Dual-coded state legend */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400 border-t border-slate-800/70 pt-4 w-full">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-amber-500/40 border border-amber-400" />
          Comparing
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-indigo-500/40 border border-indigo-400" />
          Shifted
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-emerald-500/40 border border-emerald-400" />
          Found / Inserted
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-xs bg-rose-600/40 border border-rose-500" />
          Removed
        </span>
      </div>
    </div>
  );
}
