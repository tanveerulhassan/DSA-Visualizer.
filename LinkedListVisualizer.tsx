import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { LinkedListStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

interface LinkedListVisualizerProps {
  step: LinkedListStep;
}

export function LinkedListVisualizer({ step }: LinkedListVisualizerProps) {
  const { nodes, variant } = step;

  return (
    <div className="flex flex-col items-center justify-center min-h-[280px] py-6 px-4">
      {nodes.length === 0 ? (
        <div className="text-center">
          <div className="font-mono text-sm text-slate-300 border border-slate-700 rounded-lg px-4 py-2 bg-[#121A33]">
            HEAD → NULL
          </div>
          <p className="text-xs text-slate-400 mt-2">Insert a node to populate the list.</p>
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-2">
          <div className="flex items-center justify-center min-w-max gap-2 px-4 pt-6 pb-4">
            {variant === 'doubly' && (
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mr-1">
                <span>NULL</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            )}

            {nodes.map((node, idx) => {
              const style = STATE_STYLES[node.state];
              const isHead = idx === 0;
              const isTail = idx === nodes.length - 1;
              return (
                <div key={`${node.id}-${idx}`} className="flex items-center gap-2">
                  <motion.div
                    layout
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center"
                  >
                    {/* Top pointer labels */}
                    <div className="h-5 text-[11px] font-mono text-indigo-300 font-semibold flex items-center gap-1.5">
                      {isHead && <span>HEAD</span>}
                      {isTail && <span>{isHead ? '/ TAIL' : 'TAIL'}</span>}
                      {node.pointerLabel && (
                        <span className="text-amber-300">[{node.pointerLabel}]</span>
                      )}
                    </div>

                    {/* Node structure */}
                    <div
                      className={`flex items-stretch rounded-lg border-2 overflow-hidden transition-colors ${style.bg} ${style.border}`}
                    >
                      {variant === 'doubly' && (
                        <div className="px-2 py-3 border-r border-slate-700/80 text-[10px] font-mono text-slate-400 flex items-center">
                          prev
                        </div>
                      )}
                      <div className="px-4 py-3 flex items-center justify-center min-w-[52px]">
                        <span className={`font-mono text-base font-bold tabular-nums ${style.text}`}>
                          {node.value}
                        </span>
                      </div>
                      <div className="px-2 py-3 border-l border-slate-700/80 text-[10px] font-mono text-slate-400 flex items-center">
                        next
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-500 mt-1 tabular-nums">
                      pos {idx}
                    </div>
                  </motion.div>

                  {/* Connector arrow */}
                  {idx < nodes.length - 1 ? (
                    variant === 'doubly' ? (
                      <ArrowLeftRight className="w-4 h-4 text-indigo-400 shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
                    )
                  ) : variant === 'circular' ? (
                    <div className="flex items-center gap-1 text-xs font-mono text-violet-300 ml-1">
                      <ArrowRight className="w-4 h-4" />
                      <span>HEAD ({nodes[0].value})</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs font-mono text-slate-400 ml-1">
                      <ArrowRight className="w-4 h-4" />
                      <span>NULL</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Circular feedback bar */}
          {variant === 'circular' && nodes.length > 1 && (
            <div className="flex justify-center mt-1">
              <div className="px-4 py-1 text-xs font-mono text-violet-300 border border-dashed border-violet-500/40 rounded-md bg-violet-950/20">
                Circular Link: TAIL ({nodes[nodes.length - 1].value}).next ──▶ HEAD ({nodes[0].value})
              </div>
            </div>
          )}
        </div>
      )}

      {step.traversalOrder && step.traversalOrder.length > 0 && (
        <div className="mt-4 text-xs font-mono text-emerald-300">
          Traversal Order: {step.traversalOrder.join(' → ')}
        </div>
      )}
    </div>
  );
}
