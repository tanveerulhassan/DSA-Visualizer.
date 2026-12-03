import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  generateArrayDeleteSteps,
  generateArrayInsertSteps,
  generateArraySearchSteps,
  generateArrayUpdateTraverseSteps,
} from '../algorithms/arrayEngine';
import {
  createEmptyHashState,
  generateGraphTraversalSteps,
  generateHashSteps,
  GRAPH_PRESETS,
  GraphTopology,
  parseCustomGraphEdges,
} from '../algorithms/graphHashingEngine';
import { generateLinkedListSteps } from '../algorithms/linkedListEngine';
import {
  generateBinarySearchSteps,
  generateBubbleSortSteps,
  generateInsertionSortSteps,
  generateLinearSearchSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
  generateSelectionSortSteps,
} from '../algorithms/searchingSortingEngine';
import { generateQueueSteps, generateStackSteps, QueueEntry } from '../algorithms/stackQueueEngine';
import { buildInitialTree, generateTreeSteps, TNode } from '../algorithms/treeEngine';
import { parseIndex, parseNumberArray, parseSingleNumber } from '../algorithms/validators';
import { ALGORITHMS, getAlgorithmsByModule, MODULES } from '../data/algorithmsCatalog';
import { AlgorithmId, ModuleId, VisualizationStep } from '../types/dsa';
import { ArrayVisualizer } from './visualizers/ArrayVisualizer';
import { GraphVisualizer } from './visualizers/GraphVisualizer';
import { HashTableVisualizer } from './visualizers/HashTableVisualizer';
import { LinkedListVisualizer } from './visualizers/LinkedListVisualizer';
import { SearchSortVisualizer } from './visualizers/SearchSortVisualizer';
import { QueueVisualizer, StackVisualizer } from './visualizers/StackQueueVisualizer';
import { TreeVisualizer } from './visualizers/TreeVisualizer';

interface VisualizerWorkspaceProps {
  moduleId: ModuleId;
  algorithmId: AlgorithmId;
  completedIds: AlgorithmId[];
  onToggleComplete: (id: AlgorithmId) => void;
  onSelectAlgorithm: (moduleId: ModuleId, algorithmId: AlgorithmId) => void;
}

const DEFAULT_ARRAY = [18, 42, 9, 64, 27, 51, 14];

export function VisualizerWorkspace({
  moduleId,
  algorithmId,
  completedIds,
  onToggleComplete,
  onSelectAlgorithm,
}: VisualizerWorkspaceProps) {
  const algoMeta = ALGORITHMS[algorithmId];
  const moduleMeta = MODULES.find((m) => m.id === moduleId)!;
  const moduleAlgos = useMemo(() => getAlgorithmsByModule(moduleId), [moduleId]);

  // Playback state
  const [steps, setSteps] = useState<VisualizationStep[]>([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [inputError, setInputError] = useState<string | null>(null);
  const [eduTab, setEduTab] = useState<'concept' | 'complexity' | 'applications'>('concept');

  // Module-specific interactive state
  const [arrayInput, setArrayInput] = useState('18, 42, 9, 64, 27, 51, 14');
  const [valueInput, setValueInput] = useState('35');
  const [indexInput, setIndexInput] = useState('2');
  const [priorityInput, setPriorityInput] = useState('1');

  const [linkedValues, setLinkedValues] = useState<number[]>([12, 24, 36, 48]);
  const [stackValues, setStackValues] = useState<number[]>([10, 25, 40]);
  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>([
    { value: 15, priority: 2 },
    { value: 30, priority: 4 },
    { value: 45, priority: 1 },
  ]);

  const [treeVariantRoot, setTreeVariantRoot] = useState<TNode | null>(() =>
    buildInitialTree('avl', [30, 15, 45, 10, 22, 55])
  );

  const [graphTopology, setGraphTopology] = useState<GraphTopology>(GRAPH_PRESETS[0]);
  const [graphStartNode, setGraphStartNode] = useState<string>('A');
  const [customEdgesInput, setCustomEdgesInput] = useState('A-B, A-C, B-D, C-E, D-E');

  const [hashTableSize, setHashTableSize] = useState<number>(7);
  const [hashBuckets, setHashBuckets] = useState<(number | null)[][]>(() => {
    let b = createEmptyHashState(7);
    for (const k of [12, 19, 5, 26]) {
      b = generateHashSteps('chaining', b, { type: 'insert', key: k }).nextBuckets;
    }
    return b;
  });

  // Initialize deterministic steps whenever algorithmId changes
  useEffect(() => {
    setIsPlaying(false);
    setInputError(null);
    setCurrentStepIdx(0);

    if (algorithmId === 'array-insert') {
      setSteps(generateArrayInsertSteps([18, 42, 9, 64, 27], 2, 35));
      setArrayInput('18, 42, 9, 64, 27');
      setIndexInput('2');
      setValueInput('35');
    } else if (algorithmId === 'array-delete') {
      setSteps(generateArrayDeleteSteps([18, 42, 9, 64, 27], 2));
      setArrayInput('18, 42, 9, 64, 27');
      setIndexInput('2');
    } else if (algorithmId === 'array-search') {
      setSteps(generateArraySearchSteps([18, 42, 9, 64, 27], 64));
      setArrayInput('18, 42, 9, 64, 27');
      setValueInput('64');
    } else if (algorithmId === 'array-update') {
      setSteps(generateArrayUpdateTraverseSteps([18, 42, 9, 64, 27], 1, 99));
      setArrayInput('18, 42, 9, 64, 27');
      setIndexInput('1');
      setValueInput('99');
    } else if (
      algorithmId === 'singly-linked-list' ||
      algorithmId === 'doubly-linked-list' ||
      algorithmId === 'circular-linked-list'
    ) {
      const variant =
        algorithmId === 'singly-linked-list'
          ? 'singly'
          : algorithmId === 'doubly-linked-list'
          ? 'doubly'
          : 'circular';
      const init = [12, 24, 36, 48];
      setLinkedValues(init);
      const res = generateLinkedListSteps(variant, init, { type: 'traverse' });
      setSteps(res.steps);
    } else if (algorithmId === 'stack-array' || algorithmId === 'stack-linked-list') {
      const impl = algorithmId === 'stack-array' ? 'array' : 'linked-list';
      const init = [10, 25, 40];
      setStackValues(init);
      const res = generateStackSteps(impl, init, { type: 'push', value: 55 });
      setStackValues(res.nextItems);
      setSteps(res.steps);
      setValueInput('70');
    } else if (
      algorithmId === 'simple-queue' ||
      algorithmId === 'circular-queue' ||
      algorithmId === 'priority-queue' ||
      algorithmId === 'deque'
    ) {
      const variant =
        algorithmId === 'simple-queue'
          ? 'simple'
          : algorithmId === 'circular-queue'
          ? 'circular'
          : algorithmId === 'priority-queue'
          ? 'priority'
          : 'deque';
      const init: QueueEntry[] =
        variant === 'priority'
          ? [
              { value: 50, priority: 1 },
              { value: 15, priority: 2 },
              { value: 30, priority: 4 },
            ]
          : [
              { value: 15, priority: 2 },
              { value: 30, priority: 3 },
              { value: 45, priority: 1 },
            ];
      const res = generateQueueSteps(variant, init, { type: 'enqueue', value: 60, priority: 2 });
      setQueueEntries(res.nextItems);
      setSteps(res.steps);
      setValueInput('75');
    } else if (algorithmId === 'linear-search') {
      setArrayInput('23, 8, 45, 16, 42, 11, 64');
      setValueInput('42');
      setSteps(generateLinearSearchSteps([23, 8, 45, 16, 42, 11, 64], 42));
    } else if (algorithmId === 'binary-search') {
      setArrayInput('8, 14, 23, 35, 42, 56, 71, 88');
      setValueInput('42');
      setSteps(generateBinarySearchSteps([8, 14, 23, 35, 42, 56, 71, 88], 42));
    } else if (algorithmId === 'bubble-sort') {
      setArrayInput('48, 19, 64, 12, 37, 55, 24');
      setSteps(generateBubbleSortSteps([48, 19, 64, 12, 37, 55, 24]));
    } else if (algorithmId === 'selection-sort') {
      setArrayInput('48, 19, 64, 12, 37, 55, 24');
      setSteps(generateSelectionSortSteps([48, 19, 64, 12, 37, 55, 24]));
    } else if (algorithmId === 'insertion-sort') {
      setArrayInput('48, 19, 64, 12, 37, 55, 24');
      setSteps(generateInsertionSortSteps([48, 19, 64, 12, 37, 55, 24]));
    } else if (algorithmId === 'merge-sort') {
      setArrayInput('48, 19, 64, 12, 37, 55, 24');
      setSteps(generateMergeSortSteps([48, 19, 64, 12, 37, 55, 24]));
    } else if (algorithmId === 'quick-sort') {
      setArrayInput('48, 19, 64, 12, 37, 55, 24');
      setSteps(generateQuickSortSteps([48, 19, 64, 12, 37, 55, 24]));
    } else if (
      algorithmId === 'binary-tree' ||
      algorithmId === 'binary-search-tree' ||
      algorithmId === 'avl-tree'
    ) {
      const variant =
        algorithmId === 'binary-tree'
          ? 'binary'
          : algorithmId === 'binary-search-tree'
          ? 'bst'
          : 'avl';
      const initRoot = buildInitialTree(variant, [40, 20, 60, 10, 30, 50]);
      setTreeVariantRoot(initRoot);
      const res = generateTreeSteps(variant, initRoot, { type: 'traverse', mode: 'inorder' });
      setSteps(res.steps);
      setValueInput('25');
    } else if (algorithmId === 'graph-bfs' || algorithmId === 'graph-dfs') {
      const algo = algorithmId === 'graph-bfs' ? 'bfs' : 'dfs';
      setSteps(generateGraphTraversalSteps(graphTopology, algo, graphStartNode));
    } else if (algorithmId === 'hash-chaining' || algorithmId === 'hash-linear-probing') {
      const strategy = algorithmId === 'hash-chaining' ? 'chaining' : 'linear-probing';
      let b = createEmptyHashState(hashTableSize);
      for (const k of [12, 19, 5]) {
        b = generateHashSteps(strategy, b, { type: 'insert', key: k }).nextBuckets;
      }
      const res = generateHashSteps(strategy, b, { type: 'insert', key: 26 });
      setHashBuckets(res.nextBuckets);
      setSteps(res.steps);
      setValueInput('33');
    }
  }, [algorithmId]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    if (currentStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const delayMs = Math.round(700 / speedMultiplier);
    const timer = window.setTimeout(() => {
      setCurrentStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStepIdx, steps.length, speedMultiplier]);

  const currentStep = steps[currentStepIdx];
  const isCompleted = completedIds.includes(algorithmId);

  const playSteps = (newSteps: VisualizationStep[], autoPlay = true) => {
    setSteps(newSteps);
    setCurrentStepIdx(0);
    setIsPlaying(autoPlay && newSteps.length > 1);
  };

  // =========================================================================
  // Operation Handlers per Module (all with strict input validation)
  // =========================================================================

  const handleRunArray = () => {
    setInputError(null);
    const parsedArr = parseNumberArray(arrayInput, { minLen: 1, maxLen: 12 });
    if (!parsedArr.ok) {
      setInputError(parsedArr.error);
      return;
    }
    const arr = parsedArr.value;

    if (algorithmId === 'array-insert') {
      const idxRes = parseIndex(indexInput, 0, arr.length);
      if (!idxRes.ok) return setInputError(idxRes.error);
      const valRes = parseSingleNumber(valueInput, 'Value');
      if (!valRes.ok) return setInputError(valRes.error);
      playSteps(generateArrayInsertSteps(arr, idxRes.value, valRes.value));
    } else if (algorithmId === 'array-delete') {
      const idxRes = parseIndex(indexInput, 0, arr.length - 1);
      if (!idxRes.ok) return setInputError(idxRes.error);
      playSteps(generateArrayDeleteSteps(arr, idxRes.value));
    } else if (algorithmId === 'array-search') {
      const valRes = parseSingleNumber(valueInput, 'Target');
      if (!valRes.ok) return setInputError(valRes.error);
      playSteps(generateArraySearchSteps(arr, valRes.value));
    } else if (algorithmId === 'array-update') {
      const idxRes = parseIndex(indexInput, 0, arr.length - 1);
      if (!idxRes.ok) return setInputError(idxRes.error);
      const valRes = parseSingleNumber(valueInput, 'New value');
      if (!valRes.ok) return setInputError(valRes.error);
      playSteps(generateArrayUpdateTraverseSteps(arr, idxRes.value, valRes.value));
    }
  };

  const handleLinkedOp = (
    opType: 'insert-head' | 'insert-tail' | 'insert-at' | 'delete-at' | 'search' | 'traverse'
  ) => {
    setInputError(null);
    const variant =
      algorithmId === 'singly-linked-list'
        ? 'singly'
        : algorithmId === 'doubly-linked-list'
        ? 'doubly'
        : 'circular';

    if (opType === 'traverse') {
      const res = generateLinkedListSteps(variant, linkedValues, { type: 'traverse' });
      playSteps(res.steps);
      return;
    }
    if (opType === 'delete-at') {
      if (linkedValues.length === 0) {
        setInputError('List is empty. Insert a node before deleting.');
        return;
      }
      const idxRes = parseIndex(indexInput, 0, linkedValues.length - 1);
      if (!idxRes.ok) return setInputError(idxRes.error);
      const res = generateLinkedListSteps(variant, linkedValues, {
        type: 'delete-at',
        index: idxRes.value,
      });
      setLinkedValues(res.nextValues);
      playSteps(res.steps);
      return;
    }

    const valRes = parseSingleNumber(valueInput, 'Node value');
    if (!valRes.ok) return setInputError(valRes.error);

    if (opType === 'insert-at') {
      if (linkedValues.length >= 10) {
        setInputError('Maximum 10 nodes allowed in visual linked list.');
        return;
      }
      const idxRes = parseIndex(indexInput, 0, linkedValues.length);
      if (!idxRes.ok) return setInputError(idxRes.error);
      const res = generateLinkedListSteps(variant, linkedValues, {
        type: 'insert-at',
        index: idxRes.value,
        value: valRes.value,
      });
      setLinkedValues(res.nextValues);
      playSteps(res.steps);
      return;
    }

    if ((opType === 'insert-head' || opType === 'insert-tail') && linkedValues.length >= 10) {
      setInputError('Maximum 10 nodes allowed in visual linked list.');
      return;
    }

    const res = generateLinkedListSteps(variant, linkedValues, {
      type: opType,
      value: valRes.value,
    });
    setLinkedValues(res.nextValues);
    playSteps(res.steps);
  };

  const handleStackOp = (opType: 'push' | 'pop' | 'peek') => {
    setInputError(null);
    const impl = algorithmId === 'stack-array' ? 'array' : 'linked-list';
    if (opType === 'push') {
      const valRes = parseSingleNumber(valueInput, 'Value');
      if (!valRes.ok) return setInputError(valRes.error);
      const res = generateStackSteps(impl, stackValues, { type: 'push', value: valRes.value });
      setStackValues(res.nextItems);
      playSteps(res.steps);
      return;
    }
    const res = generateStackSteps(impl, stackValues, { type: opType });
    setStackValues(res.nextItems);
    playSteps(res.steps);
  };

  const handleQueueOp = (opType: 'enqueue' | 'dequeue' | 'peek' | 'push-front' | 'pop-rear') => {
    setInputError(null);
    const variant =
      algorithmId === 'simple-queue'
        ? 'simple'
        : algorithmId === 'circular-queue'
        ? 'circular'
        : algorithmId === 'priority-queue'
        ? 'priority'
        : 'deque';

    if (opType === 'enqueue' || opType === 'push-front') {
      const valRes = parseSingleNumber(valueInput, 'Value');
      if (!valRes.ok) return setInputError(valRes.error);

      if (variant === 'priority') {
        const pRes = parseSingleNumber(priorityInput, 'Priority', { minVal: 1, maxVal: 9 });
        if (!pRes.ok) return setInputError(pRes.error);
        const res = generateQueueSteps(variant, queueEntries, {
          type: 'enqueue',
          value: valRes.value,
          priority: pRes.value,
        });
        setQueueEntries(res.nextItems);
        playSteps(res.steps);
        return;
      }

      if (variant !== 'circular' && queueEntries.length >= 9) {
        setInputError('Maximum 9 items in queue visualization.');
        return;
      }

      const res = generateQueueSteps(variant, queueEntries, {
        type: opType,
        value: valRes.value,
      });
      setQueueEntries(res.nextItems);
      playSteps(res.steps);
      return;
    }

    const res = generateQueueSteps(variant, queueEntries, { type: opType });
    setQueueEntries(res.nextItems);
    playSteps(res.steps);
  };

  const handleRunSearchOrSort = (overrideArray?: number[]) => {
    setInputError(null);
    let arr = overrideArray;
    if (!arr) {
      const parsed = parseNumberArray(arrayInput, { minLen: 2, maxLen: 16 });
      if (!parsed.ok) {
        setInputError(parsed.error);
        return;
      }
      arr = parsed.value;
    }

    if (algorithmId === 'linear-search' || algorithmId === 'binary-search') {
      const targetRes = parseSingleNumber(valueInput, 'Search target');
      if (!targetRes.ok) return setInputError(targetRes.error);
      if (algorithmId === 'linear-search') {
        playSteps(generateLinearSearchSteps(arr, targetRes.value));
      } else {
        const sorted = [...arr].sort((a, b) => a - b);
        setArrayInput(sorted.join(', '));
        playSteps(generateBinarySearchSteps(sorted, targetRes.value));
      }
      return;
    }

    if (algorithmId === 'bubble-sort') playSteps(generateBubbleSortSteps(arr));
    else if (algorithmId === 'selection-sort') playSteps(generateSelectionSortSteps(arr));
    else if (algorithmId === 'insertion-sort') playSteps(generateInsertionSortSteps(arr));
    else if (algorithmId === 'merge-sort') playSteps(generateMergeSortSteps(arr));
    else if (algorithmId === 'quick-sort') playSteps(generateQuickSortSteps(arr));
  };

  const handleTreeOp = (
    op:
      | { type: 'insert' | 'delete' | 'search' }
      | { type: 'traverse'; mode: 'inorder' | 'preorder' | 'postorder' }
  ) => {
    setInputError(null);
    const variant =
      algorithmId === 'binary-tree'
        ? 'binary'
        : algorithmId === 'binary-search-tree'
        ? 'bst'
        : 'avl';

    if (op.type === 'traverse') {
      const res = generateTreeSteps(variant, treeVariantRoot, {
        type: 'traverse',
        mode: op.mode,
      });
      playSteps(res.steps);
      return;
    }

    const valRes = parseSingleNumber(valueInput, 'Node value');
    if (!valRes.ok) return setInputError(valRes.error);

    const res = generateTreeSteps(variant, treeVariantRoot, {
      type: op.type,
      value: valRes.value,
    });
    setTreeVariantRoot(res.nextRoot);
    playSteps(res.steps);
  };

  const handleAvlRotationDemo = () => {
    setInputError(null);
    const base = buildInitialTree('avl', [30, 20]);
    const res = generateTreeSteps('avl', base, { type: 'insert', value: 10 });
    setTreeVariantRoot(res.nextRoot);
    setValueInput('10');
    playSteps(res.steps);
  };

  const handleGraphRun = (topo = graphTopology, start = graphStartNode) => {
    setInputError(null);
    const algo = algorithmId === 'graph-bfs' ? 'bfs' : 'dfs';
    playSteps(generateGraphTraversalSteps(topo, algo, start));
  };

  const handleBuildCustomGraph = () => {
    setInputError(null);
    const parsed = parseCustomGraphEdges(customEdgesInput);
    if (!parsed.ok) {
      setInputError(parsed.error);
      return;
    }
    const start = parsed.value.nodes[0]?.id ?? 'A';
    setGraphTopology(parsed.value);
    setGraphStartNode(start);
    handleGraphRun(parsed.value, start);
  };

  const handleHashOp = (opType: 'insert' | 'search' | 'delete') => {
    setInputError(null);
    const strategy = algorithmId === 'hash-chaining' ? 'chaining' : 'linear-probing';
    const keyRes = parseSingleNumber(valueInput, 'Key', { minVal: 0, maxVal: 999 });
    if (!keyRes.ok) return setInputError(keyRes.error);
    const res = generateHashSteps(strategy, hashBuckets, { type: opType, key: keyRes.value });
    setHashBuckets(res.nextBuckets);
    playSteps(res.steps);
  };

  const handleHashTableResize = (newSize: number) => {
    setInputError(null);
    const strategy = algorithmId === 'hash-chaining' ? 'chaining' : 'linear-probing';
    setHashTableSize(newSize);
    let b = createEmptyHashState(newSize);
    for (const k of [12, 19, 5]) {
      b = generateHashSteps(strategy, b, { type: 'insert', key: k }).nextBuckets;
    }
    const res = generateHashSteps(strategy, b, { type: 'insert', key: 26 });
    setHashBuckets(res.nextBuckets);
    playSteps(res.steps, false);
  };

  const randomizeArray = () => {
    const len = 7;
    const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 85) + 8);
    if (algorithmId === 'binary-search') arr.sort((a, b) => a - b);
    setArrayInput(arr.join(', '));
    if (moduleId === 'searching' || moduleId === 'sorting') {
      handleRunSearchOrSort(arr);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header: Breadcrumb + Completion Toggle + Module Algorithm Tabs */}
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-slate-400">
              {moduleMeta.name} · {moduleMeta.categoryLabel} · {algoMeta.complexity.average} avg
            </div>
            <h1 className="text-2xl font-display font-bold text-white mt-1">
              {algoMeta.title}
            </h1>
            <p className="text-sm text-slate-400 mt-1">{algoMeta.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(algorithmId)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 hover:bg-emerald-500/30'
                : 'bg-slate-800/80 text-slate-200 border border-slate-700 hover:border-indigo-500/60'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed' : 'Mark as Completed'}
          </button>
        </div>

        {/* Sub-algorithm segmented tabs inside module */}
        {moduleAlgos.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0B1124] border border-slate-800/90 rounded-lg w-fit">
            {moduleAlgos.map((a) => {
              const active = a.id === algorithmId;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onSelectAlgorithm(moduleId, a.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {a.shortName}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Two-Zone Sandbox Layout (Stage + Controls vs Code & Concept Deck) */}
      <div className="grid xl:grid-cols-12 gap-6 items-start">
        {/* Left/Main Zone: Interactive Stage + Playback + Custom Inputs */}
        <div className="xl:col-span-8 space-y-5">
          {/* Interactive Visualization Canvas */}
          <div
            data-testid="visualization-stage"
            className="rounded-xl bg-[#0D1428] border border-slate-800/90 overflow-hidden"
          >
            {currentStep?.kind === 'array' && <ArrayVisualizer step={currentStep} />}
            {currentStep?.kind === 'linked-list' && <LinkedListVisualizer step={currentStep} />}
            {currentStep?.kind === 'stack' && <StackVisualizer step={currentStep} />}
            {currentStep?.kind === 'queue' && <QueueVisualizer step={currentStep} />}
            {currentStep?.kind === 'search-sort' && <SearchSortVisualizer step={currentStep} />}
            {currentStep?.kind === 'tree' && <TreeVisualizer step={currentStep} />}
            {currentStep?.kind === 'graph' && (
              <GraphVisualizer
                step={currentStep}
                startNode={graphStartNode}
                onSelectStartNode={(id) => {
                  setGraphStartNode(id);
                  handleGraphRun(graphTopology, id);
                }}
              />
            )}
            {currentStep?.kind === 'hashing' && <HashTableVisualizer step={currentStep} />}
          </div>

          {/* Playback Control Deck */}
          <div className="p-4 rounded-xl bg-[#0D1428] border border-slate-800/90 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentStepIdx((prev) => Math.max(0, prev - 1));
                }}
                disabled={currentStepIdx === 0}
                aria-label="Step Backward"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 text-slate-200 hover:border-indigo-500/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <SkipBack className="w-3.5 h-3.5" />
                Back
              </button>

              {isPlaying ? (
                <button
                  type="button"
                  onClick={() => setIsPlaying(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer whitespace-nowrap"
                >
                  <Pause className="w-3.5 h-3.5" />
                  Pause
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (currentStepIdx >= steps.length - 1) setCurrentStepIdx(0);
                    setIsPlaying(true);
                  }}
                  disabled={steps.length <= 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  Play
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
                }}
                disabled={currentStepIdx >= steps.length - 1}
                aria-label="Step Forward"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 text-slate-200 hover:border-indigo-500/60 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                Step Forward
                <SkipForward className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setCurrentStepIdx(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="speed-slider"
                  className="text-xs font-medium text-slate-300 whitespace-nowrap tabular-nums"
                >
                  Speed: {speedMultiplier.toFixed(2).replace(/\.00$/, '.0')}x
                </label>
                <input
                  id="speed-slider"
                  type="range"
                  min={0.25}
                  max={4}
                  step={0.25}
                  value={speedMultiplier}
                  onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                  className="w-24 accent-indigo-500 cursor-pointer"
                />
              </div>

              <span className="text-xs font-mono text-slate-400 tabular-nums whitespace-nowrap">
                Step {Math.min(currentStepIdx + 1, Math.max(1, steps.length))} / {Math.max(1, steps.length)}
              </span>
            </div>
          </div>

          {/* Custom Input & Operation Controls */}
          <div className="p-5 rounded-xl bg-[#0D1428] border border-slate-800/90 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-display font-semibold text-white">
                Custom Data & Operations
              </h2>
              <span className="text-xs text-slate-400">
                Modify values below and run any operation
              </span>
            </div>

            {inputError && (
              <div
                role="alert"
                className="px-4 py-2.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs font-medium text-rose-200"
              >
                {inputError}
              </div>
            )}

            {/* ARRAY CONTROLS */}
            {moduleId === 'array' && (
              <div className="grid sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-5">
                  <label htmlFor="arr-input" className="block text-xs text-slate-400 mb-1">
                    Array Elements (comma separated)
                  </label>
                  <input
                    id="arr-input"
                    type="text"
                    value={arrayInput}
                    onChange={(e) => setArrayInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                {algorithmId !== 'array-search' && (
                  <div className="sm:col-span-2">
                    <label htmlFor="idx-input" className="block text-xs text-slate-400 mb-1">
                      Index
                    </label>
                    <input
                      id="idx-input"
                      type="text"
                      value={indexInput}
                      onChange={(e) => setIndexInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                )}
                {algorithmId !== 'array-delete' && (
                  <div className="sm:col-span-2">
                    <label htmlFor="val-input" className="block text-xs text-slate-400 mb-1">
                      {algorithmId === 'array-search' ? 'Target' : 'Value'}
                    </label>
                    <input
                      id="val-input"
                      type="text"
                      value={valueInput}
                      onChange={(e) => setValueInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                )}
                <div className="sm:col-span-3 flex gap-2">
                  <button
                    type="button"
                    onClick={handleRunArray}
                    className="flex-1 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer whitespace-nowrap"
                  >
                    Run Operation
                  </button>
                  <button
                    type="button"
                    onClick={randomizeArray}
                    aria-label="Generate sample array"
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* LINKED LIST CONTROLS */}
            {moduleId === 'linked-list' && (
              <div className="space-y-3">
                <div className="grid sm:grid-cols-6 gap-3 items-end">
                  <div className="sm:col-span-2">
                    <label htmlFor="ll-val" className="block text-xs text-slate-400 mb-1">
                      Node Value
                    </label>
                    <input
                      id="ll-val"
                      type="text"
                      value={valueInput}
                      onChange={(e) => setValueInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="ll-idx" className="block text-xs text-slate-400 mb-1">
                      Position Index
                    </label>
                    <input
                      id="ll-idx"
                      type="text"
                      value={indexInput}
                      onChange={(e) => setIndexInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={() => {
                        setLinkedValues([12, 24, 36, 48]);
                        setInputError(null);
                      }}
                      className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                    >
                      Reset Sample List
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleLinkedOp('insert-head')}
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                  >
                    Insert Head
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkedOp('insert-tail')}
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                  >
                    Insert Tail
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkedOp('insert-at')}
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                  >
                    Insert At Index
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkedOp('delete-at')}
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 cursor-pointer"
                  >
                    Delete At Index
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkedOp('search')}
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                  >
                    Search Value
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkedOp('traverse')}
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-200 cursor-pointer"
                  >
                    Traverse List
                  </button>
                </div>
              </div>
            )}

            {/* STACK CONTROLS */}
            {moduleId === 'stack' && (
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-36">
                  <label htmlFor="stack-val" className="block text-xs text-slate-400 mb-1">
                    Push Value
                  </label>
                  <input
                    id="stack-val"
                    type="text"
                    value={valueInput}
                    onChange={(e) => setValueInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleStackOp('push')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                >
                  Push
                </button>
                <button
                  type="button"
                  onClick={() => handleStackOp('pop')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 cursor-pointer"
                >
                  Pop
                </button>
                <button
                  type="button"
                  onClick={() => handleStackOp('peek')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                >
                  Peek TOP
                </button>
              </div>
            )}

            {/* QUEUE CONTROLS */}
            {moduleId === 'queue' && (
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-32">
                  <label htmlFor="q-val" className="block text-xs text-slate-400 mb-1">
                    Value
                  </label>
                  <input
                    id="q-val"
                    type="text"
                    value={valueInput}
                    onChange={(e) => setValueInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                {algorithmId === 'priority-queue' && (
                  <div className="w-28">
                    <label htmlFor="q-prio" className="block text-xs text-slate-400 mb-1">
                      Priority (1-9)
                    </label>
                    <input
                      id="q-prio"
                      type="text"
                      value={priorityInput}
                      onChange={(e) => setPriorityInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => handleQueueOp('enqueue')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                >
                  {algorithmId === 'deque' ? 'Push Rear' : 'Enqueue'}
                </button>
                {algorithmId === 'deque' && (
                  <button
                    type="button"
                    onClick={() => handleQueueOp('push-front')}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600/80 hover:bg-indigo-500 text-white cursor-pointer"
                  >
                    Push Front
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleQueueOp('dequeue')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 cursor-pointer"
                >
                  {algorithmId === 'deque' ? 'Pop Front' : 'Dequeue'}
                </button>
                {algorithmId === 'deque' && (
                  <button
                    type="button"
                    onClick={() => handleQueueOp('pop-rear')}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 cursor-pointer"
                  >
                    Pop Rear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleQueueOp('peek')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                >
                  Peek Front
                </button>
              </div>
            )}

            {/* SEARCHING & SORTING CONTROLS */}
            {(moduleId === 'searching' || moduleId === 'sorting') && (
              <div className="space-y-3">
                <div className="grid sm:grid-cols-12 gap-3 items-end">
                  <div className={moduleId === 'searching' ? 'sm:col-span-6' : 'sm:col-span-8'}>
                    <label htmlFor="ss-arr" className="block text-xs text-slate-400 mb-1">
                      Input Numbers (comma or space separated, 2–16 items)
                    </label>
                    <input
                      id="ss-arr"
                      type="text"
                      value={arrayInput}
                      onChange={(e) => setArrayInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  {moduleId === 'searching' && (
                    <div className="sm:col-span-2">
                      <label htmlFor="ss-target" className="block text-xs text-slate-400 mb-1">
                        Target
                      </label>
                      <input
                        id="ss-target"
                        type="text"
                        value={valueInput}
                        onChange={(e) => setValueInput(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  )}
                  <div className="sm:col-span-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleRunSearchOrSort()}
                      className="flex-1 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer whitespace-nowrap"
                    >
                      {moduleId === 'searching' ? 'Run Search' : 'Run Sort'}
                    </button>
                    <button
                      type="button"
                      onClick={randomizeArray}
                      className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      Random
                    </button>
                  </div>
                </div>
                {moduleId === 'sorting' && (
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-slate-400">Presets:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setArrayInput(DEFAULT_ARRAY.join(', '));
                        handleRunSearchOrSort(DEFAULT_ARRAY);
                      }}
                      className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 cursor-pointer"
                    >
                      Default Sample
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const rev = [75, 62, 50, 39, 28, 17, 6];
                        setArrayInput(rev.join(', '));
                        handleRunSearchOrSort(rev);
                      }}
                      className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 cursor-pointer"
                    >
                      Reverse Sorted
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TREE CONTROLS */}
            {moduleId === 'trees' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-end gap-3">
                  <div className="w-32">
                    <label htmlFor="tree-val" className="block text-xs text-slate-400 mb-1">
                      Node Key
                    </label>
                    <input
                      id="tree-val"
                      type="text"
                      value={valueInput}
                      onChange={(e) => setValueInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTreeOp({ type: 'insert' })}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                  >
                    Insert Node
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTreeOp({ type: 'delete' })}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 cursor-pointer"
                  >
                    Delete Node
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTreeOp({ type: 'search' })}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                  >
                    Search Node
                  </button>
                  {algorithmId === 'avl-tree' && (
                    <button
                      type="button"
                      onClick={handleAvlRotationDemo}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-fuchsia-600/25 hover:bg-fuchsia-600/35 border border-fuchsia-500/40 text-fuchsia-200 cursor-pointer"
                    >
                      Trigger LL Rotation Demo
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/70">
                  <span className="text-xs text-slate-400">Traversals:</span>
                  <button
                    type="button"
                    onClick={() => handleTreeOp({ type: 'traverse', mode: 'inorder' })}
                    className="px-3 py-1.5 rounded-md text-xs font-medium bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-200 cursor-pointer"
                  >
                    Inorder
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTreeOp({ type: 'traverse', mode: 'preorder' })}
                    className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    Preorder
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTreeOp({ type: 'traverse', mode: 'postorder' })}
                    className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  >
                    Postorder
                  </button>
                </div>
              </div>
            )}

            {/* GRAPH CONTROLS */}
            {moduleId === 'graph' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-end gap-3">
                  <div>
                    <label htmlFor="graph-preset" className="block text-xs text-slate-400 mb-1">
                      Graph Preset
                    </label>
                    <select
                      id="graph-preset"
                      value={graphTopology.id}
                      onChange={(e) => {
                        const found = GRAPH_PRESETS.find((p) => p.id === e.target.value);
                        if (found) {
                          setGraphTopology(found);
                          setGraphStartNode(found.nodes[0].id);
                          handleGraphRun(found, found.nodes[0].id);
                        }
                      }}
                      className="px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      {GRAPH_PRESETS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                      {graphTopology.id === 'custom' && (
                        <option value="custom">Custom Graph</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="graph-start" className="block text-xs text-slate-400 mb-1">
                      Start Vertex
                    </label>
                    <select
                      id="graph-start"
                      value={graphStartNode}
                      onChange={(e) => {
                        setGraphStartNode(e.target.value);
                        handleGraphRun(graphTopology, e.target.value);
                      }}
                      className="px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"
                    >
                      {graphTopology.nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleGraphRun()}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                  >
                    Run {algorithmId === 'graph-bfs' ? 'BFS' : 'DFS'}
                  </button>
                </div>

                <div className="grid sm:grid-cols-12 gap-3 items-end pt-2 border-t border-slate-800/70">
                  <div className="sm:col-span-9">
                    <label htmlFor="custom-edges" className="block text-xs text-slate-400 mb-1">
                      Custom Undirected Edges (e.g. A-B, A-C, B-D)
                    </label>
                    <input
                      id="custom-edges"
                      type="text"
                      value={customEdgesInput}
                      onChange={(e) => setCustomEdgesInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="button"
                      onClick={handleBuildCustomGraph}
                      className="w-full px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                    >
                      Build Custom Graph
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* HASHING CONTROLS */}
            {moduleId === 'hashing' && (
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-28">
                  <label htmlFor="hash-key" className="block text-xs text-slate-400 mb-1">
                    Integer Key
                  </label>
                  <input
                    id="hash-key"
                    type="text"
                    value={valueInput}
                    onChange={(e) => setValueInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="hash-size" className="block text-xs text-slate-400 mb-1">
                    Buckets (m)
                  </label>
                  <select
                    id="hash-size"
                    value={hashTableSize}
                    onChange={(e) => handleHashTableResize(Number(e.target.value))}
                    className="px-3 py-2 rounded-lg bg-[#090E1E] border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value={5}>5</option>
                    <option value={7}>7</option>
                    <option value={11}>11</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => handleHashOp('insert')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                >
                  Insert Key
                </button>
                <button
                  type="button"
                  onClick={() => handleHashOp('search')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white cursor-pointer"
                >
                  Search Key
                </button>
                <button
                  type="button"
                  onClick={() => handleHashOp('delete')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 cursor-pointer"
                >
                  Delete Key
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Zone: Step Explanation, Pseudocode Trace, Complexity & Education */}
        <div className="xl:col-span-4 space-y-5">
          {/* Current Step Explanation & Final Output */}
          <div className="p-5 rounded-xl bg-[#0D1428] border border-slate-800/90 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-indigo-300">
                Current Operation
              </span>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                Step {currentStepIdx + 1}/{Math.max(1, steps.length)}
              </span>
            </div>
            <div className="text-base font-display font-semibold text-white">
              {currentStep?.operation ?? 'Ready'}
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {currentStep?.explanation ?? ''}
            </p>
            {currentStep?.finalOutput && (
              <div className="mt-2 p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs font-mono text-emerald-200">
                Final Output: {currentStep.finalOutput}
              </div>
            )}
          </div>

          {/* Live Pseudocode with Active Line Highlight */}
          <div className="rounded-xl bg-[#0B1022] border border-slate-800/90 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-800/80 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">
                Algorithm Pseudocode
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Line {(currentStep?.activeLine ?? 0) + 1}
              </span>
            </div>
            <pre className="p-3 text-[11.5px] font-mono leading-relaxed whitespace-pre-wrap break-words">
              {algoMeta.pseudocode.map((line, idx) => {
                const isActive = currentStep?.activeLine === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 px-2 py-1 rounded transition-colors ${
                      isActive
                        ? 'bg-indigo-600/30 text-white font-semibold'
                        : 'text-slate-400'
                    }`}
                  >
                    <span className="w-4 shrink-0 text-right text-slate-500 select-none tabular-nums">
                      {idx + 1}
                    </span>
                    <code className="whitespace-pre-wrap break-words">{line}</code>
                  </div>
                );
              })}
            </pre>
          </div>

          {/* Educational Reference Panel */}
          <div className="rounded-xl bg-[#0D1428] border border-slate-800/90 overflow-hidden">
            <div className="flex border-b border-slate-800/80 bg-[#0A1020]">
              {(
                [
                  { id: 'concept', label: 'Concept & Guide' },
                  { id: 'complexity', label: 'Complexity' },
                  { id: 'applications', label: 'Applications' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEduTab(tab.id)}
                  className={`flex-1 py-2.5 px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    eduTab === tab.id
                      ? 'text-white bg-[#0D1428] border-b-2 border-indigo-500'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-5 text-sm space-y-4">
              {eduTab === 'concept' && (
                <>
                  <div>
                    <h3 className="text-xs font-semibold text-indigo-300 mb-1">Definition</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{algoMeta.definition}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-indigo-300 mb-1">
                      Working Concept
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {algoMeta.workingConcept}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-indigo-300 mb-1.5">
                      Step-by-Step Breakdown
                    </h3>
                    <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside">
                      {algoMeta.stepByStepGuide.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ol>
                  </div>
                </>
              )}

              {eduTab === 'complexity' && (
                <div className="space-y-3">
                  <table className="w-full text-xs">
                    <tbody className="divide-y divide-slate-800/80">
                      <tr>
                        <td className="py-2.5 text-slate-400">Best Time Complexity</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-emerald-300 tabular-nums">
                          {algoMeta.complexity.best}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-slate-400">Average Time Complexity</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-sky-300 tabular-nums">
                          {algoMeta.complexity.average}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-slate-400">Worst Time Complexity</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-amber-300 tabular-nums">
                          {algoMeta.complexity.worst}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-slate-400">Space Complexity</td>
                        <td className="py-2.5 text-right font-mono font-semibold text-violet-300 tabular-nums">
                          {algoMeta.complexity.space}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {eduTab === 'applications' && (
                <ul className="space-y-2 text-xs text-slate-300">
                  {algoMeta.applications.map((app, idx) => (
                    <li
                      key={idx}
                      className="p-2.5 rounded-lg bg-[#090E1E] border border-slate-800/80 leading-relaxed"
                    >
                      {app}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
