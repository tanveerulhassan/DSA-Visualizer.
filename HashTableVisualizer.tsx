import { ArrowRight } from 'lucide-react';
import { HashStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

interface HashTableVisualizerProps {
  step: HashStep;
}

export function HashTableVisualizer({ step }: HashTableVisualizerProps) {
  return (
    <div className="flex flex-col min-h-[320px] py-4 px-4 gap-4">
      {/* Live Hash Formula & Collision Counter */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-800/70 text-xs">
        <div className="font-mono text-indigo-300">
          {step.hashFormula ? step.hashFormula : `Hash Function: h(k) = k mod ${step.tableSize}`}
        </div>
        <div className="font-mono text-slate-300 tabular-nums">
          Collisions in Op: <strong className="text-amber-300">{step.collisions}</strong>
        </div>
      </div>

      {/* Buckets */}
      <div className="space-y-2.5">
        {step.buckets.map((bucket) => {
          const slotStyle = STATE_STYLES[bucket.state];
          return (
            <div key={bucket.index} className="flex items-center gap-3">
              {/* Bucket Index */}
              <div
                className={`w-16 shrink-0 py-2 px-2.5 rounded-lg border text-center font-mono text-xs font-semibold tabular-nums transition-colors ${slotStyle.bg} ${slotStyle.border} ${slotStyle.text}`}
              >
                [{bucket.index}]
              </div>

              <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />

              {/* Chain or Probed Slot Content */}
              {bucket.chain.length === 0 ? (
                <div className="px-3 py-1.5 rounded-lg border border-dashed border-slate-800 text-xs font-mono text-slate-500">
                  EMPTY
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  {bucket.chain.map((node, ni) => {
                    const nodeStyle = STATE_STYLES[node.state];
                    return (
                      <div key={`${node.key}-${ni}`} className="flex items-center gap-2">
                        <div
                          className={`px-3.5 py-1.5 rounded-lg border-2 font-mono text-sm font-bold tabular-nums ${nodeStyle.bg} ${nodeStyle.border} ${nodeStyle.text}`}
                        >
                          {node.key}
                        </div>
                        {step.strategy === 'chaining' && ni < bucket.chain.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                  {step.strategy === 'chaining' && (
                    <span className="text-[11px] font-mono text-slate-500">→ NULL</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
