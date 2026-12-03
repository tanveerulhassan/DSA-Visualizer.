import { GraphStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

interface GraphVisualizerProps {
  step: GraphStep;
  startNode: string;
  onSelectStartNode: (id: string) => void;
}

export function GraphVisualizer({
  step,
  startNode,
  onSelectStartNode,
}: GraphVisualizerProps) {
  const nodeMap = new Map(step.nodes.map((n) => [n.id, n]));

  return (
    <div className="flex flex-col min-h-[340px] py-3 px-4 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/70 text-xs">
        <span className="text-slate-300">
          Click any vertex in the graph to set Start Node (currently{' '}
          <strong className="font-mono text-indigo-300">{startNode}</strong>)
        </span>
        <div className="flex items-center gap-4 text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Visiting
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Visited
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 items-center">
        {/* SVG Graph */}
        <div className="lg:col-span-9">
          <svg
            viewBox="0 0 940 340"
            className="w-full h-[260px] sm:h-[300px]"
            aria-label="Graph traversal visualization"
          >
            {step.edges.map((edge, idx) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;
              const stroke = edge.highlighted
                ? '#FBBF24'
                : edge.inTree
                ? '#10B981'
                : '#334155';
              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={stroke}
                  strokeWidth={edge.highlighted ? 3.5 : edge.inTree ? 2.5 : 1.75}
                />
              );
            })}

            {step.nodes.map((node) => {
              const style = STATE_STYLES[node.state];
              const isStart = node.id === startNode;
              return (
                <g
                  key={node.id}
                  onClick={() => onSelectStartNode(node.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select start vertex ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectStartNode(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isStart && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={31}
                      fill="none"
                      stroke="#6366F1"
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={25}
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
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Auxiliary Queue / Stack & Visited Order */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-3.5 rounded-xl bg-[#090E1E] border border-slate-800">
            <div className="text-xs font-medium text-slate-400 mb-2">
              {step.auxiliaryLabel}
            </div>
            {step.auxiliaryStructure.length === 0 ? (
              <div className="text-xs font-mono text-slate-500">Empty</div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {step.auxiliaryStructure.map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="px-2.5 py-1 rounded-md bg-indigo-500/20 border border-indigo-400/40 font-mono text-xs text-indigo-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-[#090E1E] border border-slate-800">
            <div className="text-xs font-medium text-slate-400 mb-2">
              Visited Sequence
            </div>
            <div className="text-xs font-mono text-emerald-300 leading-relaxed">
              {step.visitedOrder.length > 0 ? step.visitedOrder.join(' → ') : 'None yet'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
