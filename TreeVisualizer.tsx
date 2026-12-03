import { TreeStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

interface TreeVisualizerProps {
  step: TreeStep;
}

export function TreeVisualizer({ step }: TreeVisualizerProps) {
  return (
    <div className="flex flex-col min-h-[340px] py-3 px-4">
      {/* Rotation or variant header strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/70 text-xs">
        <span className="font-mono text-slate-300">
          Nodes: <strong className="text-white tabular-nums">{step.nodes.length}</strong>
          {step.variant === 'avl' && ' · Balance Factor (BF = h(L) - h(R)) shown below each node'}
        </span>
        {step.rotationLabel && (
          <span className="font-mono font-semibold text-fuchsia-300">
            Rotation Applied: {step.rotationLabel}
          </span>
        )}
      </div>

      {step.nodes.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-sm font-mono text-slate-400 py-16">
          Empty Tree — insert nodes below to construct the tree.
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 1000 440"
            className="w-full h-[300px] sm:h-[340px]"
            aria-label="Tree visualization"
          >
            {/* Edges */}
            {step.edges.map((edge) => (
              <line
                key={`${edge.fromId}-${edge.toId}`}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke={edge.highlighted ? '#818CF8' : '#334155'}
                strokeWidth={edge.highlighted ? 3 : 2}
              />
            ))}

            {/* Nodes */}
            {step.nodes.map((node) => {
              const style = STATE_STYLES[node.state];
              return (
                <g key={node.id} className="transition-all duration-200">
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={24}
                    fill={style.svgFill}
                    stroke={style.svgStroke}
                    strokeWidth={2.5}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="14"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    {node.value}
                  </text>
                  {step.variant === 'avl' && (
                    <text
                      x={node.x}
                      y={node.y + 39}
                      textAnchor="middle"
                      fill={Math.abs(node.balanceFactor) > 1 ? '#F472B6' : '#94A3B8'}
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      BF:{node.balanceFactor > 0 ? `+${node.balanceFactor}` : node.balanceFactor}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {step.traversalResult.length > 0 && (
        <div className="mt-2 pt-3 border-t border-slate-800/70 flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">Traversal Output:</span>
          <span className="text-emerald-300 font-semibold">
            {step.traversalResult.join(' → ')}
          </span>
        </div>
      )}
    </div>
  );
}
