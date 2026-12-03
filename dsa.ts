export type ModuleId =
  | 'array'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'searching'
  | 'sorting'
  | 'trees'
  | 'graph'
  | 'hashing';

export type AlgorithmId =
  // 1. Array
  | 'array-insert'
  | 'array-delete'
  | 'array-search'
  | 'array-update'
  // 2. Linked List
  | 'singly-linked-list'
  | 'doubly-linked-list'
  | 'circular-linked-list'
  // 3. Stack
  | 'stack-array'
  | 'stack-linked-list'
  // 4. Queue
  | 'simple-queue'
  | 'circular-queue'
  | 'priority-queue'
  | 'deque'
  // 5. Searching
  | 'linear-search'
  | 'binary-search'
  // 6. Sorting
  | 'bubble-sort'
  | 'selection-sort'
  | 'insertion-sort'
  | 'merge-sort'
  | 'quick-sort'
  // 7. Trees
  | 'binary-tree'
  | 'binary-search-tree'
  | 'avl-tree'
  // 8. Graph
  | 'graph-bfs'
  | 'graph-dfs'
  // 9. Hashing
  | 'hash-chaining'
  | 'hash-linear-probing';

export interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
  space: string;
}

export interface AlgorithmMetadata {
  id: AlgorithmId;
  moduleId: ModuleId;
  title: string;
  shortName: string;
  subtitle: string;
  definition: string;
  workingConcept: string;
  stepByStepGuide: string[];
  pseudocode: string[];
  complexity: ComplexityInfo;
  applications: string[];
}

export interface ModuleInfo {
  id: ModuleId;
  name: string;
  shortDesc: string;
  categoryLabel: string;
  defaultAlgorithmId: AlgorithmId;
}

export type ElementHighlightState =
  | 'default'
  | 'comparing'
  | 'swapping'
  | 'pivot'
  | 'sorted'
  | 'found'
  | 'active'
  | 'shifted'
  | 'deleted'
  | 'visiting'
  | 'visited'
  | 'rotating';

export interface StepBase {
  stepIndex: number;
  activeLine: number;
  operation: string;
  explanation: string;
  finalOutput?: string;
}

export interface ArrayStep extends StepBase {
  kind: 'array';
  items: number[];
  highlights: Record<number, ElementHighlightState>;
  pointers: Record<number, string>;
}

export interface LinkedNodeSnapshot {
  id: string;
  value: number;
  state: ElementHighlightState;
  pointerLabel?: string;
}

export interface LinkedListStep extends StepBase {
  kind: 'linked-list';
  variant: 'singly' | 'doubly' | 'circular';
  nodes: LinkedNodeSnapshot[];
  traversalOrder?: number[];
}

export interface StackItemSnapshot {
  id: string;
  value: number;
  state: ElementHighlightState;
}

export interface StackStep extends StepBase {
  kind: 'stack';
  implementation: 'array' | 'linked-list';
  items: StackItemSnapshot[]; // bottom -> top
  capacity: number;
}

export interface QueueItemSnapshot {
  id: string;
  value: number;
  priority?: number;
  state: ElementHighlightState;
  slotIndex: number;
}

export interface QueueStep extends StepBase {
  kind: 'queue';
  variant: 'simple' | 'circular' | 'priority' | 'deque';
  items: QueueItemSnapshot[];
  slots?: (number | null)[]; // used for circular queue fixed ring
  frontIndex: number;
  rearIndex: number;
  capacity: number;
}

export interface SearchSortStep extends StepBase {
  kind: 'search-sort';
  items: number[];
  highlights: Record<number, ElementHighlightState>;
  pointers: Record<number, string>;
  comparisons: number;
  swaps: number;
}

export interface TreeNodeVisual {
  id: string;
  value: number;
  x: number; // normalized 0..1000
  y: number; // normalized 0..520
  height: number;
  balanceFactor: number;
  state: ElementHighlightState;
  parentId: string | null;
}

export interface TreeEdgeVisual {
  fromId: string;
  toId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  highlighted?: boolean;
}

export interface TreeStep extends StepBase {
  kind: 'tree';
  variant: 'binary' | 'bst' | 'avl';
  nodes: TreeNodeVisual[];
  edges: TreeEdgeVisual[];
  traversalResult: number[];
  rotationLabel?: string;
}

export interface GraphNodeVisual {
  id: string;
  label: string;
  x: number;
  y: number;
  state: ElementHighlightState;
  distance?: number;
}

export interface GraphEdgeVisual {
  from: string;
  to: string;
  highlighted?: boolean;
  inTree?: boolean;
}

export interface GraphStep extends StepBase {
  kind: 'graph';
  algorithm: 'bfs' | 'dfs';
  nodes: GraphNodeVisual[];
  edges: GraphEdgeVisual[];
  auxiliaryStructure: string[]; // Queue or Stack contents
  auxiliaryLabel: 'Queue (FIFO)' | 'Stack (LIFO)';
  visitedOrder: string[];
}

export interface HashSlotVisual {
  index: number;
  chain: { key: number; state: ElementHighlightState }[];
  state: ElementHighlightState;
}

export interface HashStep extends StepBase {
  kind: 'hashing';
  strategy: 'chaining' | 'linear-probing';
  tableSize: number;
  buckets: HashSlotVisual[];
  hashFormula?: string;
  collisions: number;
}

export type VisualizationStep =
  | ArrayStep
  | LinkedListStep
  | StackStep
  | QueueStep
  | SearchSortStep
  | TreeStep
  | GraphStep
  | HashStep;

export interface ValidationResult<T> {
  ok: true;
  value: T;
}

export interface ValidationError {
  ok: false;
  error: string;
}

export type ParseResult<T> = ValidationResult<T> | ValidationError;
