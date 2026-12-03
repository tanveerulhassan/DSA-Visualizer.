import { ElementHighlightState, SearchSortStep } from '../types/dsa';

export function generateLinearSearchSteps(input: number[], target: number): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input];
  let comparisons = 0;

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps: 0,
    operation: 'Start Linear Search',
    explanation: `Scanning ${arr.length} elements sequentially to find target ${target}.`,
  });

  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 2,
      items: [...arr],
      highlights: { [i]: 'comparing' },
      pointers: { [i]: 'i' },
      comparisons,
      swaps: 0,
      operation: `Compare arr[${i}] (${arr[i]}) == ${target}`,
      explanation: `Inspecting index ${i}: ${arr[i]} ${arr[i] === target ? 'equals' : 'does not equal'} ${target}.`,
    });

    if (arr[i] === target) {
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 3,
        items: [...arr],
        highlights: { [i]: 'found' },
        pointers: { [i]: 'found' },
        comparisons,
        swaps: 0,
        operation: `Target Found at Index ${i}`,
        explanation: `Linear Search found ${target} at index ${i} after ${comparisons} comparison(s).`,
        finalOutput: `Found ${target} at index ${i} (${comparisons} comparisons)`,
      });
      return steps;
    }
  }

  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 4,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps: 0,
    operation: 'Not Found',
    explanation: `Exhausted all ${arr.length} elements without matching ${target}.`,
    finalOutput: `${target} not found (returned -1 after ${comparisons} comparisons)`,
  });

  return steps;
}

export function generateBinarySearchSteps(input: number[], target: number): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input].sort((a, b) => a - b);
  let comparisons = 0;

  let low = 0;
  let high = arr.length - 1;

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 1,
    items: [...arr],
    highlights: {},
    pointers: arr.length > 0 ? { [low]: 'low', [high]: 'high' } : {},
    comparisons,
    swaps: 0,
    operation: 'Initialize Sorted Bounds',
    explanation: `Binary Search requires sorted input: [${arr.join(', ')}]. Bounds set to low=0, high=${high}.`,
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons++;
    const ptrs: Record<number, string> = {};
    ptrs[low] = low === mid ? 'low/mid' : 'low';
    ptrs[high] = high === mid ? `${ptrs[high] ? ptrs[high] + '/' : ''}high` : 'high';
    if (mid !== low && mid !== high) ptrs[mid] = 'mid';

    const hl: Record<number, ElementHighlightState> = {};
    for (let k = low; k <= high; k++) hl[k] = 'active';
    hl[mid] = 'comparing';

    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 3,
      items: [...arr],
      highlights: hl,
      pointers: ptrs,
      comparisons,
      swaps: 0,
      operation: `Probe mid=${mid} (arr[${mid}] = ${arr[mid]})`,
      explanation: `Midpoint is index ${mid} (${arr[mid]}). Comparing ${arr[mid]} with target ${target}.`,
    });

    if (arr[mid] === target) {
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 4,
        items: [...arr],
        highlights: { [mid]: 'found' },
        pointers: { [mid]: 'found' },
        comparisons,
        swaps: 0,
        operation: `Found at Index ${mid}`,
        explanation: `arr[${mid}] == ${target}. Binary Search succeeded in ${comparisons} comparison(s).`,
        finalOutput: `Found ${target} at index ${mid} (${comparisons} comparisons)`,
      });
      return steps;
    }

    if (arr[mid] < target) {
      low = mid + 1;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 5,
        items: [...arr],
        highlights: {},
        pointers: low <= high ? { [low]: 'low', [high]: 'high' } : {},
        comparisons,
        swaps: 0,
        operation: `Discard Left Half (low -> ${low})`,
        explanation: `${arr[mid]} < ${target}, so target must be in right half [${low}..${high}].`,
      });
    } else {
      high = mid - 1;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 6,
        items: [...arr],
        highlights: {},
        pointers: low <= high ? { [low]: 'low', [high]: 'high' } : {},
        comparisons,
        swaps: 0,
        operation: `Discard Right Half (high -> ${high})`,
        explanation: `${arr[mid]} > ${target}, so target must be in left half [${low}..${high}].`,
      });
    }
  }

  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 7,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps: 0,
    operation: 'Not Found',
    explanation: `Search interval collapsed (low > high). ${target} is not in the array.`,
    finalOutput: `${target} not found (returned -1 after ${comparisons} comparisons)`,
  });

  return steps;
}

export function generateBubbleSortSteps(input: number[]): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set<number>();

  const buildHl = (extra: Record<number, ElementHighlightState> = {}) => {
    const hl: Record<number, ElementHighlightState> = {};
    sortedSet.forEach((idx) => (hl[idx] = 'sorted'));
    return { ...hl, ...extra };
  };

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps,
    operation: 'Initialize Bubble Sort',
    explanation: `Starting Bubble Sort on ${n} elements: [${arr.join(', ')}].`,
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 4,
        items: [...arr],
        highlights: buildHl({ [j]: 'comparing', [j + 1]: 'comparing' }),
        pointers: { [j]: 'j', [j + 1]: 'j+1' },
        comparisons,
        swaps,
        operation: `Compare ${arr[j]} & ${arr[j + 1]}`,
        explanation: `Checking whether arr[${j}] (${arr[j]}) > arr[${j + 1}] (${arr[j + 1]}).`,
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;
        steps.push({
          kind: 'search-sort',
          stepIndex: steps.length,
          activeLine: 5,
          items: [...arr],
          highlights: buildHl({ [j]: 'swapping', [j + 1]: 'swapping' }),
          pointers: { [j]: 'j', [j + 1]: 'j+1' },
          comparisons,
          swaps,
          operation: `Swap ${arr[j + 1]} ↔ ${arr[j]}`,
          explanation: `Swapped adjacent elements so ${arr[j + 1]} bubbles right.`,
        });
      }
    }
    sortedSet.add(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k < n; k++) sortedSet.add(k);
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 6,
        items: [...arr],
        highlights: buildHl(),
        pointers: {},
        comparisons,
        swaps,
        operation: 'Early Exit (Already Sorted)',
        explanation: `Pass ${i + 1} finished with zero swaps — array is fully sorted.`,
        finalOutput: `Sorted: [${arr.join(', ')}]`,
      });
      return steps;
    }
  }

  for (let k = 0; k < n; k++) sortedSet.add(k);
  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 6,
    items: [...arr],
    highlights: buildHl(),
    pointers: {},
    comparisons,
    swaps,
    operation: 'Sorting Complete',
    explanation: `Bubble Sort completed with ${comparisons} comparisons and ${swaps} swaps.`,
    finalOutput: `Sorted: [${arr.join(', ')}]`,
  });

  return steps;
}

export function generateSelectionSortSteps(input: number[]): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set<number>();

  const buildHl = (extra: Record<number, ElementHighlightState> = {}) => {
    const hl: Record<number, ElementHighlightState> = {};
    sortedSet.forEach((idx) => (hl[idx] = 'sorted'));
    return { ...hl, ...extra };
  };

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps,
    operation: 'Initialize Selection Sort',
    explanation: `Finding minimum values progressively across ${n} elements.`,
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 2,
      items: [...arr],
      highlights: buildHl({ [minIdx]: 'pivot' }),
      pointers: { [i]: 'i/min' },
      comparisons,
      swaps,
      operation: `Pass ${i + 1}: minIdx = ${i}`,
      explanation: `Assuming minimum in unsorted suffix is arr[${i}] = ${arr[i]}.`,
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 4,
        items: [...arr],
        highlights: buildHl({ [minIdx]: 'pivot', [j]: 'comparing' }),
        pointers: { [i]: 'i', [minIdx]: 'min', [j]: 'j' },
        comparisons,
        swaps,
        operation: `Compare arr[${j}] (${arr[j]}) < min (${arr[minIdx]})`,
        explanation: `Checking if ${arr[j]} is smaller than current minimum ${arr[minIdx]}.`,
      });
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 5,
        items: [...arr],
        highlights: buildHl({ [i]: 'swapping', [minIdx]: 'swapping' }),
        pointers: { [i]: 'i', [minIdx]: 'min' },
        comparisons,
        swaps,
        operation: `Swap arr[${i}] ↔ arr[${minIdx}]`,
        explanation: `Placed minimum ${arr[i]} into sorted position ${i}.`,
      });
    }
    sortedSet.add(i);
  }

  for (let k = 0; k < n; k++) sortedSet.add(k);
  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 5,
    items: [...arr],
    highlights: buildHl(),
    pointers: {},
    comparisons,
    swaps,
    operation: 'Sorting Complete',
    explanation: `Selection Sort finished with ${comparisons} comparisons and ${swaps} swaps.`,
    finalOutput: `Sorted: [${arr.join(', ')}]`,
  });

  return steps;
}

export function generateInsertionSortSteps(input: number[]): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: n > 0 ? { 0: 'sorted' } : {},
    pointers: {},
    comparisons,
    swaps,
    operation: 'Initialize Insertion Sort',
    explanation: `Index 0 (${arr[0]}) forms the initial sorted prefix of length 1.`,
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 2,
      items: [...arr],
      highlights: { [i]: 'pivot' },
      pointers: { [i]: `key=${key}` },
      comparisons,
      swaps,
      operation: `Pick key = ${key}`,
      explanation: `Selecting arr[${i}] = ${key} to insert into sorted prefix [0..${i - 1}].`,
    });

    while (j >= 0) {
      comparisons++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 3,
        items: [...arr],
        highlights: { [j]: 'comparing', [j + 1]: 'pivot' },
        pointers: { [j]: 'j', [j + 1]: 'slot' },
        comparisons,
        swaps,
        operation: `Compare ${arr[j]} > ${key}`,
        explanation: `Checking whether sorted element arr[${j}] (${arr[j]}) exceeds key (${key}).`,
      });

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        swaps++;
        steps.push({
          kind: 'search-sort',
          stepIndex: steps.length,
          activeLine: 4,
          items: [...arr],
          highlights: { [j + 1]: 'shifted', [j]: 'active' },
          pointers: { [j]: 'j' },
          comparisons,
          swaps,
          operation: `Shift ${arr[j]} right`,
          explanation: `Shifted ${arr[j]} from index ${j} to ${j + 1}.`,
        });
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    const prefixHl: Record<number, ElementHighlightState> = {};
    for (let k = 0; k <= i; k++) prefixHl[k] = 'sorted';
    prefixHl[j + 1] = 'found';

    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 5,
      items: [...arr],
      highlights: prefixHl,
      pointers: { [j + 1]: 'inserted' },
      comparisons,
      swaps,
      operation: `Insert key ${key} at index ${j + 1}`,
      explanation: `Placed ${key} into index ${j + 1}; prefix [0..${i}] is now sorted.`,
    });
  }

  const allSorted: Record<number, ElementHighlightState> = {};
  for (let k = 0; k < n; k++) allSorted[k] = 'sorted';
  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 5,
    items: [...arr],
    highlights: allSorted,
    pointers: {},
    comparisons,
    swaps,
    operation: 'Sorting Complete',
    explanation: `Insertion Sort finished with ${comparisons} comparisons and ${swaps} shifts.`,
    finalOutput: `Sorted: [${arr.join(', ')}]`,
  });

  return steps;
}

export function generateMergeSortSteps(input: number[]): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps,
    operation: 'Initialize Merge Sort',
    explanation: `Divide-and-conquer sorting of ${n} elements.`,
  });

  function merge(l: number, m: number, r: number) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      comparisons++;
      const hl: Record<number, ElementHighlightState> = {};
      for (let x = l; x <= r; x++) hl[x] = 'active';
      hl[k] = 'comparing';

      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 5,
        items: [...arr],
        highlights: hl,
        pointers: { [l]: 'L', [m]: 'M', [r]: 'R', [k]: 'write' },
        comparisons,
        swaps,
        operation: `Merge compare ${left[i]} vs ${right[j]}`,
        explanation: `Comparing left front (${left[i]}) and right front (${right[j]}) while merging [${l}..${r}].`,
      });

      if (left[i] <= right[j]) {
        arr[k] = left[i++];
      } else {
        arr[k] = right[j++];
      }
      swaps++;
      const writeHl: Record<number, ElementHighlightState> = {};
      for (let x = l; x <= r; x++) writeHl[x] = 'active';
      writeHl[k] = 'swapping';
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 5,
        items: [...arr],
        highlights: writeHl,
        pointers: { [k]: 'wrote' },
        comparisons,
        swaps,
        operation: `Write arr[${k}] = ${arr[k]}`,
        explanation: `Placed smaller value ${arr[k]} into merged position ${k}.`,
      });
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i++];
      swaps++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 5,
        items: [...arr],
        highlights: { [k]: 'swapping' },
        pointers: { [k]: 'copy L' },
        comparisons,
        swaps,
        operation: `Copy remaining left ${arr[k]}`,
        explanation: `Copied remaining left-half value ${arr[k]} to index ${k}.`,
      });
      k++;
    }

    while (j < right.length) {
      arr[k] = right[j++];
      swaps++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 5,
        items: [...arr],
        highlights: { [k]: 'swapping' },
        pointers: { [k]: 'copy R' },
        comparisons,
        swaps,
        operation: `Copy remaining right ${arr[k]}`,
        explanation: `Copied remaining right-half value ${arr[k]} to index ${k}.`,
      });
      k++;
    }
  }

  function sort(l: number, r: number) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    const hl: Record<number, ElementHighlightState> = {};
    for (let x = l; x <= r; x++) hl[x] = 'active';
    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 2,
      items: [...arr],
      highlights: hl,
      pointers: { [l]: 'L', [m]: 'mid', [r]: 'R' },
      comparisons,
      swaps,
      operation: `Split [${l}..${r}] at mid=${m}`,
      explanation: `Dividing range [${l}..${r}] into [${l}..${m}] and [${m + 1}..${r}].`,
    });
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  }

  sort(0, n - 1);

  const allSorted: Record<number, ElementHighlightState> = {};
  for (let k = 0; k < n; k++) allSorted[k] = 'sorted';
  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 5,
    items: [...arr],
    highlights: allSorted,
    pointers: {},
    comparisons,
    swaps,
    operation: 'Sorting Complete',
    explanation: `Merge Sort finished with ${comparisons} comparisons and ${swaps} array writes.`,
    finalOutput: `Sorted: [${arr.join(', ')}]`,
  });

  return steps;
}

export function generateQuickSortSteps(input: number[]): SearchSortStep[] {
  const steps: SearchSortStep[] = [];
  const arr = [...input];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const fixedSorted = new Set<number>();

  const buildHl = (extra: Record<number, ElementHighlightState> = {}) => {
    const hl: Record<number, ElementHighlightState> = {};
    fixedSorted.forEach((idx) => (hl[idx] = 'sorted'));
    return { ...hl, ...extra };
  };

  steps.push({
    kind: 'search-sort',
    stepIndex: 0,
    activeLine: 0,
    items: [...arr],
    highlights: {},
    pointers: {},
    comparisons,
    swaps,
    operation: 'Initialize Quick Sort',
    explanation: `Partitioning ${n} elements recursively around Lomuto pivots.`,
  });

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low;

    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 2,
      items: [...arr],
      highlights: buildHl({ [high]: 'pivot' }),
      pointers: { [low]: 'i', [high]: `pivot=${pivot}` },
      comparisons,
      swaps,
      operation: `Select pivot = ${pivot} at [${high}]`,
      explanation: `Partitioning subarray [${low}..${high}] around pivot ${pivot}.`,
    });

    for (let j = low; j < high; j++) {
      comparisons++;
      steps.push({
        kind: 'search-sort',
        stepIndex: steps.length,
        activeLine: 4,
        items: [...arr],
        highlights: buildHl({ [high]: 'pivot', [j]: 'comparing', [i]: 'active' }),
        pointers: { [i]: 'i', [j]: 'j', [high]: 'pivot' },
        comparisons,
        swaps,
        operation: `Compare ${arr[j]} <= ${pivot}`,
        explanation: `Checking if arr[${j}] (${arr[j]}) <= pivot (${pivot}).`,
      });

      if (arr[j] <= pivot) {
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
          steps.push({
            kind: 'search-sort',
            stepIndex: steps.length,
            activeLine: 4,
            items: [...arr],
            highlights: buildHl({ [high]: 'pivot', [i]: 'swapping', [j]: 'swapping' }),
            pointers: { [i]: 'i', [j]: 'j', [high]: 'pivot' },
            comparisons,
            swaps,
            operation: `Swap arr[${i}] ↔ arr[${j}]`,
            explanation: `Moved ${arr[i]} <= pivot left of partition boundary i=${i}.`,
          });
        }
        i++;
      }
    }

    if (i !== high) {
      [arr[i], arr[high]] = [arr[high], arr[i]];
      swaps++;
    }
    fixedSorted.add(i);
    steps.push({
      kind: 'search-sort',
      stepIndex: steps.length,
      activeLine: 5,
      items: [...arr],
      highlights: buildHl({ [i]: 'sorted' }),
      pointers: { [i]: 'pivot fixed' },
      comparisons,
      swaps,
      operation: `Place pivot ${pivot} at index ${i}`,
      explanation: `Pivot ${pivot} is now in its final sorted slot ${i}.`,
    });

    return i;
  }

  function qs(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      fixedSorted.add(low);
      return;
    }
    const p = partition(low, high);
    qs(low, p - 1);
    qs(p + 1, high);
  }

  qs(0, n - 1);

  for (let k = 0; k < n; k++) fixedSorted.add(k);
  steps.push({
    kind: 'search-sort',
    stepIndex: steps.length,
    activeLine: 6,
    items: [...arr],
    highlights: buildHl(),
    pointers: {},
    comparisons,
    swaps,
    operation: 'Sorting Complete',
    explanation: `Quick Sort finished with ${comparisons} comparisons and ${swaps} swaps.`,
    finalOutput: `Sorted: [${arr.join(', ')}]`,
  });

  return steps;
}
