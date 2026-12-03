import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNumberArray, parseSingleNumber, parseIndex } from './validators';
import {
  generateArrayInsertSteps,
  generateArrayDeleteSteps,
  generateArraySearchSteps,
  generateArrayUpdateTraverseSteps,
} from './arrayEngine';
import { generateLinkedListSteps } from './linkedListEngine';
import { generateStackSteps, generateQueueSteps } from './stackQueueEngine';
import {
  generateLinearSearchSteps,
  generateBinarySearchSteps,
  generateBubbleSortSteps,
  generateSelectionSortSteps,
  generateInsertionSortSteps,
  generateMergeSortSteps,
  generateQuickSortSteps,
} from './searchingSortingEngine';
import { buildInitialTree, generateTreeSteps, collectInorder } from './treeEngine';
import {
  GRAPH_PRESETS,
  parseCustomGraphEdges,
  generateGraphTraversalSteps,
  createEmptyHashState,
  generateHashSteps,
} from './graphHashingEngine';

test('validators reject invalid input and parse valid integers', () => {
  assert.equal(parseNumberArray('').ok, false);
  assert.equal(parseNumberArray('12, abc, 5').ok, false);
  const okArr = parseNumberArray('42, 17, -5, 8');
  assert.equal(okArr.ok, true);
  if (okArr.ok) assert.deepEqual(okArr.value, [42, 17, -5, 8]);

  assert.equal(parseSingleNumber('xyz').ok, false);
  const okNum = parseSingleNumber('99');
  assert.equal(okNum.ok, true);
  if (okNum.ok) assert.equal(okNum.value, 99);

  assert.equal(parseIndex('5', 0, 3).ok, false);
  assert.equal(parseIndex('2', 0, 3).ok, true);
});

test('array operations produce correct final states', () => {
  const ins = generateArrayInsertSteps([10, 20, 30], 1, 99);
  assert.deepEqual(ins[ins.length - 1].items, [10, 99, 20, 30]);

  const del = generateArrayDeleteSteps([10, 20, 30], 1);
  assert.deepEqual(del[del.length - 1].items, [10, 30]);

  const found = generateArraySearchSteps([10, 20, 30], 20);
  assert.match(found[found.length - 1].finalOutput ?? '', /index 1/);

  const upd = generateArrayUpdateTraverseSteps([5, 10, 15], 2, 50);
  assert.deepEqual(upd[upd.length - 1].items, [5, 10, 50]);
});

test('linked list supports singly, doubly, and circular insert/delete/search/traverse', () => {
  const s1 = generateLinkedListSteps('singly', [10, 20], { type: 'insert-head', value: 5 });
  assert.deepEqual(s1.nextValues, [5, 10, 20]);

  const d1 = generateLinkedListSteps('doubly', [5, 10, 20], { type: 'delete-at', index: 1 });
  assert.deepEqual(d1.nextValues, [5, 20]);

  const c1 = generateLinkedListSteps('circular', [1, 2, 3], { type: 'traverse' });
  assert.deepEqual(c1.steps[c1.steps.length - 1].traversalOrder, [1, 2, 3]);
});

test('stack and queue variants preserve LIFO/FIFO/priority invariants', () => {
  const stPush = generateStackSteps('array', [10, 20], { type: 'push', value: 30 });
  assert.deepEqual(stPush.nextItems, [10, 20, 30]);
  const stPop = generateStackSteps('linked-list', stPush.nextItems, { type: 'pop' });
  assert.deepEqual(stPop.nextItems, [10, 20]);

  const pq = generateQueueSteps(
    'priority',
    [
      { value: 100, priority: 3 },
      { value: 200, priority: 5 },
    ],
    { type: 'enqueue', value: 50, priority: 1 }
  );
  assert.deepEqual(
    pq.nextItems.map((x) => x.value),
    [50, 100, 200]
  );

  const dq = generateQueueSteps('deque', [{ value: 10, priority: 1 }], {
    type: 'push-front',
    value: 5,
  });
  assert.deepEqual(
    dq.nextItems.map((x) => x.value),
    [5, 10]
  );
});

test('all 5 sorting algorithms sort arbitrary arrays accurately', () => {
  const unsorted = [64, 25, -12, 22, 11, 0, 90, 22];
  const expected = [...unsorted].sort((a, b) => a - b);

  for (const gen of [
    generateBubbleSortSteps,
    generateSelectionSortSteps,
    generateInsertionSortSteps,
    generateMergeSortSteps,
    generateQuickSortSteps,
  ]) {
    const steps = gen(unsorted);
    assert.deepEqual(steps[steps.length - 1].items, expected);
  }
});

test('linear and binary search find targets and report missing values', () => {
  const lin = generateLinearSearchSteps([8, 3, 19, 4], 19);
  assert.match(lin[lin.length - 1].finalOutput ?? '', /index 2/);

  const bin = generateBinarySearchSteps([40, 10, 30, 20, 50], 30);
  assert.match(bin[bin.length - 1].finalOutput ?? '', /index 2/);

  const miss = generateBinarySearchSteps([10, 20, 30], 99);
  assert.match(miss[miss.length - 1].finalOutput ?? '', /not found/);
});

test('AVL tree triggers rotations and keeps every node |BF| <= 1 and inorder sorted', () => {
  let root = buildInitialTree('avl', [30, 20]);
  const res = generateTreeSteps('avl', root, { type: 'insert', value: 10 });
  root = res.nextRoot;
  assert.ok(res.steps.some((s) => Boolean(s.rotationLabel)), 'Expected LL rotation step');
  assert.deepEqual(collectInorder(root), [10, 20, 30]);

  const finalNodes = res.steps[res.steps.length - 1].nodes;
  for (const n of finalNodes) {
    assert.ok(Math.abs(n.balanceFactor) <= 1, `Node ${n.value} violated AVL balance`);
  }

  const trav = generateTreeSteps('bst', buildInitialTree('bst', [20, 10, 30]), {
    type: 'traverse',
    mode: 'inorder',
  });
  assert.deepEqual(trav.steps[trav.steps.length - 1].traversalResult, [10, 20, 30]);
});

test('graph BFS/DFS and hash table collision strategies behave accurately', () => {
  const custom = parseCustomGraphEdges('A-B, A-C, B-D');
  assert.equal(custom.ok, true);
  if (custom.ok) {
    const bfs = generateGraphTraversalSteps(custom.value, 'bfs', 'A');
    assert.deepEqual(bfs[bfs.length - 1].visitedOrder, ['A', 'B', 'C', 'D']);

    const dfs = generateGraphTraversalSteps(GRAPH_PRESETS[0], 'dfs', 'A');
    assert.equal(dfs[dfs.length - 1].visitedOrder.length, 6);
  }

  let buckets = createEmptyHashState(5);
  const h1 = generateHashSteps('chaining', buckets, { type: 'insert', key: 12 });
  buckets = h1.nextBuckets;
  const h2 = generateHashSteps('chaining', buckets, { type: 'insert', key: 17 });
  buckets = h2.nextBuckets;
  assert.deepEqual(buckets[2], [12, 17]);

  let lpBuckets = createEmptyHashState(5);
  const lp1 = generateHashSteps('linear-probing', lpBuckets, { type: 'insert', key: 12 });
  lpBuckets = lp1.nextBuckets;
  const lp2 = generateHashSteps('linear-probing', lpBuckets, { type: 'insert', key: 17 });
  lpBuckets = lp2.nextBuckets;
  assert.deepEqual(lpBuckets[2], [12]);
  assert.deepEqual(lpBuckets[3], [17]);
});
