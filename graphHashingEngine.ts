import { ElementHighlightState, GraphEdgeVisual, GraphNodeVisual, GraphStep, HashSlotVisual, HashStep, ParseResult } from '../types/dsa';

export interface GraphTopology {
  id: string;
  name: string;
  nodes: { id: string; label: string; x: number; y: number }[];
  edges: [string, string][];
}

export const GRAPH_PRESETS: GraphTopology[] = [
  {
    id: 'campus-network',
    name: '6-Node Connected Mesh',
    nodes: [
      { id: 'A', label: 'A', x: 160, y: 120 },
      { id: 'B', label: 'B', x: 380, y: 80 },
      { id: 'C', label: 'C', x: 380, y: 240 },
      { id: 'D', label: 'D', x: 600, y: 80 },
      { id: 'E', label: 'E', x: 600, y: 240 },
      { id: 'F', label: 'F', x: 780, y: 160 },
    ],
    edges: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['B', 'E'],
      ['C', 'E'],
      ['D', 'F'],
      ['E', 'F'],
    ],
  },
  {
    id: 'binary-hierarchy',
    name: '7-Node Tree-Like Graph',
    nodes: [
      { id: 'A', label: 'A', x: 470, y: 55 },
      { id: 'B', label: 'B', x: 270, y: 155 },
      { id: 'C', label: 'C', x: 670, y: 155 },
      { id: 'D', label: 'D', x: 160, y: 275 },
      { id: 'E', label: 'E', x: 370, y: 275 },
      { id: 'F', label: 'F', x: 570, y: 275 },
      { id: 'G', label: 'G', x: 770, y: 275 },
    ],
    edges: [
      ['A', 'B'],
      ['A', 'C'],
      ['B', 'D'],
      ['B', 'E'],
      ['C', 'F'],
      ['C', 'G'],
      ['E', 'F'],
    ],
  },
];

export function parseCustomGraphEdges(raw: string): ParseResult<GraphTopology> {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Enter edge pairs like "A-B, A-C, B-D".' };
  }
  const pairs = trimmed.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
  if (pairs.length === 0 || pairs.length > 18) {
    return { ok: false, error: 'Provide between 1 and 18 edge pairs.' };
  }

  const nodeIds = new Set<string>();
  const edges: [string, string][] = [];
  for (const p of pairs) {
    const parts = p.split(/[-–>]+/).map((s) => s.trim().toUpperCase()).filter(Boolean);
    if (parts.length !== 2 || !/^[A-Z0-9]{1,3}$/.test(parts[0]) || !/^[A-Z0-9]{1,3}$/.test(parts[1])) {
      return { ok: false, error: `Invalid edge "${p}". Use format like A-B.` };
    }
    if (parts[0] === parts[1]) {
      return { ok: false, error: `Self-loop "${p}" is not supported here.` };
    }
    nodeIds.add(parts[0]);
    nodeIds.add(parts[1]);
    edges.push([parts[0], parts[1]]);
  }

  const sortedIds = Array.from(nodeIds).sort();
  if (sortedIds.length > 10) {
    return { ok: false, error: 'Maximum 10 distinct vertices allowed for custom graphs.' };
  }

  const cx = 470;
  const cy = 175;
  const rx = 270;
  const ry = 125;
  const nodes = sortedIds.map((id, idx) => {
    const angle = (idx / sortedIds.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id,
      label: id,
      x: Math.round(cx + rx * Math.cos(angle)),
      y: Math.round(cy + ry * Math.sin(angle)),
    };
  });

  return {
    ok: true,
    value: {
      id: 'custom',
      name: 'Custom Graph',
      nodes,
      edges,
    },
  };
}

export function generateGraphTraversalSteps(
  topology: GraphTopology,
  algorithm: 'bfs' | 'dfs',
  startId: string
): GraphStep[] {
  const steps: GraphStep[] = [];
  const adj = new Map<string, string[]>();
  topology.nodes.forEach((n) => adj.set(n.id, []));
  topology.edges.forEach(([u, v]) => {
    adj.get(u)?.push(v);
    adj.get(v)?.push(u);
  });
  adj.forEach((neighbors) => neighbors.sort());

  const validStart = adj.has(startId) ? startId : topology.nodes[0]?.id ?? 'A';
  const visited = new Set<string>();
  const visitedOrder: string[] = [];
  const treeEdges = new Set<string>();

  const edgeKey = (a: string, b: string) => (a < b ? `${a}-${b}` : `${b}-${a}`);

  const buildSnapshot = (
    activeLine: number,
    operation: string,
    explanation: string,
    aux: string[],
    activeNode?: string,
    activeEdge?: [string, string],
    finalOutput?: string
  ): GraphStep => {
    const nodes: GraphNodeVisual[] = topology.nodes.map((n) => {
      let state: ElementHighlightState = 'default';
      if (n.id === activeNode) state = 'visiting';
      else if (visited.has(n.id)) state = 'visited';
      else if (aux.includes(n.id)) state = 'comparing';
      return { ...n, state };
    });

    const edges: GraphEdgeVisual[] = topology.edges.map(([u, v]) => {
      const k = edgeKey(u, v);
      const isHighlighted =
        activeEdge !== undefined && edgeKey(activeEdge[0], activeEdge[1]) === k;
      return {
        from: u,
        to: v,
        highlighted: isHighlighted,
        inTree: treeEdges.has(k),
      };
    });

    return {
      kind: 'graph',
      algorithm,
      stepIndex: steps.length,
      activeLine,
      nodes,
      edges,
      auxiliaryStructure: [...aux],
      auxiliaryLabel: algorithm === 'bfs' ? 'Queue (FIFO)' : 'Stack (LIFO)',
      visitedOrder: [...visitedOrder],
      operation,
      explanation,
      finalOutput,
    };
  };

  if (algorithm === 'bfs') {
    const queue: string[] = [validStart];
    visited.add(validStart);
    visitedOrder.push(validStart);

    steps.push(
      buildSnapshot(
        1,
        `Initialize BFS at ${validStart}`,
        `Marked ${validStart} visited and enqueued it into the FIFO Queue.`,
        queue,
        validStart
      )
    );

    while (queue.length > 0) {
      const u = queue.shift()!;
      steps.push(
        buildSnapshot(
          3,
          `Dequeue ${u}`,
          `Popped ${u} from Queue front. Inspecting adjacent neighbors: [${(adj.get(u) ?? []).join(', ')}].`,
          queue,
          u
        )
      );

      for (const v of adj.get(u) ?? []) {
        if (!visited.has(v)) {
          visited.add(v);
          visitedOrder.push(v);
          treeEdges.add(edgeKey(u, v));
          queue.push(v);
          steps.push(
            buildSnapshot(
              5,
              `Discover ${u} → ${v}`,
              `Neighbor ${v} is unvisited; marked visited and enqueued ${v}.`,
              queue,
              v,
              [u, v]
            )
          );
        }
      }
    }

    steps.push(
      buildSnapshot(
        2,
        'BFS Complete',
        `Queue is empty. Visited ${visitedOrder.length} reachable vertices.`,
        [],
        undefined,
        undefined,
        `BFS Order: ${visitedOrder.join(' → ')}`
      )
    );
    return steps;
  }

  // DFS
  const stack: string[] = [validStart];
  steps.push(
    buildSnapshot(
      1,
      `Push Start ${validStart}`,
      `Pushed start vertex ${validStart} onto the LIFO Stack.`,
      stack
    )
  );

  while (stack.length > 0) {
    const u = stack.pop()!;
    if (visited.has(u)) continue;

    visited.add(u);
    visitedOrder.push(u);
    steps.push(
      buildSnapshot(
        5,
        `Pop & Visit ${u}`,
        `Popped ${u} from Stack, marked visited, and added to traversal order.`,
        stack,
        u
      )
    );

    const neighbors = [...(adj.get(u) ?? [])].reverse();
    for (const v of neighbors) {
      if (!visited.has(v)) {
        stack.push(v);
        treeEdges.add(edgeKey(u, v));
        steps.push(
          buildSnapshot(
            5,
            `Push Neighbor ${v}`,
            `Pushed unvisited neighbor ${v} (from ${u}) onto Stack.`,
            stack,
            u,
            [u, v]
          )
        );
      }
    }
  }

  steps.push(
    buildSnapshot(
      2,
      'DFS Complete',
      `Stack is empty. Explored ${visitedOrder.length} reachable vertices.`,
      [],
      undefined,
      undefined,
      `DFS Order: ${visitedOrder.join(' → ')}`
    )
  );
  return steps;
}

export type HashOp =
  | { type: 'insert'; key: number }
  | { type: 'search'; key: number }
  | { type: 'delete'; key: number };

export function createEmptyHashState(size: number): (number | null)[][] {
  return Array.from({ length: size }, () => []);
}

export function generateHashSteps(
  strategy: 'chaining' | 'linear-probing',
  initialBuckets: (number | null)[][],
  op: HashOp
): { steps: HashStep[]; nextBuckets: (number | null)[][] } {
  const m = initialBuckets.length;
  const buckets: (number | null)[][] = initialBuckets.map((b) => [...b]);
  const steps: HashStep[] = [];
  let collisions = 0;

  const snapBuckets = (
    bucketHl: Record<number, ElementHighlightState> = {},
    itemHl: Record<string, ElementHighlightState> = {}
  ): HashSlotVisual[] =>
    buckets.map((chain, idx) => ({
      index: idx,
      state: bucketHl[idx] ?? 'default',
      chain: chain
        .filter((k): k is number => k !== null)
        .map((k, ci) => ({
          key: k,
          state: itemHl[`${idx}:${ci}`] ?? 'default',
        })),
    }));

  const hashIdx = ((op.key % m) + m) % m;
  const formula = `h(${op.key}) = ${op.key} mod ${m} = ${hashIdx}`;

  steps.push({
    kind: 'hashing',
    strategy,
    tableSize: m,
    stepIndex: 0,
    activeLine: 1,
    buckets: snapBuckets({ [hashIdx]: 'active' }),
    hashFormula: formula,
    collisions,
    operation: `Compute Hash: ${hashIdx}`,
    explanation: `Computed bucket index ${hashIdx} using ${formula}.`,
  });

  if (strategy === 'chaining') {
    const chain = buckets[hashIdx].filter((v): v is number => v !== null);

    if (op.type === 'insert') {
      for (let i = 0; i < chain.length; i++) {
        collisions++;
        steps.push({
          kind: 'hashing',
          strategy,
          tableSize: m,
          stepIndex: steps.length,
          activeLine: 3,
          buckets: snapBuckets({ [hashIdx]: 'comparing' }, { [`${hashIdx}:${i}`]: 'comparing' }),
          hashFormula: formula,
          collisions,
          operation: `Collision at Bucket ${hashIdx}`,
          explanation: `Bucket ${hashIdx} already contains ${chain[i]}. Walking chain to check for duplicates.`,
        });
        if (chain[i] === op.key) {
          steps.push({
            kind: 'hashing',
            strategy,
            tableSize: m,
            stepIndex: steps.length,
            activeLine: 4,
            buckets: snapBuckets({ [hashIdx]: 'active' }, { [`${hashIdx}:${i}`]: 'found' }),
            hashFormula: formula,
            collisions,
            operation: `Key ${op.key} Already Exists`,
            explanation: `Duplicate key ${op.key} found in bucket ${hashIdx}.`,
            finalOutput: `Key ${op.key} already in bucket ${hashIdx}`,
          });
          return { steps, nextBuckets: buckets };
        }
      }

      buckets[hashIdx].push(op.key);
      const newIdx = buckets[hashIdx].length - 1;
      steps.push({
        kind: 'hashing',
        strategy,
        tableSize: m,
        stepIndex: steps.length,
        activeLine: 5,
        buckets: snapBuckets({ [hashIdx]: 'found' }, { [`${hashIdx}:${newIdx}`]: 'found' }),
        hashFormula: formula,
        collisions,
        operation: `Inserted ${op.key} at Bucket ${hashIdx}`,
        explanation:
          collisions > 0
            ? `Resolved ${collisions} collision(s) by appending ${op.key} to bucket ${hashIdx} chain.`
            : `Inserted ${op.key} directly into empty bucket ${hashIdx}.`,
        finalOutput: `Inserted ${op.key} into bucket ${hashIdx} (${collisions} collision(s))`,
      });
      return { steps, nextBuckets: buckets };
    }

    if (op.type === 'search') {
      for (let i = 0; i < chain.length; i++) {
        steps.push({
          kind: 'hashing',
          strategy,
          tableSize: m,
          stepIndex: steps.length,
          activeLine: 3,
          buckets: snapBuckets({ [hashIdx]: 'comparing' }, { [`${hashIdx}:${i}`]: 'comparing' }),
          hashFormula: formula,
          collisions,
          operation: `Compare chain[${i}] (${chain[i]})`,
          explanation: `Checking node ${chain[i]} in bucket ${hashIdx}.`,
        });
        if (chain[i] === op.key) {
          steps.push({
            kind: 'hashing',
            strategy,
            tableSize: m,
            stepIndex: steps.length,
            activeLine: 4,
            buckets: snapBuckets({ [hashIdx]: 'found' }, { [`${hashIdx}:${i}`]: 'found' }),
            hashFormula: formula,
            collisions,
            operation: `Found ${op.key}`,
            explanation: `Located ${op.key} in bucket ${hashIdx} chain position ${i}.`,
            finalOutput: `Found ${op.key} in bucket ${hashIdx}`,
          });
          return { steps, nextBuckets: buckets };
        }
      }
      steps.push({
        kind: 'hashing',
        strategy,
        tableSize: m,
        stepIndex: steps.length,
        activeLine: 4,
        buckets: snapBuckets({ [hashIdx]: 'deleted' }),
        hashFormula: formula,
        collisions,
        operation: 'Key Not Found',
        explanation: `Key ${op.key} was not found in bucket ${hashIdx}.`,
        finalOutput: `${op.key} not found`,
      });
      return { steps, nextBuckets: buckets };
    }

    // delete chaining
    const pos = chain.indexOf(op.key);
    if (pos === -1) {
      steps.push({
        kind: 'hashing',
        strategy,
        tableSize: m,
        stepIndex: steps.length,
        activeLine: 4,
        buckets: snapBuckets({ [hashIdx]: 'deleted' }),
        hashFormula: formula,
        collisions,
        operation: 'Key Not Found',
        explanation: `Cannot delete ${op.key}: not present in bucket ${hashIdx}.`,
        finalOutput: `${op.key} not found`,
      });
      return { steps, nextBuckets: buckets };
    }

    buckets[hashIdx].splice(pos, 1);
    steps.push({
      kind: 'hashing',
      strategy,
      tableSize: m,
      stepIndex: steps.length,
      activeLine: 4,
      buckets: snapBuckets({ [hashIdx]: 'active' }),
      hashFormula: formula,
      collisions,
      operation: `Deleted ${op.key}`,
      explanation: `Removed ${op.key} from bucket ${hashIdx} chain.`,
      finalOutput: `Deleted ${op.key} from bucket ${hashIdx}`,
    });
    return { steps, nextBuckets: buckets };
  }

  // Linear Probing (each bucket holds 0 or 1 item)
  if (op.type === 'insert') {
    for (let i = 0; i < m; i++) {
      const slot = (hashIdx + i) % m;
      const occupant = buckets[slot][0] ?? null;

      if (occupant === op.key) {
        steps.push({
          kind: 'hashing',
          strategy,
          tableSize: m,
          stepIndex: steps.length,
          activeLine: 4,
          buckets: snapBuckets({ [slot]: 'found' }, { [`${slot}:0`]: 'found' }),
          hashFormula: formula,
          collisions,
          operation: `Duplicate at Slot ${slot}`,
          explanation: `Key ${op.key} already stored in slot ${slot}.`,
          finalOutput: `${op.key} already at slot ${slot}`,
        });
        return { steps, nextBuckets: buckets };
      }

      if (occupant === null) {
        buckets[slot] = [op.key];
        steps.push({
          kind: 'hashing',
          strategy,
          tableSize: m,
          stepIndex: steps.length,
          activeLine: 5,
          buckets: snapBuckets({ [slot]: 'found' }, { [`${slot}:0`]: 'found' }),
          hashFormula: `${formula} → probe ${i} → slot ${slot}`,
          collisions,
          operation: `Insert ${op.key} at Slot ${slot}`,
          explanation:
            i === 0
              ? `Slot ${slot} was empty. Inserted ${op.key} with 0 collisions.`
              : `After ${i} collision(s), placed ${op.key} at open slot ${slot}.`,
          finalOutput: `Inserted ${op.key} at slot ${slot} (${collisions} collision(s))`,
        });
        return { steps, nextBuckets: buckets };
      }

      collisions++;
      steps.push({
        kind: 'hashing',
        strategy,
        tableSize: m,
        stepIndex: steps.length,
        activeLine: 3,
        buckets: snapBuckets({ [slot]: 'comparing' }, { [`${slot}:0`]: 'comparing' }),
        hashFormula: `${formula} · probe (${hashIdx} + ${i}) mod ${m} = ${slot}`,
        collisions,
        operation: `Collision at Slot ${slot} (${occupant})`,
        explanation: `Slot ${slot} occupied by ${occupant}. Probing next slot (${slot + 1} mod ${m}).`,
      });
    }

    steps.push({
      kind: 'hashing',
      strategy,
      tableSize: m,
      stepIndex: steps.length,
      activeLine: 5,
      buckets: snapBuckets(),
      hashFormula: formula,
      collisions,
      operation: 'Hash Table Full',
      explanation: `Probed all ${m} slots; table is at 100% load factor.`,
      finalOutput: `Table Full: could not insert ${op.key}`,
    });
    return { steps, nextBuckets: buckets };
  }

  // Search or Delete in Linear Probing
  for (let i = 0; i < m; i++) {
    const slot = (hashIdx + i) % m;
    const occupant = buckets[slot][0] ?? null;

    steps.push({
      kind: 'hashing',
      strategy,
      tableSize: m,
      stepIndex: steps.length,
      activeLine: 3,
      buckets: snapBuckets({ [slot]: 'comparing' }, occupant !== null ? { [`${slot}:0`]: 'comparing' } : {}),
      hashFormula: `${formula} · probe ${i} → slot ${slot}`,
      collisions,
      operation: `Probe Slot ${slot}`,
      explanation: occupant === null ? `Slot ${slot} is empty — stop probing.` : `Comparing slot ${slot} (${occupant}) with ${op.key}.`,
    });

    if (occupant === op.key) {
      if (op.type === 'delete') {
        buckets[slot] = [];
        steps.push({
          kind: 'hashing',
          strategy,
          tableSize: m,
          stepIndex: steps.length,
          activeLine: 5,
          buckets: snapBuckets({ [slot]: 'deleted' }),
          hashFormula: formula,
          collisions,
          operation: `Deleted ${op.key} from Slot ${slot}`,
          explanation: `Removed ${op.key} from slot ${slot}.`,
          finalOutput: `Deleted ${op.key} from slot ${slot}`,
        });
      } else {
        steps.push({
          kind: 'hashing',
          strategy,
          tableSize: m,
          stepIndex: steps.length,
          activeLine: 4,
          buckets: snapBuckets({ [slot]: 'found' }, { [`${slot}:0`]: 'found' }),
          hashFormula: formula,
          collisions,
          operation: `Found ${op.key} at Slot ${slot}`,
          explanation: `Located ${op.key} at slot ${slot} after ${i + 1} probe(s).`,
          finalOutput: `Found ${op.key} at slot ${slot}`,
        });
      }
      return { steps, nextBuckets: buckets };
    }

    if (occupant === null) break;
    collisions++;
  }

  steps.push({
    kind: 'hashing',
    strategy,
    tableSize: m,
    stepIndex: steps.length,
    activeLine: 5,
    buckets: snapBuckets(),
    hashFormula: formula,
    collisions,
    operation: 'Key Not Found',
    explanation: `Key ${op.key} is not in the hash table.`,
    finalOutput: `${op.key} not found`,
  });
  return { steps, nextBuckets: buckets };
}
