import { ElementHighlightState, TreeEdgeVisual, TreeNodeVisual, TreeStep } from '../types/dsa';

export interface TNode {
  id: string;
  value: number;
  left: TNode | null;
  right: TNode | null;
  height: number;
}

let treeUid = 1;
function makeNode(value: number): TNode {
  return { id: `tn-${treeUid++}-${value}`, value, left: null, right: null, height: 1 };
}

export function cloneTree(node: TNode | null): TNode | null {
  if (!node) return null;
  return {
    id: node.id,
    value: node.value,
    height: node.height,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

function getHeight(node: TNode | null): number {
  return node ? node.height : 0;
}

export function getBalanceFactor(node: TNode | null): number {
  return node ? getHeight(node.left) - getHeight(node.right) : 0;
}

function updateHeight(node: TNode): void {
  node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));
}

function rotateRight(y: TNode): TNode {
  const x = y.left!;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  updateHeight(y);
  updateHeight(x);
  return x;
}

function rotateLeft(x: TNode): TNode {
  const y = x.right!;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  updateHeight(x);
  updateHeight(y);
  return y;
}

export function layoutTree(
  root: TNode | null,
  highlights: Record<string, ElementHighlightState> = {},
  highlightedEdges: Set<string> = new Set()
): { nodes: TreeNodeVisual[]; edges: TreeEdgeVisual[] } {
  const nodes: TreeNodeVisual[] = [];
  const edges: TreeEdgeVisual[] = [];
  if (!root) return { nodes, edges };

  // Assign X via inorder rank and Y via depth, then normalize cleanly inside 960x480
  let xCounter = 0;
  const coords = new Map<string, { rank: number; depth: number; node: TNode; parentId: string | null }>();
  let maxDepth = 0;

  function assignRank(node: TNode | null, depth: number, parentId: string | null) {
    if (!node) return;
    maxDepth = Math.max(maxDepth, depth);
    assignRank(node.left, depth + 1, node.id);
    coords.set(node.id, { rank: xCounter++, depth, node, parentId });
    assignRank(node.right, depth + 1, node.id);
  }

  assignRank(root, 0, null);
  const totalNodes = Math.max(1, xCounter);

  const effectiveWidth = Math.min(900, Math.max(240, totalNodes * 115));
  const startX = (1000 - effectiveWidth) / 2;
  const padY = 55;
  const levelGap = maxDepth === 0 ? 0 : Math.min(95, 340 / maxDepth);

  coords.forEach(({ rank, depth, node, parentId }) => {
    const x = totalNodes === 1 ? 500 : startX + ((rank + 0.5) / totalNodes) * effectiveWidth;
    const y = padY + depth * levelGap;
    nodes.push({
      id: node.id,
      value: node.value,
      x,
      y,
      height: node.height,
      balanceFactor: getBalanceFactor(node),
      state: highlights[node.id] ?? 'default',
      parentId,
    });
  });

  const posMap = new Map(nodes.map((n) => [n.id, n]));
  nodes.forEach((n) => {
    if (n.parentId && posMap.has(n.parentId)) {
      const p = posMap.get(n.parentId)!;
      edges.push({
        fromId: p.id,
        toId: n.id,
        x1: p.x,
        y1: p.y,
        x2: n.x,
        y2: n.y,
        highlighted: highlightedEdges.has(`${p.id}->${n.id}`),
      });
    }
  });

  return { nodes, edges };
}

export function buildInitialTree(variant: 'binary' | 'bst' | 'avl', values: number[]): TNode | null {
  let root: TNode | null = null;
  for (const val of values) {
    if (variant === 'binary') {
      root = insertLevelOrderSync(root, val);
    } else if (variant === 'bst') {
      root = insertBstSync(root, val);
    } else {
      root = insertAvlSync(root, val);
    }
  }
  return root;
}

function insertLevelOrderSync(root: TNode | null, value: number): TNode {
  const created = makeNode(value);
  if (!root) return created;
  const queue: TNode[] = [root];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (!curr.left) {
      curr.left = created;
      recomputeHeights(root);
      return root;
    }
    queue.push(curr.left);
    if (!curr.right) {
      curr.right = created;
      recomputeHeights(root);
      return root;
    }
    queue.push(curr.right);
  }
  return root;
}

function recomputeHeights(node: TNode | null): number {
  if (!node) return 0;
  node.height = 1 + Math.max(recomputeHeights(node.left), recomputeHeights(node.right));
  return node.height;
}

function insertBstSync(node: TNode | null, value: number): TNode {
  if (!node) return makeNode(value);
  if (value < node.value) node.left = insertBstSync(node.left, value);
  else if (value > node.value) node.right = insertBstSync(node.right, value);
  updateHeight(node);
  return node;
}

function insertAvlSync(node: TNode | null, value: number): TNode {
  if (!node) return makeNode(value);
  if (value < node.value) node.left = insertAvlSync(node.left, value);
  else if (value > node.value) node.right = insertAvlSync(node.right, value);
  else return node;

  updateHeight(node);
  const bf = getBalanceFactor(node);
  if (bf > 1 && value < node.left!.value) return rotateRight(node);
  if (bf < -1 && value > node.right!.value) return rotateLeft(node);
  if (bf > 1 && value > node.left!.value) {
    node.left = rotateLeft(node.left!);
    return rotateRight(node);
  }
  if (bf < -1 && value < node.right!.value) {
    node.right = rotateRight(node.right!);
    return rotateLeft(node);
  }
  return node;
}

export type TreeOp =
  | { type: 'insert'; value: number }
  | { type: 'delete'; value: number }
  | { type: 'search'; value: number }
  | { type: 'traverse'; mode: 'inorder' | 'preorder' | 'postorder' };

export function generateTreeSteps(
  variant: 'binary' | 'bst' | 'avl',
  initialRoot: TNode | null,
  op: TreeOp
): { steps: TreeStep[]; nextRoot: TNode | null } {
  const steps: TreeStep[] = [];
  let root = cloneTree(initialRoot);

  const pushStep = (
    activeLine: number,
    operation: string,
    explanation: string,
    highlights: Record<string, ElementHighlightState> = {},
    traversalResult: number[] = [],
    rotationLabel?: string,
    finalOutput?: string
  ) => {
    const { nodes, edges } = layoutTree(root, highlights);
    steps.push({
      kind: 'tree',
      variant,
      stepIndex: steps.length,
      activeLine,
      nodes,
      edges,
      traversalResult: [...traversalResult],
      rotationLabel,
      operation,
      explanation,
      finalOutput,
    });
  };

  pushStep(0, 'Current Tree State', `Inspecting ${variant.toUpperCase()} structure.`);

  if (op.type === 'traverse') {
    if (!root) {
      pushStep(1, 'Empty Tree', 'Root is NULL; traversal is empty.', {}, [], undefined, 'Traversal: []');
      return { steps, nextRoot: root };
    }
    const mode = op.mode;
    const order: number[] = [];
    const visitedIds: Record<string, ElementHighlightState> = {};

    function walk(node: TNode | null) {
      if (!node) return;
      if (mode === 'preorder') {
        order.push(node.value);
        visitedIds[node.id] = 'visiting';
        pushStep(2, `Preorder Visit ${node.value}`, `Visited ${node.value} before its children.`, { ...visitedIds }, order);
        visitedIds[node.id] = 'visited';
      }
      walk(node.left);
      if (mode === 'inorder') {
        order.push(node.value);
        visitedIds[node.id] = 'visiting';
        pushStep(4, `Inorder Visit ${node.value}`, `Visited ${node.value} after left subtree.`, { ...visitedIds }, order);
        visitedIds[node.id] = 'visited';
      }
      walk(node.right);
      if (mode === 'postorder') {
        order.push(node.value);
        visitedIds[node.id] = 'visiting';
        pushStep(6, `Postorder Visit ${node.value}`, `Visited ${node.value} after both subtrees.`, { ...visitedIds }, order);
        visitedIds[node.id] = 'visited';
      }
    }

    walk(root);
    pushStep(
      0,
      `${op.mode.toUpperCase()} Complete`,
      `Completed ${op.mode} traversal of ${order.length} nodes.`,
      visitedIds,
      order,
      undefined,
      `${op.mode.toUpperCase()}: [${order.join(', ')}]`
    );
    return { steps, nextRoot: root };
  }

  if (op.type === 'search') {
    if (!root) {
      pushStep(1, 'Empty Tree', 'Tree is empty.', {}, [], undefined, `${op.value} not found`);
      return { steps, nextRoot: root };
    }
    if (variant === 'binary') {
      const q: TNode[] = [root];
      while (q.length > 0) {
        const curr = q.shift()!;
        pushStep(1, `Inspect ${curr.value}`, `Checking node ${curr.value} in level-order.`, { [curr.id]: 'comparing' });
        if (curr.value === op.value) {
          pushStep(2, `Found ${op.value}`, `Located ${op.value}!`, { [curr.id]: 'found' }, [], undefined, `Found ${op.value}`);
          return { steps, nextRoot: root };
        }
        if (curr.left) q.push(curr.left);
        if (curr.right) q.push(curr.right);
      }
      pushStep(0, 'Not Found', `${op.value} is not present in the binary tree.`, {}, [], undefined, `${op.value} not found`);
      return { steps, nextRoot: root };
    }

    let curr: TNode | null = root;
    while (curr) {
      pushStep(1, `Compare ${op.value} vs ${curr.value}`, `Comparing target ${op.value} with node ${curr.value}.`, {
        [curr.id]: 'comparing',
      });
      if (op.value === curr.value) {
        pushStep(2, `Found ${op.value}`, `Matched ${op.value}!`, { [curr.id]: 'found' }, [], undefined, `Found ${op.value}`);
        return { steps, nextRoot: root };
      }
      curr = op.value < curr.value ? curr.left : curr.right;
    }
    pushStep(0, 'Not Found', `Reached null branch. ${op.value} is not in the tree.`, {}, [], undefined, `${op.value} not found`);
    return { steps, nextRoot: root };
  }

  if (op.type === 'insert') {
    if (variant === 'binary') {
      root = insertLevelOrderSync(root, op.value);
      const added = findNodeByValue(root, op.value);
      pushStep(
        1,
        `Insert ${op.value} (Level-Order)`,
        `Placed ${op.value} into the first open child slot in breadth-first order.`,
        added ? { [added.id]: 'found' } : {},
        [],
        undefined,
        `Inserted ${op.value}`
      );
      return { steps, nextRoot: root };
    }

    if (variant === 'bst') {
      let curr = root;
      while (curr) {
        pushStep(
          op.value < curr.value ? 2 : 3,
          `Compare ${op.value} vs ${curr.value}`,
          op.value === curr.value
            ? `${op.value} already exists in BST.`
            : `${op.value} ${op.value < curr.value ? '<' : '>'} ${curr.value}, branching ${op.value < curr.value ? 'left' : 'right'}.`,
          { [curr.id]: 'comparing' }
        );
        if (op.value === curr.value) {
          pushStep(4, 'Duplicate Ignored', `BST already contains ${op.value}.`, { [curr.id]: 'active' }, [], undefined, `${op.value} already in BST`);
          return { steps, nextRoot: root };
        }
        curr = op.value < curr.value ? curr.left : curr.right;
      }
      root = insertBstSync(root, op.value);
      const inserted = findNodeByValue(root, op.value);
      pushStep(
        1,
        `Insert ${op.value}`,
        `Attached leaf node ${op.value} into BST.`,
        inserted ? { [inserted.id]: 'found' } : {},
        [],
        undefined,
        `Inserted ${op.value}`
      );
      return { steps, nextRoot: root };
    }

    // AVL Insert with step-by-step rotation recording
    let duplicate = false;
    function avlInsertWithTrace(node: TNode | null, val: number): TNode {
      if (!node) {
        const created = makeNode(val);
        return created;
      }
      pushStep(0, `Traverse ${node.value}`, `Comparing ${val} with ${node.value} (BF=${getBalanceFactor(node)}).`, {
        [node.id]: 'comparing',
      });
      if (val < node.value) {
        node.left = avlInsertWithTrace(node.left, val);
      } else if (val > node.value) {
        node.right = avlInsertWithTrace(node.right, val);
      } else {
        duplicate = true;
        return node;
      }

      updateHeight(node);
      const bf = getBalanceFactor(node);

      if (bf > 1 && val < node.left!.value) {
        pushStep(2, `Imbalance at ${node.value} (BF=${bf})`, `Left-Left (LL) imbalance detected at ${node.value}. Executing Right Rotation.`, {
          [node.id]: 'rotating',
          [node.left!.id]: 'active',
        }, [], 'LL Rotation (Right)');
        return rotateRight(node);
      }
      if (bf < -1 && val > node.right!.value) {
        pushStep(3, `Imbalance at ${node.value} (BF=${bf})`, `Right-Right (RR) imbalance detected at ${node.value}. Executing Left Rotation.`, {
          [node.id]: 'rotating',
          [node.right!.id]: 'active',
        }, [], 'RR Rotation (Left)');
        return rotateLeft(node);
      }
      if (bf > 1 && val > node.left!.value) {
        pushStep(4, `Imbalance at ${node.value} (BF=${bf})`, `Left-Right (LR) imbalance at ${node.value}. Left rotate child, then Right rotate ${node.value}.`, {
          [node.id]: 'rotating',
          [node.left!.id]: 'active',
        }, [], 'LR Double Rotation');
        node.left = rotateLeft(node.left!);
        return rotateRight(node);
      }
      if (bf < -1 && val < node.right!.value) {
        pushStep(5, `Imbalance at ${node.value} (BF=${bf})`, `Right-Left (RL) imbalance at ${node.value}. Right rotate child, then Left rotate ${node.value}.`, {
          [node.id]: 'rotating',
          [node.right!.id]: 'active',
        }, [], 'RL Double Rotation');
        node.right = rotateRight(node.right!);
        return rotateLeft(node);
      }
      return node;
    }

    root = avlInsertWithTrace(root, op.value);
    const inserted = findNodeByValue(root, op.value);
    pushStep(
      1,
      duplicate ? `Duplicate ${op.value}` : `Balanced AVL Tree`,
      duplicate
        ? `${op.value} is already present in the AVL Tree.`
        : `Inserted ${op.value} and verified all nodes satisfy |BF| ≤ 1.`,
      inserted ? { [inserted.id]: 'found' } : {},
      [],
      undefined,
      duplicate ? `${op.value} already exists` : `Inserted ${op.value} (AVL Balanced)`
    );
    return { steps, nextRoot: root };
  }

  // Delete operation
  if (!root) {
    pushStep(0, 'Empty Tree', 'Cannot delete from an empty tree.', {}, [], undefined, 'Tree is empty');
    return { steps, nextRoot: root };
  }

  const targetNode = findNodeByValue(root, op.value);
  if (!targetNode) {
    pushStep(0, 'Value Not Found', `Node ${op.value} does not exist in the tree.`, {}, [], undefined, `${op.value} not found`);
    return { steps, nextRoot: root };
  }

  pushStep(1, `Locate ${op.value}`, `Marked node ${op.value} for deletion.`, { [targetNode.id]: 'deleted' });

  if (variant === 'binary') {
    const remaining = collectLevelOrder(root).filter((v) => v !== op.value);
    root = buildInitialTree('binary', remaining);
    pushStep(2, `Removed ${op.value}`, `Removed ${op.value} and rebuilt compact level-order binary tree.`, {}, [], undefined, `Deleted ${op.value}`);
    return { steps, nextRoot: root };
  }

  function deleteBstOrAvl(node: TNode | null, key: number, balance: boolean): TNode | null {
    if (!node) return null;
    if (key < node.value) node.left = deleteBstOrAvl(node.left, key, balance);
    else if (key > node.value) node.right = deleteBstOrAvl(node.right, key, balance);
    else {
      if (!node.left || !node.right) {
        return node.left ?? node.right;
      }
      let succ = node.right;
      while (succ.left) succ = succ.left;
      node.value = succ.value;
      node.right = deleteBstOrAvl(node.right, succ.value, balance);
    }
    if (!node) return null;
    updateHeight(node);
    if (!balance) return node;

    const bf = getBalanceFactor(node);
    if (bf > 1 && getBalanceFactor(node.left) >= 0) {
      pushStep(2, `Rebalance ${node.value} (LL)`, `Applying Right Rotation at ${node.value} after deletion.`, { [node.id]: 'rotating' }, [], 'LL Rotation');
      return rotateRight(node);
    }
    if (bf > 1 && getBalanceFactor(node.left) < 0) {
      pushStep(4, `Rebalance ${node.value} (LR)`, `Applying Left-Right Rotation at ${node.value} after deletion.`, { [node.id]: 'rotating' }, [], 'LR Rotation');
      node.left = rotateLeft(node.left!);
      return rotateRight(node);
    }
    if (bf < -1 && getBalanceFactor(node.right) <= 0) {
      pushStep(3, `Rebalance ${node.value} (RR)`, `Applying Left Rotation at ${node.value} after deletion.`, { [node.id]: 'rotating' }, [], 'RR Rotation');
      return rotateLeft(node);
    }
    if (bf < -1 && getBalanceFactor(node.right) > 0) {
      pushStep(5, `Rebalance ${node.value} (RL)`, `Applying Right-Left Rotation at ${node.value} after deletion.`, { [node.id]: 'rotating' }, [], 'RL Rotation');
      node.right = rotateRight(node.right!);
      return rotateLeft(node);
    }
    return node;
  }

  root = deleteBstOrAvl(root, op.value, variant === 'avl');
  pushStep(1, `Deleted ${op.value}`, `Removed ${op.value} and updated tree structure.`, {}, [], undefined, `Deleted ${op.value}`);
  return { steps, nextRoot: root };
}

function findNodeByValue(node: TNode | null, value: number): TNode | null {
  if (!node) return null;
  if (node.value === value) return node;
  return findNodeByValue(node.left, value) ?? findNodeByValue(node.right, value);
}

export function collectInorder(node: TNode | null, acc: number[] = []): number[] {
  if (!node) return acc;
  collectInorder(node.left, acc);
  acc.push(node.value);
  collectInorder(node.right, acc);
  return acc;
}

export function collectLevelOrder(root: TNode | null): number[] {
  if (!root) return [];
  const res: number[] = [];
  const q: TNode[] = [root];
  while (q.length > 0) {
    const n = q.shift()!;
    res.push(n.value);
    if (n.left) q.push(n.left);
    if (n.right) q.push(n.right);
  }
  return res;
}
