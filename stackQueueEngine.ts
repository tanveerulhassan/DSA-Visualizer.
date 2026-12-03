import { QueueItemSnapshot, QueueStep, StackItemSnapshot, StackStep } from '../types/dsa';

export type StackOp =
  | { type: 'push'; value: number }
  | { type: 'pop' }
  | { type: 'peek' };

export function generateStackSteps(
  implementation: 'array' | 'linked-list',
  initial: number[],
  op: StackOp,
  capacity = 8
): { steps: StackStep[]; nextItems: number[] } {
  const steps: StackStep[] = [];
  const items = [...initial];

  const snap = (vals: number[], topState: StackItemSnapshot['state'] = 'default'): StackItemSnapshot[] =>
    vals.map((v, i) => ({
      id: `st-${i}-${v}`,
      value: v,
      state: i === vals.length - 1 ? topState : 'default',
    }));

  steps.push({
    kind: 'stack',
    implementation,
    stepIndex: 0,
    activeLine: 0,
    items: snap(items),
    capacity,
    operation: 'Current Stack State',
    explanation:
      items.length === 0
        ? 'Stack is currently empty (TOP = -1).'
        : `Stack has ${items.length} item(s); TOP is ${items[items.length - 1]}.`,
  });

  if (op.type === 'push') {
    if (implementation === 'array' && items.length >= capacity) {
      steps.push({
        kind: 'stack',
        implementation,
        stepIndex: 1,
        activeLine: 1,
        items: snap(items, 'deleted'),
        capacity,
        operation: 'Stack Overflow',
        explanation: `Array stack reached capacity ${capacity}. Cannot push ${op.value}.`,
        finalOutput: `Stack Overflow (capacity ${capacity})`,
      });
      return { steps, nextItems: items };
    }
    items.push(op.value);
    steps.push({
      kind: 'stack',
      implementation,
      stepIndex: 1,
      activeLine: 1,
      items: snap(items, 'found'),
      capacity,
      operation: `Push ${op.value}`,
      explanation:
        implementation === 'array'
          ? `Incremented TOP to ${items.length - 1} and wrote ${op.value}.`
          : `Allocated node(${op.value}) and pointed TOP = HEAD to the new node.`,
      finalOutput: `Pushed ${op.value} · TOP = ${op.value}`,
    });
    return { steps, nextItems: items };
  }

  if (items.length === 0) {
    steps.push({
      kind: 'stack',
      implementation,
      stepIndex: 1,
      activeLine: op.type === 'pop' ? 2 : 3,
      items: [],
      capacity,
      operation: 'Stack Underflow',
      explanation: 'Stack is empty. Nothing to pop or peek.',
      finalOutput: 'Stack Underflow (empty)',
    });
    return { steps, nextItems: items };
  }

  if (op.type === 'peek') {
    const topVal = items[items.length - 1];
    steps.push({
      kind: 'stack',
      implementation,
      stepIndex: 1,
      activeLine: 3,
      items: snap(items, 'active'),
      capacity,
      operation: `Peek TOP (${topVal})`,
      explanation: `Inspected TOP element ${topVal} without modifying the stack.`,
      finalOutput: `Peek returned ${topVal}`,
    });
    return { steps, nextItems: items };
  }

  // pop
  const topVal = items[items.length - 1];
  steps.push({
    kind: 'stack',
    implementation,
    stepIndex: 1,
    activeLine: 2,
    items: snap(items, 'deleted'),
    capacity,
    operation: `Select TOP (${topVal})`,
    explanation: `Reading TOP element ${topVal} before removing it.`,
  });

  items.pop();
  steps.push({
    kind: 'stack',
    implementation,
    stepIndex: 2,
    activeLine: 2,
    items: snap(items, items.length > 0 ? 'active' : 'default'),
    capacity,
    operation: `Popped ${topVal}`,
    explanation:
      items.length > 0
        ? `Removed ${topVal}. New TOP is ${items[items.length - 1]}.`
        : `Removed ${topVal}. Stack is now empty.`,
    finalOutput: `Popped ${topVal}`,
  });

  return { steps, nextItems: items };
}

export type QueueEntry = { value: number; priority: number };
export type QueueOp =
  | { type: 'enqueue'; value: number; priority?: number }
  | { type: 'dequeue' }
  | { type: 'peek' }
  | { type: 'push-front'; value: number }
  | { type: 'pop-rear' };

export function generateQueueSteps(
  variant: 'simple' | 'circular' | 'priority' | 'deque',
  initial: QueueEntry[],
  op: QueueOp,
  capacity = 7
): { steps: QueueStep[]; nextItems: QueueEntry[] } {
  const steps: QueueStep[] = [];
  const list = initial.map((e) => ({ ...e }));

  const toSnapshots = (
    arr: QueueEntry[],
    highlights: Record<number, QueueItemSnapshot['state']> = {}
  ): QueueItemSnapshot[] =>
    arr.map((item, idx) => ({
      id: `q-${idx}-${item.value}`,
      value: item.value,
      priority: item.priority,
      state: highlights[idx] ?? 'default',
      slotIndex: idx,
    }));

  const buildCircularSlots = (arr: QueueEntry[], cap: number): (number | null)[] => {
    const slots: (number | null)[] = Array(cap).fill(null);
    arr.forEach((entry, idx) => {
      slots[idx % cap] = entry.value;
    });
    return slots;
  };

  steps.push({
    kind: 'queue',
    variant,
    stepIndex: 0,
    activeLine: 0,
    items: toSnapshots(list),
    slots: variant === 'circular' ? buildCircularSlots(list, capacity) : undefined,
    frontIndex: list.length > 0 ? 0 : -1,
    rearIndex: list.length > 0 ? list.length - 1 : -1,
    capacity,
    operation: 'Current Queue State',
    explanation:
      list.length === 0
        ? 'Queue is currently empty.'
        : `FRONT is ${list[0].value}, REAR is ${list[list.length - 1].value} (${list.length} items).`,
  });

  if (op.type === 'enqueue') {
    if (variant === 'circular' && list.length >= capacity) {
      steps.push({
        kind: 'queue',
        variant,
        stepIndex: 1,
        activeLine: 1,
        items: toSnapshots(list, { [list.length - 1]: 'deleted' }),
        slots: buildCircularSlots(list, capacity),
        frontIndex: 0,
        rearIndex: list.length - 1,
        capacity,
        operation: 'Circular Queue Full',
        explanation: `Ring buffer capacity (${capacity}) reached. Dequeue an element before enqueuing.`,
        finalOutput: `Queue Full (capacity ${capacity})`,
      });
      return { steps, nextItems: list };
    }

    if (variant === 'priority') {
      const prio = op.priority ?? 1;
      let insertIdx = list.length;
      for (let i = 0; i < list.length; i++) {
        steps.push({
          kind: 'queue',
          variant,
          stepIndex: steps.length,
          activeLine: 1,
          items: toSnapshots(list, { [i]: 'comparing' }),
          frontIndex: 0,
          rearIndex: list.length - 1,
          capacity,
          operation: `Compare priority P${prio} vs P${list[i].priority}`,
          explanation: `Checking if priority ${prio} outranks existing item ${list[i].value} (priority ${list[i].priority}).`,
        });
        if (prio < list[i].priority) {
          insertIdx = i;
          break;
        }
      }
      list.splice(insertIdx, 0, { value: op.value, priority: prio });
      steps.push({
        kind: 'queue',
        variant,
        stepIndex: steps.length,
        activeLine: 1,
        items: toSnapshots(list, { [insertIdx]: 'found' }),
        frontIndex: 0,
        rearIndex: list.length - 1,
        capacity,
        operation: `Enqueued ${op.value} (P${prio})`,
        explanation: `Inserted ${op.value} with priority ${prio} at position ${insertIdx}.`,
        finalOutput: `Enqueued ${op.value} (P${prio})`,
      });
      return { steps, nextItems: list };
    }

    list.push({ value: op.value, priority: op.priority ?? 1 });
    steps.push({
      kind: 'queue',
      variant,
      stepIndex: steps.length,
      activeLine: variant === 'deque' ? 2 : 1,
      items: toSnapshots(list, { [list.length - 1]: 'found' }),
      slots: variant === 'circular' ? buildCircularSlots(list, capacity) : undefined,
      frontIndex: 0,
      rearIndex: list.length - 1,
      capacity,
      operation: `Enqueue ${op.value} at REAR`,
      explanation: `Added ${op.value} at REAR index ${list.length - 1}.`,
      finalOutput: `Enqueued ${op.value}`,
    });
    return { steps, nextItems: list };
  }

  if (op.type === 'push-front') {
    list.unshift({ value: op.value, priority: 1 });
    steps.push({
      kind: 'queue',
      variant,
      stepIndex: steps.length,
      activeLine: 1,
      items: toSnapshots(list, { 0: 'found' }),
      frontIndex: 0,
      rearIndex: list.length - 1,
      capacity,
      operation: `Push Front ${op.value}`,
      explanation: `Prepended ${op.value} to FRONT of Deque.`,
      finalOutput: `Pushed ${op.value} to FRONT`,
    });
    return { steps, nextItems: list };
  }

  if (list.length === 0) {
    steps.push({
      kind: 'queue',
      variant,
      stepIndex: 1,
      activeLine: 2,
      items: [],
      slots: variant === 'circular' ? buildCircularSlots([], capacity) : undefined,
      frontIndex: -1,
      rearIndex: -1,
      capacity,
      operation: 'Queue Empty',
      explanation: 'Queue underflow: no elements available.',
      finalOutput: 'Queue is empty',
    });
    return { steps, nextItems: list };
  }

  if (op.type === 'peek') {
    steps.push({
      kind: 'queue',
      variant,
      stepIndex: 1,
      activeLine: 3,
      items: toSnapshots(list, { 0: 'active' }),
      slots: variant === 'circular' ? buildCircularSlots(list, capacity) : undefined,
      frontIndex: 0,
      rearIndex: list.length - 1,
      capacity,
      operation: `Peek FRONT (${list[0].value})`,
      explanation: `Front element is ${list[0].value}; queue remains unchanged.`,
      finalOutput: `FRONT is ${list[0].value}`,
    });
    return { steps, nextItems: list };
  }

  if (op.type === 'pop-rear') {
    const removed = list[list.length - 1];
    steps.push({
      kind: 'queue',
      variant,
      stepIndex: 1,
      activeLine: 4,
      items: toSnapshots(list, { [list.length - 1]: 'deleted' }),
      frontIndex: 0,
      rearIndex: list.length - 1,
      capacity,
      operation: `Select REAR (${removed.value})`,
      explanation: `Preparing to remove ${removed.value} from REAR of Deque.`,
    });
    list.pop();
    steps.push({
      kind: 'queue',
      variant,
      stepIndex: 2,
      activeLine: 4,
      items: toSnapshots(list),
      frontIndex: list.length > 0 ? 0 : -1,
      rearIndex: list.length - 1,
      capacity,
      operation: `Popped Rear ${removed.value}`,
      explanation: `Removed ${removed.value} from REAR.`,
      finalOutput: `Popped Rear: ${removed.value}`,
    });
    return { steps, nextItems: list };
  }

  // dequeue
  const frontItem = list[0];
  steps.push({
    kind: 'queue',
    variant,
    stepIndex: 1,
    activeLine: variant === 'deque' ? 3 : 2,
    items: toSnapshots(list, { 0: 'deleted' }),
    slots: variant === 'circular' ? buildCircularSlots(list, capacity) : undefined,
    frontIndex: 0,
    rearIndex: list.length - 1,
    capacity,
    operation: `Select FRONT (${frontItem.value})`,
    explanation: `Reading ${frontItem.value} from FRONT before advancing FRONT pointer.`,
  });

  list.shift();
  steps.push({
    kind: 'queue',
    variant,
    stepIndex: 2,
    activeLine: variant === 'deque' ? 3 : 2,
    items: toSnapshots(list, list.length > 0 ? { 0: 'active' } : {}),
    slots: variant === 'circular' ? buildCircularSlots(list, capacity) : undefined,
    frontIndex: list.length > 0 ? 0 : -1,
    rearIndex: list.length - 1,
    capacity,
    operation: `Dequeued ${frontItem.value}`,
    explanation:
      list.length > 0
        ? `Removed ${frontItem.value}. New FRONT is ${list[0].value}.`
        : `Removed ${frontItem.value}. Queue is now empty.`,
    finalOutput: `Dequeued ${frontItem.value}`,
  });

  return { steps, nextItems: list };
}
