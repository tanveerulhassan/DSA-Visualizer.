import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { QueueStep, StackStep } from '../../types/dsa';
import { STATE_STYLES } from './highlightStyles';

export function StackVisualizer({ step }: { step: StackStep }) {
  const reversed = [...step.items].reverse(); // Top first visually

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] py-6 px-4">
      <div className="text-xs font-mono text-slate-400 mb-3">
        {step.implementation === 'array'
          ? `LIFO Array Stack (TOP = ${step.items.length - 1}, Capacity = ${step.capacity})`
          : `LIFO Linked Stack (TOP → ${step.items.length > 0 ? step.items[step.items.length - 1].value : 'NULL'})`}
      </div>

      {step.implementation === 'array' ? (
        <div className="w-56 border-x-2 border-b-2 border-slate-600 rounded-b-xl p-3 bg-[#090E1E] min-h-[220px] flex flex-col justify-end gap-2">
          {reversed.length === 0 ? (
            <div className="text-center text-xs font-mono text-slate-500 py-14">EMPTY STACK</div>
          ) : (
            reversed.map((item, idx) => {
              const style = STATE_STYLES[item.state];
              const isTop = idx === 0;
              return (
                <motion.div
                  key={`${item.id}-${idx}`}
                  layout
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-lg border-2 ${style.bg} ${style.border}`}
                >
                  <span className={`font-mono font-bold text-base tabular-nums ${style.text}`}>
                    {item.value}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                    {isTop ? 'TOP' : `[${step.items.length - 1 - idx}]`}
                  </span>
                </motion.div>
              );
            })
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5 min-h-[220px] justify-center">
          {reversed.length === 0 ? (
            <div className="font-mono text-sm text-slate-400 border border-slate-700 px-4 py-2 rounded-lg">
              TOP → NULL
            </div>
          ) : (
            <>
              {reversed.map((item, idx) => {
                const style = STATE_STYLES[item.state];
                return (
                  <div key={`${item.id}-${idx}`} className="flex flex-col items-center">
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-center gap-3 px-4 py-2 rounded-lg border-2 min-w-[170px] justify-between ${style.bg} ${style.border}`}
                    >
                      <span className="text-[11px] font-mono text-indigo-300">
                        {idx === 0 ? 'TOP' : 'node'}
                      </span>
                      <span className={`font-mono font-bold text-base tabular-nums ${style.text}`}>
                        {item.value}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">next</span>
                    </motion.div>
                    <ArrowDown className="w-3.5 h-3.5 text-indigo-400 my-0.5" />
                  </div>
                );
              })}
              <div className="text-xs font-mono text-slate-500">NULL</div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function QueueVisualizer({ step }: { step: QueueStep }) {
  if (step.variant === 'circular' && step.slots) {
    const cap = step.slots.length;
    const cx = 200;
    const cy = 140;
    const r = 98;

    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] py-4 px-4 gap-5">
        <div className="flex flex-wrap items-center justify-center gap-8">
          {/* Ring SVG */}
          <svg
            viewBox="0 0 400 280"
            className="w-72 h-56 shrink-0"
            aria-label="Circular queue ring buffer"
          >
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="#1E293B"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            {step.slots.map((val, idx) => {
              const angle = (idx / cap) * Math.PI * 2 - Math.PI / 2;
              const x = cx + r * Math.cos(angle);
              const y = cy + r * Math.sin(angle);
              const isOccupied = val !== null;
              const isFront = step.items.length > 0 && idx === 0;
              const isRear = step.items.length > 0 && idx === step.items.length - 1;
              return (
                <g key={idx}>
                  <circle
                    cx={x}
                    cy={y}
                    r={22}
                    fill={isOccupied ? '#1E293B' : '#0B1120'}
                    stroke={isFront ? '#10B981' : isRear ? '#818CF8' : isOccupied ? '#6366F1' : '#334155'}
                    strokeWidth={isFront || isRear ? 2.5 : 1.5}
                  />
                  <text
                    x={x}
                    y={y + 5}
                    textAnchor="middle"
                    fill={isOccupied ? '#F8FAFC' : '#64748B'}
                    fontSize="13"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    {val ?? '·'}
                  </text>
                  <text
                    x={x}
                    y={y + 34}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    [{idx}]{isFront ? ' F' : ''}{isRear ? ' R' : ''}
                  </text>
                </g>
              );
            })}
            <text
              x={cx}
              y={cy - 4}
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="12"
              fontFamily="Outfit, sans-serif"
              fontWeight="600"
            >
              Ring Buffer
            </text>
            <text
              x={cx}
              y={cy + 14}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
            >
              {step.items.length}/{cap} used
            </text>
          </svg>

          {/* Linear order readout */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-400">Logical FIFO Order</div>
            <div className="flex flex-wrap gap-2 max-w-xs">
              {step.items.length === 0 ? (
                <span className="text-xs font-mono text-slate-500">Empty</span>
              ) : (
                step.items.map((it, idx) => (
                  <div
                    key={`${it.id}-${idx}`}
                    className="px-3 py-1.5 rounded-lg border border-slate-700 bg-[#121A33] font-mono text-sm text-white tabular-nums"
                  >
                    {it.value}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[280px] py-6 px-4">
      <div className="text-xs font-mono text-slate-400 mb-5">
        {step.variant === 'deque'
          ? 'FRONT (Push / Pop) ◀━━━ DEQUE ━━━▶ REAR (Push / Pop)'
          : 'FRONT (Dequeue) ◀━━━ FIFO ━━━ REAR (Enqueue)'}
      </div>

      {step.items.length === 0 ? (
        <div className="border border-dashed border-slate-700 rounded-xl px-10 py-8 text-sm font-mono text-slate-400">
          EMPTY QUEUE
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-2">
          <div className="flex items-center justify-center min-w-max gap-2 px-4">
            {step.items.map((item, idx) => {
              const style = STATE_STYLES[item.state];
              const isFront = idx === 0;
              const isRear = idx === step.items.length - 1;
              return (
                <div key={`${item.id}-${idx}`} className="flex items-center gap-2">
                  <motion.div
                    layout
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center"
                  >
                    <div className="h-5 text-[11px] font-mono font-semibold text-indigo-300">
                      {isFront && isRear
                        ? 'FRONT / REAR'
                        : isFront
                        ? 'FRONT'
                        : isRear
                        ? 'REAR'
                        : ''}
                    </div>
                    <div
                      className={`min-w-[64px] px-3.5 py-3 rounded-xl border-2 flex flex-col items-center justify-center ${style.bg} ${style.border}`}
                    >
                      <span className={`font-mono text-base font-bold tabular-nums ${style.text}`}>
                        {item.value}
                      </span>
                      {step.variant === 'priority' && (
                        <span className="text-[10px] font-mono text-indigo-300 mt-0.5 tabular-nums">
                          P{item.priority}
                        </span>
                      )}
                    </div>
                  </motion.div>
                  {idx < step.items.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
