import { LinkedListStep, LinkedNodeSnapshot } from '../types/dsa';

export type LinkedListOp =
  | { type: 'insert-head'; value: number }
  | { type: 'insert-tail'; value: number }
  | { type: 'insert-at'; index: number; value: number }
  | { type: 'delete-at'; index: number }
  | { type: 'search'; value: number }
  | { type: 'traverse' };

let nodeCounter = 1;
export function buildLinkedNodes(values: number[]): LinkedNodeSnapshot[] {
  return values.map((value, idx) => ({
    id: `ln-${idx}-${nodeCounter++}`,
    value,
    state: 'default',
  }));
}

export function generateLinkedListSteps(
  variant: 'singly' | 'doubly' | 'circular',
  initialValues: number[],
  op: LinkedListOp
): { steps: LinkedListStep[]; nextValues: number[] } {
  const steps: LinkedListStep[] = [];
  const values = [...initialValues];

  const makeNodes = (
    vals: number[],
    highlights: Record<number, LinkedNodeSnapshot['state']> = {},
    pointerLabels: Record<number, string> = {}
  ): LinkedNodeSnapshot[] =>
    vals.map((v, idx) => ({
      id: `node-${idx}-${v}`,
      value: v,
      state: highlights[idx] ?? 'default',
      pointerLabel: pointerLabels[idx],
    }));

  steps.push({
    kind: 'linked-list',
    variant,
    stepIndex: 0,
    activeLine: 0,
    nodes: makeNodes(values),
    operation: `Initialize ${variant} list`,
    explanation: `List currently has ${values.length} node(s): [${values.join(' -> ')}].`,
  });

  if (op.type === 'traverse') {
    if (values.length === 0) {
      steps.push({
        kind: 'linked-list',
        variant,
        stepIndex: 1,
        activeLine: 1,
        nodes: [],
        operation: 'Empty List',
        explanation: 'HEAD is NULL. Nothing to traverse.',
        finalOutput: 'Traversal: []',
      });
      return { steps, nextValues: values };
    }
    const order: number[] = [];
    for (let i = 0; i < values.length; i++) {
      order.push(values[i]);
      const hl: Record<number, LinkedNodeSnapshot['state']> = {};
      for (let j = 0; j < i; j++) hl[j] = 'visited';
      hl[i] = 'visiting';
      steps.push({
        kind: 'linked-list',
        variant,
        stepIndex: steps.length,
        activeLine: 3,
        nodes: makeNodes(values, hl, { [i]: 'curr' }),
        traversalOrder: [...order],
        operation: `Visit Node ${i} (${values[i]})`,
        explanation:
          i === values.length - 1 && variant === 'circular'
            ? `Visited ${values[i]}; curr.next wraps back to HEAD (${values[0]}).`
            : `Visited node value ${values[i]} and advancing curr = curr.next.`,
        finalOutput:
          i === values.length - 1
            ? `Traversed: ${order.join(' → ')}${variant === 'circular' ? ' → (HEAD)' : ' → NULL'}`
            : undefined,
      });
    }
    return { steps, nextValues: values };
  }

  if (op.type === 'search') {
    for (let i = 0; i < values.length; i++) {
      steps.push({
        kind: 'linked-list',
        variant,
        stepIndex: steps.length,
        activeLine: 2,
        nodes: makeNodes(values, { [i]: 'comparing' }, { [i]: 'curr' }),
        operation: `Inspect node[${i}] = ${values[i]}`,
        explanation: `Checking if node value ${values[i]} equals target ${op.value}.`,
      });
      if (values[i] === op.value) {
        steps.push({
          kind: 'linked-list',
          variant,
          stepIndex: steps.length,
          activeLine: 4,
          nodes: makeNodes(values, { [i]: 'found' }, { [i]: 'match' }),
          operation: `Found ${op.value}`,
          explanation: `Target ${op.value} located at position ${i}.`,
          finalOutput: `Found ${op.value} at node position ${i}`,
        });
        return { steps, nextValues: values };
      }
    }
    steps.push({
      kind: 'linked-list',
      variant,
      stepIndex: steps.length,
      activeLine: 5,
      nodes: makeNodes(values),
      operation: 'Value Not Found',
      explanation: `Reached ${variant === 'circular' ? 'HEAD again' : 'NULL'} without finding ${op.value}.`,
      finalOutput: `${op.value} not found in list`,
    });
    return { steps, nextValues: values };
  }

  if (op.type === 'insert-head') {
    values.unshift(op.value);
    steps.push({
      kind: 'linked-list',
      variant,
      stepIndex: steps.length,
      activeLine: 4,
      nodes: makeNodes(values, { 0: 'found' }, { 0: 'new HEAD' }),
      operation: `Insert ${op.value} at HEAD`,
      explanation: `Allocated node(${op.value}), pointed newNode.next to previous HEAD${variant === 'circular' ? ' and updated tail.next = newHead' : ''}.`,
      finalOutput: `List: [${values.join(' → ')}]`,
    });
    return { steps, nextValues: values };
  }

  if (op.type === 'insert-tail') {
    for (let i = 0; i < values.length; i++) {
      steps.push({
        kind: 'linked-list',
        variant,
        stepIndex: steps.length,
        activeLine: 3,
        nodes: makeNodes(values, { [i]: 'comparing' }, { [i]: 'curr' }),
        operation: `Walk to TAIL (pos ${i})`,
        explanation: `Advancing curr pointer along node.next to reach the tail.`,
      });
    }
    values.push(op.value);
    steps.push({
      kind: 'linked-list',
      variant,
      stepIndex: steps.length,
      activeLine: 4,
      nodes: makeNodes(values, { [values.length - 1]: 'found' }, { [values.length - 1]: 'new TAIL' }),
      operation: `Append ${op.value} at TAIL`,
      explanation: `Linked previous tail.next to node(${op.value})${variant === 'circular' ? ' and wrapped tail.next back to HEAD' : ''}.`,
      finalOutput: `List: [${values.join(' → ')}]`,
    });
    return { steps, nextValues: values };
  }

  if (op.type === 'insert-at') {
    const idx = Math.max(0, Math.min(op.index, values.length));
    for (let i = 0; i < idx; i++) {
      steps.push({
        kind: 'linked-list',
        variant,
        stepIndex: steps.length,
        activeLine: 3,
        nodes: makeNodes(values, { [i]: 'comparing' }, { [i]: 'curr' }),
        operation: `Traverse to position ${i}`,
        explanation: `Walking to predecessor before index ${idx}.`,
      });
    }
    values.splice(idx, 0, op.value);
    steps.push({
      kind: 'linked-list',
      variant,
      stepIndex: steps.length,
      activeLine: 4,
      nodes: makeNodes(values, { [idx]: 'found' }, { [idx]: 'inserted' }),
      operation: `Insert ${op.value} at position ${idx}`,
      explanation: `Rewired pointers around position ${idx} to link node(${op.value})${variant === 'doubly' ? ' (both next and prev)' : ''}.`,
      finalOutput: `List: [${values.join(' → ')}]`,
    });
    return { steps, nextValues: values };
  }

  // delete-at
  if (values.length === 0) {
    steps.push({
      kind: 'linked-list',
      variant,
      stepIndex: 1,
      activeLine: 5,
      nodes: [],
      operation: 'Cannot Delete (Empty)',
      explanation: 'The linked list is already empty.',
      finalOutput: 'Error: List is empty',
    });
    return { steps, nextValues: values };
  }

  const delIdx = Math.max(0, Math.min(op.index, values.length - 1));
  for (let i = 0; i <= delIdx; i++) {
    steps.push({
      kind: 'linked-list',
      variant,
      stepIndex: steps.length,
      activeLine: 3,
      nodes: makeNodes(values, { [i]: i === delIdx ? 'deleted' : 'comparing' }, { [i]: i === delIdx ? 'target' : 'curr' }),
      operation: i === delIdx ? `Target node[${delIdx}] = ${values[delIdx]}` : `Walk to node ${i}`,
      explanation:
        i === delIdx
          ? `Located node(${values[delIdx]}) at position ${delIdx} to unlink.`
          : `Stepping through node ${i} toward target position ${delIdx}.`,
    });
  }

  const removed = values.splice(delIdx, 1)[0];
  steps.push({
    kind: 'linked-list',
    variant,
    stepIndex: steps.length,
    activeLine: 4,
    nodes: makeNodes(values),
    operation: `Unlink node(${removed})`,
    explanation: `Bypassed node(${removed}) and updated neighboring pointers.`,
    finalOutput: `Deleted ${removed} · List: [${values.join(' → ')}]`,
  });

  return { steps, nextValues: values };
}
