import { ArrayStep } from '../types/dsa';

export function generateArrayInsertSteps(
  initial: number[],
  index: number,
  value: number
): ArrayStep[] {
  const steps: ArrayStep[] = [];
  const arr = [...initial];

  steps.push({
    kind: 'array',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    operation: 'Initialize Array',
    explanation: `Ready to insert ${value} at index ${index} into array of length ${arr.length}.`,
  });

  if (index < 0 || index > arr.length) {
    steps.push({
      kind: 'array',
      stepIndex: 1,
      activeLine: 1,
      items: [...arr],
      highlights: {},
      pointers: {},
      operation: 'Index Error',
      explanation: `Index ${index} is out of valid range [0, ${arr.length}].`,
      finalOutput: `Error: Index ${index} out of bounds`,
    });
    return steps;
  }

  // Allocate new tail slot
  arr.push(0);
  steps.push({
    kind: 'array',
    stepIndex: steps.length,
    activeLine: 2,
    items: [...arr],
    highlights: { [arr.length - 1]: 'active' },
    pointers: { [index]: 'target' },
    operation: 'Allocate Tail Slot',
    explanation: `Expanded array capacity by 1 slot at index ${arr.length - 1} to make room for shifting.`,
  });

  for (let i = arr.length - 2; i >= index; i--) {
    arr[i + 1] = arr[i];
    steps.push({
      kind: 'array',
      stepIndex: steps.length,
      activeLine: 3,
      items: [...arr],
      highlights: { [i]: 'comparing', [i + 1]: 'shifted' },
      pointers: { [i]: 'i', [i + 1]: 'i+1' },
      operation: `Shift arr[${i}] -> arr[${i + 1}]`,
      explanation: `Moved value ${arr[i]} one position right from index ${i} to index ${i + 1}.`,
    });
  }

  arr[index] = value;
  steps.push({
    kind: 'array',
    stepIndex: steps.length,
    activeLine: 4,
    items: [...arr],
    highlights: { [index]: 'found' },
    pointers: { [index]: 'inserted' },
    operation: `Write arr[${index}] = ${value}`,
    explanation: `Placed new value ${value} into index ${index}.`,
    finalOutput: `[${arr.join(', ')}]`,
  });

  return steps;
}

export function generateArrayDeleteSteps(initial: number[], index: number): ArrayStep[] {
  const steps: ArrayStep[] = [];
  const arr = [...initial];

  steps.push({
    kind: 'array',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: index >= 0 && index < arr.length ? { [index]: 'target' } : {},
    operation: 'Initialize Deletion',
    explanation: `Preparing to delete element at index ${index} from array of length ${arr.length}.`,
  });

  if (index < 0 || index >= arr.length) {
    steps.push({
      kind: 'array',
      stepIndex: 1,
      activeLine: 1,
      items: [...arr],
      highlights: {},
      pointers: {},
      operation: 'Index Error',
      explanation: `Index ${index} is out of valid range [0, ${Math.max(0, arr.length - 1)}].`,
      finalOutput: `Error: Index ${index} out of bounds`,
    });
    return steps;
  }

  const removed = arr[index];
  steps.push({
    kind: 'array',
    stepIndex: steps.length,
    activeLine: 2,
    items: [...arr],
    highlights: { [index]: 'deleted' },
    pointers: { [index]: 'remove' },
    operation: `Mark arr[${index}] (${removed})`,
    explanation: `Identified ${removed} at index ${index} for removal.`,
  });

  for (let i = index; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1];
    steps.push({
      kind: 'array',
      stepIndex: steps.length,
      activeLine: 4,
      items: [...arr],
      highlights: { [i]: 'shifted', [i + 1]: 'comparing' },
      pointers: { [i]: 'i', [i + 1]: 'i+1' },
      operation: `Shift arr[${i + 1}] -> arr[${i}]`,
      explanation: `Copied ${arr[i]} left from index ${i + 1} into index ${i}.`,
    });
  }

  arr.pop();
  steps.push({
    kind: 'array',
    stepIndex: steps.length,
    activeLine: 5,
    items: [...arr],
    highlights: {},
    pointers: {},
    operation: 'Shrink Length',
    explanation: `Removed ${removed} and reduced array length to ${arr.length}.`,
    finalOutput: `Removed ${removed} · Array: [${arr.join(', ')}]`,
  });

  return steps;
}

export function generateArraySearchSteps(initial: number[], target: number): ArrayStep[] {
  const steps: ArrayStep[] = [];
  const arr = [...initial];

  steps.push({
    kind: 'array',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    operation: 'Start Array Search',
    explanation: `Searching sequentially for value ${target} across indices 0 to ${arr.length - 1}.`,
  });

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      kind: 'array',
      stepIndex: steps.length,
      activeLine: 2,
      items: [...arr],
      highlights: { [i]: 'comparing' },
      pointers: { [i]: 'i' },
      operation: `Check arr[${i}] == ${target}`,
      explanation: `Comparing arr[${i}] (${arr[i]}) with target ${target}.`,
    });

    if (arr[i] === target) {
      steps.push({
        kind: 'array',
        stepIndex: steps.length,
        activeLine: 3,
        items: [...arr],
        highlights: { [i]: 'found' },
        pointers: { [i]: 'found' },
        operation: `Match at index ${i}`,
        explanation: `Found target ${target} at index ${i}.`,
        finalOutput: `Found ${target} at index ${i}`,
      });
      return steps;
    }
  }

  steps.push({
    kind: 'array',
    stepIndex: steps.length,
    activeLine: 4,
    items: [...arr],
    highlights: {},
    pointers: {},
    operation: 'Not Found',
    explanation: `Scanned all ${arr.length} indices without matching ${target}.`,
    finalOutput: `${target} not found (returned -1)`,
  });

  return steps;
}

export function generateArrayUpdateTraverseSteps(
  initial: number[],
  index: number,
  newValue: number
): ArrayStep[] {
  const steps: ArrayStep[] = [];
  const arr = [...initial];

  steps.push({
    kind: 'array',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    operation: 'Initialize Update',
    explanation: `Preparing O(1) update at index ${index} with value ${newValue}, followed by full traversal.`,
  });

  if (index < 0 || index >= arr.length) {
    steps.push({
      kind: 'array',
      stepIndex: 1,
      activeLine: 1,
      items: [...arr],
      highlights: {},
      pointers: {},
      operation: 'Index Error',
      explanation: `Index ${index} is out of valid range [0, ${Math.max(0, arr.length - 1)}].`,
      finalOutput: `Error: Index ${index} out of bounds`,
    });
    return steps;
  }

  const oldVal = arr[index];
  arr[index] = newValue;
  steps.push({
    kind: 'array',
    stepIndex: steps.length,
    activeLine: 2,
    items: [...arr],
    highlights: { [index]: 'active' },
    pointers: { [index]: 'updated' },
    operation: `Update arr[${index}] = ${newValue}`,
    explanation: `Replaced ${oldVal} with ${newValue} directly in O(1) via memory offset.`,
  });

  const visited: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    visited.push(arr[i]);
    const hl: Record<number, 'visited' | 'visiting'> = {};
    for (let j = 0; j < i; j++) hl[j] = 'visited';
    hl[i] = 'visiting';
    steps.push({
      kind: 'array',
      stepIndex: steps.length,
      activeLine: 4,
      items: [...arr],
      highlights: hl,
      pointers: { [i]: 'cursor' },
      operation: `Traverse index ${i}`,
      explanation: `Visiting arr[${i}] = ${arr[i]}. Traversal sequence: [${visited.join(', ')}].`,
      finalOutput:
        i === arr.length - 1 ? `Updated & Traversed: [${visited.join(', ')}]` : undefined,
    });
  }

  return steps;
}
