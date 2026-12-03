import { AlgorithmId, AlgorithmMetadata, ModuleId, ModuleInfo } from '../types/dsa';

export const MODULES: ModuleInfo[] = [
  {
    id: 'array',
    name: 'Arrays',
    shortDesc: 'Contiguous memory blocks, index addressing, insertion, deletion, update, and traversal.',
    categoryLabel: 'Linear Structure',
    defaultAlgorithmId: 'array-insert',
  },
  {
    id: 'linked-list',
    name: 'Linked Lists',
    shortDesc: 'Singly, doubly, and circular node chains connected via dynamic next/prev pointers.',
    categoryLabel: 'Linear Structure',
    defaultAlgorithmId: 'singly-linked-list',
  },
  {
    id: 'stack',
    name: 'Stacks',
    shortDesc: 'Last-In First-Out (LIFO) discipline backed by contiguous arrays or linked nodes.',
    categoryLabel: 'Abstract Data Type',
    defaultAlgorithmId: 'stack-array',
  },
  {
    id: 'queue',
    name: 'Queues',
    shortDesc: 'Simple FIFO, circular wraparound buffers, priority queues, and double-ended deques.',
    categoryLabel: 'Abstract Data Type',
    defaultAlgorithmId: 'simple-queue',
  },
  {
    id: 'searching',
    name: 'Searching',
    shortDesc: 'Sequential linear scans and logarithmic divide-and-conquer binary search.',
    categoryLabel: 'Search Algorithms',
    defaultAlgorithmId: 'binary-search',
  },
  {
    id: 'sorting',
    name: 'Sorting',
    shortDesc: 'Bubble, Selection, Insertion, Merge, and Quick Sort with live comparisons and swaps.',
    categoryLabel: 'Sorting Algorithms',
    defaultAlgorithmId: 'quick-sort',
  },
  {
    id: 'trees',
    name: 'Trees',
    shortDesc: 'Binary Trees, BSTs, self-balancing AVL rotations, and Inorder/Preorder/Postorder traversals.',
    categoryLabel: 'Hierarchical Structure',
    defaultAlgorithmId: 'avl-tree',
  },
  {
    id: 'graph',
    name: 'Graphs',
    shortDesc: 'Breadth-First Search (BFS) and Depth-First Search (DFS) across connected vertices.',
    categoryLabel: 'Network Structure',
    defaultAlgorithmId: 'graph-bfs',
  },
  {
    id: 'hashing',
    name: 'Hashing',
    shortDesc: 'Hash tables with Separate Chaining and Linear Probing collision resolution.',
    categoryLabel: 'Associative Structure',
    defaultAlgorithmId: 'hash-chaining',
  },
];

export const ALGORITHMS: Record<AlgorithmId, AlgorithmMetadata> = {
  // ============================================================================
  // 1. ARRAY
  // ============================================================================
  'array-insert': {
    id: 'array-insert',
    moduleId: 'array',
    title: 'Array Creation & Insertion',
    shortName: 'Insertion',
    subtitle: 'Insert an element at a specific index by shifting trailing elements right.',
    definition:
      'An Array stores fixed-size elements in contiguous memory locations, enabling O(1) random access via index arithmetic. Inserting at index k requires shifting elements from the end down to k one slot right.',
    workingConcept:
      'To preserve contiguous ordering when inserting at index k, the algorithm iterates backward from the last element (n - 1) down to k, copying each value to index i + 1 before writing the new value at index k.',
    stepByStepGuide: [
      'Validate that the target index k is within [0, n].',
      'Allocate an extra slot at index n at the tail of the array.',
      'Shift elements arr[n - 1] down to arr[k] one position to the right.',
      'Write the new value into arr[k].',
    ],
    pseudocode: [
      'procedure insertAt(arr, n, k, val):',
      '  if k < 0 or k > n: return ERROR',
      '  for i = n - 1 downto k do',
      '    arr[i + 1] = arr[i]',
      '  arr[k] = val',
      '  return arr',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
    },
    applications: [
      'Dynamic list buffers (std::vector, ArrayList)',
      'Lookup tables and image pixel matrices',
      'CPU cache-friendly sequential batch processing',
    ],
  },
  'array-delete': {
    id: 'array-delete',
    moduleId: 'array',
    title: 'Array Deletion',
    shortName: 'Deletion',
    subtitle: 'Remove an element at index k and compact the gap by shifting left.',
    definition:
      'Array deletion removes the element at a chosen index and shifts all subsequent elements one slot to the left so memory remains contiguous without holes.',
    workingConcept:
      'Starting at index k, each element arr[i + 1] overwrites arr[i] until the penultimate slot, after which the logical array length shrinks by one.',
    stepByStepGuide: [
      'Check that target index k lies in [0, n - 1].',
      'Mark arr[k] for removal.',
      'Shift elements from i = k to n - 2 left (arr[i] = arr[i + 1]).',
      'Reduce the array length by 1.',
    ],
    pseudocode: [
      'procedure deleteAt(arr, n, k):',
      '  if k < 0 or k >= n: return ERROR',
      '  removed = arr[k]',
      '  for i = k to n - 2 do',
      '    arr[i] = arr[i + 1]',
      '  n = n - 1',
      '  return removed',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
    },
    applications: [
      'Evicting expired items from compact buffers',
      'Audio/video frame buffer trimming',
      'Removing records in in-memory columnar tables',
    ],
  },
  'array-search': {
    id: 'array-search',
    moduleId: 'array',
    title: 'Array Element Search',
    shortName: 'Searching',
    subtitle: 'Scan indices sequentially to locate a target value or inspect an index directly.',
    definition:
      'Searching an unsorted array inspects each index from 0 to n - 1 until the target value matches, whereas direct index lookup computes baseAddress + index * elementSize in constant time.',
    workingConcept:
      'A pointer scans left to right comparing arr[i] against the target. On match, it returns index i immediately; if the loop completes without a match, it reports not found.',
    stepByStepGuide: [
      'Start pointer i at index 0.',
      'Compare arr[i] with target value.',
      'If equal, highlight index i as found and terminate.',
      'Otherwise increment i until i == n.',
    ],
    pseudocode: [
      'procedure searchArray(arr, n, target):',
      '  for i = 0 to n - 1 do',
      '    if arr[i] == target then',
      '      return i',
      '  return -1',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
    },
    applications: [
      'Scanning small unsorted collections',
      'Index-based direct memory offset addressing',
      'Membership tests on unindexed arrays',
    ],
  },
  'array-update': {
    id: 'array-update',
    moduleId: 'array',
    title: 'Array Update & Traversal',
    shortName: 'Update & Traversal',
    subtitle: 'Direct O(1) index mutation followed by sequential O(n) index traversal.',
    definition:
      'Because arrays occupy contiguous memory, updating arr[k] computes the exact memory offset in O(1) time without shifting. Traversal visits every index sequentially from 0 to n - 1.',
    workingConcept:
      'First jump directly to index k and overwrite the stored value. Next, traverse indices 0 through n - 1 to verify or aggregate the updated array contents.',
    stepByStepGuide: [
      'Verify index k is valid within [0, n - 1].',
      'Directly write newValue to arr[k] in O(1) time.',
      'Traverse indices i = 0 to n - 1 sequentially.',
      'Output the traversed sequence.',
    ],
    pseudocode: [
      'procedure updateAndTraverse(arr, n, k, val):',
      '  if k < 0 or k >= n: return ERROR',
      '  arr[k] = val',
      '  for i = 0 to n - 1 do',
      '    visit(arr[i])',
      '  return arr',
    ],
    complexity: {
      best: 'O(1) update / O(n) traverse',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
    },
    applications: [
      'Updating matrix cells in dynamic programming',
      'In-place pixel color transformations',
      'Telemetry ring buffer overwrites',
    ],
  },

  // ============================================================================
  // 2. LINKED LIST
  // ============================================================================
  'singly-linked-list': {
    id: 'singly-linked-list',
    moduleId: 'linked-list',
    title: 'Singly Linked List',
    shortName: 'Singly Linked',
    subtitle: 'Dynamic chain of nodes where each node points forward to its successor.',
    definition:
      'A Singly Linked List is a linear collection of nodes allocated non-contiguously in memory. Each node holds a data value and a single next pointer referencing the subsequent node (or NULL at the tail).',
    workingConcept:
      'Insertion and deletion rewire next pointers without shifting elements in memory. Traversing or searching follows head -> next pointers step by step until reaching the target or NULL.',
    stepByStepGuide: [
      'Start at the HEAD pointer.',
      'Walk node by node via node.next to the target position.',
      'For insertion, allocate a new node and rewire predecessor.next.',
      'For deletion, bypass the target node by updating predecessor.next = target.next.',
    ],
    pseudocode: [
      'procedure listOp(head, val, pos):',
      '  curr = head',
      '  while curr != null and step < pos:',
      '    curr = curr.next',
      '  rewire pointers at curr',
      '  return head',
    ],
    complexity: {
      best: 'O(1) head op',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1) auxiliary',
    },
    applications: [
      'Implementing dynamic stacks and adjacency lists',
      'Memory allocators free-block chains',
      'Undo command chains in editors',
    ],
  },
  'doubly-linked-list': {
    id: 'doubly-linked-list',
    moduleId: 'linked-list',
    title: 'Doubly Linked List',
    shortName: 'Doubly Linked',
    subtitle: 'Bidirectional nodes storing both prev and next pointers for two-way traversal.',
    definition:
      'A Doubly Linked List extends each node with both a next pointer and a prev pointer, allowing O(1) deletion when a node reference is known and traversal in both forward and backward directions.',
    workingConcept:
      'Inserting or deleting a node updates four pointer links cleanly: the predecessor next pointer, the successor prev pointer, and the node’s own prev/next references.',
    stepByStepGuide: [
      'Locate the target position from HEAD.',
      'Link newNode.next = curr and newNode.prev = curr.prev.',
      'Update neighboring nodes so links remain symmetric.',
      'Verify HEAD and TAIL endpoints.',
    ],
    pseudocode: [
      'procedure dllInsert(head, tail, val, pos):',
      '  curr = walkTo(head, pos)',
      '  node.prev = curr.prev; node.next = curr',
      '  if curr.prev: curr.prev.next = node',
      '  curr.prev = node',
      '  return head',
    ],
    complexity: {
      best: 'O(1) head/tail op',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1) auxiliary',
    },
    applications: [
      'LRU Caches (combined with Hash Map for O(1) eviction)',
      'Browser back/forward navigation history',
      'Music playlist previous/next track navigation',
    ],
  },
  'circular-linked-list': {
    id: 'circular-linked-list',
    moduleId: 'linked-list',
    title: 'Circular Linked List',
    shortName: 'Circular Linked',
    subtitle: 'Closed-loop node chain where the tail node points directly back to HEAD.',
    definition:
      'In a Circular Linked List, the final node’s next pointer references HEAD instead of NULL, forming a continuous ring with no terminating sentinel.',
    workingConcept:
      'Traversal begins at HEAD and advances via curr.next, stopping when curr wraps back to HEAD. Inserting at head or tail updates tail.next to maintain the loop invariant.',
    stepByStepGuide: [
      'Begin at HEAD and track visited count to avoid infinite loops.',
      'Advance along curr.next around the ring.',
      'When modifying HEAD or TAIL, update tail.next = head.',
      'Stop traversal once curr returns to HEAD.',
    ],
    pseudocode: [
      'procedure circularTraverse(head):',
      '  if head == null: return',
      '  curr = head',
      '  do:',
      '    visit(curr.val); curr = curr.next',
      '  while curr != head',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1) auxiliary',
    },
    applications: [
      'Round-robin CPU task scheduling in OS kernels',
      'Multiplayer turn rotation loops',
      'Cyclic media carousel buffers',
    ],
  },

  // ============================================================================
  // 3. STACK
  // ============================================================================
  'stack-array': {
    id: 'stack-array',
    moduleId: 'stack',
    title: 'Stack using Array',
    shortName: 'Array Stack',
    subtitle: 'Contiguous LIFO structure governed by a single TOP index pointer.',
    definition:
      'A Stack is a Last-In, First-Out (LIFO) abstract data type where insertions (Push) and removals (Pop) occur exclusively at one end called TOP.',
    workingConcept:
      'Backed by a fixed-capacity array and a TOP index initialized to -1. Push increments TOP and writes the element if TOP < capacity - 1; Pop reads arr[TOP] and decrements TOP; Peek reads arr[TOP] without mutating.',
    stepByStepGuide: [
      'Check Overflow (TOP == capacity - 1) before Push, or Underflow (TOP == -1) before Pop/Peek.',
      'On Push: increment TOP and write value at arr[TOP].',
      'On Pop: read arr[TOP] and decrement TOP.',
      'On Peek: inspect arr[TOP] without changing TOP.',
    ],
    pseudocode: [
      'procedure stackArrayOp(op, val):',
      '  if op == PUSH: top = top + 1; stack[top] = val',
      '  if op == POP: val = stack[top]; top = top - 1',
      '  if op == PEEK: return stack[top]',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(n)',
    },
    applications: [
      'CPU call stack & recursion frame management',
      'Expression evaluation & parenthesis matching',
      'Browser/editor Undo stack',
    ],
  },
  'stack-linked-list': {
    id: 'stack-linked-list',
    moduleId: 'stack',
    title: 'Stack using Linked List',
    shortName: 'Linked Stack',
    subtitle: 'Dynamic LIFO stack allocating nodes at HEAD with zero fixed capacity limit.',
    definition:
      'A Linked-List Stack represents TOP as the HEAD pointer of a singly linked list. Push inserts a new node at HEAD, and Pop detaches HEAD, achieving O(1) operations without pre-allocated capacity.',
    workingConcept:
      'Every Push allocates a node pointing to the current HEAD and reassigns HEAD to the new node. Pop checks HEAD != NULL, returns HEAD.value, and advances HEAD = HEAD.next.',
    stepByStepGuide: [
      'Represent TOP as the HEAD node of a singly linked list.',
      'On Push: create node, set node.next = HEAD, update HEAD = node.',
      'On Pop: capture HEAD.value, update HEAD = HEAD.next.',
      'On Peek: read HEAD.value directly.',
    ],
    pseudocode: [
      'procedure stackListOp(op, val):',
      '  if op == PUSH: node = Node(val, head); head = node',
      '  if op == POP: val = head.val; head = head.next',
      '  if op == PEEK: return head.val',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(n)',
    },
    applications: [
      'Unbounded backtracking engines & DFS stacks',
      'Dynamic memory environments without contiguous blocks',
      'Parser state stacks in compilers',
    ],
  },

  // ============================================================================
  // 4. QUEUE
  // ============================================================================
  'simple-queue': {
    id: 'simple-queue',
    moduleId: 'queue',
    title: 'Simple Queue (FIFO)',
    shortName: 'Simple Queue',
    subtitle: 'First-In, First-Out channel inserting at REAR and removing from FRONT.',
    definition:
      'A Simple Queue enforces First-In, First-Out (FIFO) ordering: the oldest enqueued element at FRONT is always the first to be dequeued, while new elements enter at REAR.',
    workingConcept:
      'Enqueue appends a value at REAR and advances REAR; Dequeue removes the item at FRONT and shifts/advances FRONT. Peek inspects the FRONT value without removing it.',
    stepByStepGuide: [
      'Enqueue adds the new item at the REAR end.',
      'Dequeue removes and returns the item at FRONT.',
      'Peek reads FRONT without mutating the queue.',
      'Remaining items preserve arrival order.',
    ],
    pseudocode: [
      'procedure simpleQueueOp(op, val):',
      '  if op == ENQUEUE: rear = rear + 1; queue[rear] = val',
      '  if op == DEQUEUE: val = queue[front]; front = front + 1',
      '  if op == PEEK: return queue[front]',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(n)',
    },
    applications: [
      'Print spoolers & job scheduling queues',
      'Breadth-First Search (BFS) traversal frontier',
      'Request buffering in web servers',
    ],
  },
  'circular-queue': {
    id: 'circular-queue',
    moduleId: 'queue',
    title: 'Circular Queue',
    shortName: 'Circular Queue',
    subtitle: 'Fixed-size ring buffer wrapping REAR and FRONT indices via modulo arithmetic.',
    definition:
      'A Circular Queue connects the end of a fixed array back to index 0 using modulo arithmetic ((index + 1) % capacity), eliminating wasted vacated slots at the front.',
    workingConcept:
      'Enqueue places an item at (rear + 1) % capacity when size < capacity. Dequeue retrieves slots[front] and advances front = (front + 1) % capacity.',
    stepByStepGuide: [
      'Check if count == capacity (Full) or count == 0 (Empty).',
      'Enqueue computes rear = (rear + 1) % capacity and writes the slot.',
      'Dequeue clears slots[front] and sets front = (front + 1) % capacity.',
      'Watch indices wrap seamlessly from slot N-1 back to slot 0.',
    ],
    pseudocode: [
      'procedure circularQueueOp(op, val):',
      '  if op == ENQUEUE: rear = (rear + 1) % cap; ring[rear] = val',
      '  if op == DEQUEUE: val = ring[front]; front = (front + 1) % cap',
      '  if op == PEEK: return ring[front]',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(capacity)',
    },
    applications: [
      'Audio/video streaming ring buffers',
      'Network interface packet DMA queues',
      'Keyboard & hardware interrupt event buffers',
    ],
  },
  'priority-queue': {
    id: 'priority-queue',
    moduleId: 'queue',
    title: 'Priority Queue',
    shortName: 'Priority Queue',
    subtitle: 'Elements dequeue by highest priority rank (lowest priority number) rather than arrival time.',
    definition:
      'A Priority Queue serves elements ordered by priority value instead of pure FIFO arrival. Here lower priority numbers indicate higher urgency (min-priority order), with FIFO tie-breaking.',
    workingConcept:
      'On Enqueue, the element is inserted into sorted priority order so the highest-priority item sits at FRONT. Dequeue always extracts FRONT in O(1) after priority placement.',
    stepByStepGuide: [
      'Assign each element a numeric value and priority rank.',
      'On Enqueue, scan to insert the item before any lower-priority elements.',
      'On Dequeue, pop the FRONT item with highest priority.',
      'Peek inspects the highest-priority item at FRONT.',
    ],
    pseudocode: [
      'procedure priorityQueueOp(op, val, prio):',
      '  if op == ENQUEUE: insertSortedByPriority(pq, val, prio)',
      '  if op == DEQUEUE: return removeFront(pq)',
      '  if op == PEEK: return pq[0]',
    ],
    complexity: {
      best: 'O(1) peek / O(log n) heap',
      average: 'O(n) array / O(log n) heap',
      worst: 'O(n) array / O(log n) heap',
      space: 'O(n)',
    },
    applications: [
      'Dijkstra’s shortest-path & A* search',
      'Hospital emergency triage & OS process scheduling',
      'Huffman coding data compression',
    ],
  },
  deque: {
    id: 'deque',
    moduleId: 'queue',
    title: 'Double-Ended Queue (Deque)',
    shortName: 'Deque',
    subtitle: 'Generalized queue supporting insertion and deletion at both FRONT and REAR.',
    definition:
      'A Deque (Double-Ended Queue) allows elements to be pushed or popped from either the FRONT or REAR end, combining the capabilities of both stacks and queues.',
    workingConcept:
      'Operations include Push Front, Push Rear, Pop Front, and Pop Rear. Each updates only the corresponding endpoint pointer while leaving interior elements untouched.',
    stepByStepGuide: [
      'Choose an endpoint: FRONT or REAR.',
      'Push Front prepends before index 0; Push Rear appends after tail.',
      'Pop Front removes index 0; Pop Rear removes the tail item.',
      'Inspect FRONT and REAR endpoints simultaneously.',
    ],
    pseudocode: [
      'procedure dequeOp(op, val):',
      '  if op == PUSH_FRONT: prepend(dq, val)',
      '  if op == PUSH_REAR: append(dq, val)',
      '  if op == POP_FRONT: return removeFirst(dq)',
      '  if op == POP_REAR: return removeLast(dq)',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(n)',
    },
    applications: [
      'Sliding-window maximum/minimum algorithms',
      'Work-stealing thread schedulers',
      'Palindrome checkers & undo/redo histories',
    ],
  },

  // ============================================================================
  // 5. SEARCHING
  // ============================================================================
  'linear-search': {
    id: 'linear-search',
    moduleId: 'searching',
    title: 'Linear Search',
    shortName: 'Linear Search',
    subtitle: 'Inspect elements one by one from left to right until the target matches.',
    definition:
      'Linear Search sequentially examines every element of a list from index 0 to n - 1 until the target element is located or the array ends. It works on both sorted and unsorted data.',
    workingConcept:
      'Maintain a single index pointer i. At each step compare arr[i] == target. If true, return i immediately; otherwise advance i by 1.',
    stepByStepGuide: [
      'Initialize pointer i = 0.',
      'Compare arr[i] with the target value.',
      'If equal, return index i as Found.',
      'If i reaches n without a match, return -1 (Not Found).',
    ],
    pseudocode: [
      'procedure linearSearch(arr, target):',
      '  for i = 0 to length(arr) - 1 do',
      '    if arr[i] == target then',
      '      return i',
      '  return -1',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
    },
    applications: [
      'Small datasets where sorting overhead isn’t justified',
      'Unsorted streams or singly linked lists',
      'One-off search queries',
    ],
  },
  'binary-search': {
    id: 'binary-search',
    moduleId: 'searching',
    title: 'Binary Search',
    shortName: 'Binary Search',
    subtitle: 'Halve a sorted search interval repeatedly by probing the midpoint.',
    definition:
      'Binary Search locates a target in a sorted array in O(log n) time by comparing the target to the middle element and discarding half of the remaining search space on every step.',
    workingConcept:
      'Maintain low and high bounds. Compute mid = floor((low + high) / 2). If arr[mid] == target, return mid; if target < arr[mid], set high = mid - 1; else set low = mid + 1.',
    stepByStepGuide: [
      'Ensure the input array is sorted in ascending order.',
      'Set low = 0 and high = n - 1.',
      'Compute midpoint mid = floor((low + high) / 2) and compare arr[mid] with target.',
      'Discard the impossible half and repeat until found or low > high.',
    ],
    pseudocode: [
      'procedure binarySearch(arr, target):',
      '  low = 0; high = length(arr) - 1',
      '  while low <= high do',
      '    mid = floor((low + high) / 2)',
      '    if arr[mid] == target: return mid',
      '    if arr[mid] < target: low = mid + 1',
      '    else: high = mid - 1',
      '  return -1',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
      space: 'O(1)',
    },
    applications: [
      'Database B-Tree & sorted index lookups',
      'Git bisect regression hunting',
      'Dictionary & autocomplete prefix range queries',
    ],
  },

  // ============================================================================
  // 6. SORTING
  // ============================================================================
  'bubble-sort': {
    id: 'bubble-sort',
    moduleId: 'sorting',
    title: 'Bubble Sort',
    shortName: 'Bubble Sort',
    subtitle: 'Repeatedly compare and swap adjacent elements so larger values bubble to the end.',
    definition:
      'Bubble Sort is a comparison-based sorting algorithm that repeatedly steps through the list, compares adjacent pairs, and swaps them if they are out of order.',
    workingConcept:
      'After pass i, the largest i + 1 elements settle into their final sorted positions at the tail. An early-exit swapped flag stops immediately if an entire pass completes with zero swaps.',
    stepByStepGuide: [
      'Run outer pass i from 0 to n - 2.',
      'Compare adjacent pairs arr[j] and arr[j + 1].',
      'Swap if arr[j] > arr[j + 1] and mark swapped = true.',
      'Lock the trailing element as sorted after each pass; stop early if no swaps occur.',
    ],
    pseudocode: [
      'procedure bubbleSort(arr):',
      '  for i = 0 to n - 2 do',
      '    swapped = false',
      '    for j = 0 to n - i - 2 do',
      '      if arr[j] > arr[j + 1] then',
      '        swap(arr[j], arr[j + 1]); swapped = true',
      '    if not swapped: break',
    ],
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
    },
    applications: [
      'Introductory computer science teaching',
      'Detecting whether a tiny array is already sorted',
      'Simple embedded systems with strict code-size limits',
    ],
  },
  'selection-sort': {
    id: 'selection-sort',
    moduleId: 'sorting',
    title: 'Selection Sort',
    shortName: 'Selection Sort',
    subtitle: 'Find the minimum element in the unsorted suffix and swap it into place.',
    definition:
      'Selection Sort partitions the array into a growing sorted prefix and an unsorted suffix. On each pass it scans the unsorted suffix for the minimum element and performs at most one swap.',
    workingConcept:
      'For index i from 0 to n - 2, assume minIdx = i, scan j = i + 1..n - 1 updating minIdx whenever arr[j] < arr[minIdx], then swap arr[i] with arr[minIdx].',
    stepByStepGuide: [
      'Set boundary i at the start of the unsorted suffix.',
      'Scan all j > i to locate the minimum element index minIdx.',
      'Swap arr[i] with arr[minIdx] if minIdx != i.',
      'Advance sorted boundary i + 1.',
    ],
    pseudocode: [
      'procedure selectionSort(arr):',
      '  for i = 0 to n - 2 do',
      '    minIdx = i',
      '    for j = i + 1 to n - 1 do',
      '      if arr[j] < arr[minIdx]: minIdx = j',
      '    if minIdx != i: swap(arr[i], arr[minIdx])',
    ],
    complexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
    },
    applications: [
      'Minimizing expensive memory writes (at most n - 1 swaps)',
      'Flash / EEPROM sorting where writes wear hardware',
      'Small fixed-size arrays',
    ],
  },
  'insertion-sort': {
    id: 'insertion-sort',
    moduleId: 'sorting',
    title: 'Insertion Sort',
    shortName: 'Insertion Sort',
    subtitle: 'Build a sorted prefix one card at a time by shifting larger elements right.',
    definition:
      'Insertion Sort iterates through the array and inserts each new key into its proper position inside the already-sorted left prefix, much like sorting playing cards in hand.',
    workingConcept:
      'Pick key = arr[i]. Shift elements arr[j] > key one slot to the right until finding the insertion point, then place key.',
    stepByStepGuide: [
      'Treat arr[0] as a sorted prefix of length 1.',
      'Select key = arr[i] for i = 1 to n - 1.',
      'Compare backward while j >= 0 and arr[j] > key, shifting arr[j] right.',
      'Insert key into arr[j + 1].',
    ],
    pseudocode: [
      'procedure insertionSort(arr):',
      '  for i = 1 to n - 1 do',
      '    key = arr[i]; j = i - 1',
      '    while j >= 0 and arr[j] > key do',
      '      arr[j + 1] = arr[j]; j = j - 1',
      '    arr[j + 1] = key',
    ],
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
    },
    applications: [
      'Timsort & hybrid Quicksort base cases for small subarrays',
      'Online sorting of streaming data as elements arrive',
      'Nearly-sorted datasets',
    ],
  },
  'merge-sort': {
    id: 'merge-sort',
    moduleId: 'sorting',
    title: 'Merge Sort',
    shortName: 'Merge Sort',
    subtitle: 'Divide-and-conquer recursive splitting followed by stable linear merging.',
    definition:
      'Merge Sort recursively divides the array into halves until subarrays reach length 1, then merges sorted halves together in O(n log n) guaranteed worst-case time.',
    workingConcept:
      'Split [left..right] at mid. Sort [left..mid] and [mid+1..right] recursively, then use two pointers to copy the smaller of the two fronts back into the main array.',
    stepByStepGuide: [
      'Divide the active range [l, r] at midpoint m = floor((l + r) / 2).',
      'Recursively sort left half [l, m] and right half [m + 1, r].',
      'Compare front elements of both sorted halves.',
      'Write the smaller element back into arr[k] until both halves are exhausted.',
    ],
    pseudocode: [
      'procedure mergeSort(arr, l, r):',
      '  if l >= r: return',
      '  m = floor((l + r) / 2)',
      '  mergeSort(arr, l, m)',
      '  mergeSort(arr, m + 1, r)',
      '  merge(arr, l, m, r)',
    ],
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
    },
    applications: [
      'External sorting of huge files on disk',
      'Stable sorting in Java Objects & Python Timsort',
      'Inversion count & parallel multi-core sorting',
    ],
  },
  'quick-sort': {
    id: 'quick-sort',
    moduleId: 'sorting',
    title: 'Quick Sort',
    shortName: 'Quick Sort',
    subtitle: 'Partition elements around a pivot so smaller keys lie left and larger keys right.',
    definition:
      'Quick Sort is an in-place divide-and-conquer algorithm that selects a pivot element, partitions the subarray around that pivot, and recursively sorts both partitions.',
    workingConcept:
      'Using Lomuto partitioning, choose arr[high] as pivot. Maintain boundary i for elements <= pivot. Scan j from low to high - 1, swapping arr[j] with arr[i] when arr[j] <= pivot, then place pivot at i.',
    stepByStepGuide: [
      'Select pivot = arr[high] for subarray [low..high].',
      'Scan j from low to high - 1 comparing arr[j] <= pivot.',
      'Swap smaller elements leftward past partition boundary i.',
      'Swap pivot into its final sorted index i and recurse on left and right.',
    ],
    pseudocode: [
      'procedure quickSort(arr, low, high):',
      '  if low >= high: return',
      '  pivot = arr[high]; i = low',
      '  for j = low to high - 1 do',
      '    if arr[j] <= pivot: swap(arr[i], arr[j]); i++',
      '  swap(arr[i], arr[high])',
      '  quickSort(arr, low, i - 1); quickSort(arr, i + 1, high)',
    ],
    complexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
      space: 'O(log n)',
    },
    applications: [
      'Standard library sorting (C qsort, C++ std::sort intro-sort)',
      'High-throughput in-memory numeric sorting',
      'Quickselect for k-th order statistics',
    ],
  },

  // ============================================================================
  // 7. TREES
  // ============================================================================
  'binary-tree': {
    id: 'binary-tree',
    moduleId: 'trees',
    title: 'Binary Tree & Traversals',
    shortName: 'Binary Tree',
    subtitle: 'Hierarchical nodes with at most two children; level-order insert and DFS traversals.',
    definition:
      'A Binary Tree is a hierarchical structure in which every node has at most two children (left and right). Level-order insertion fills levels top-to-bottom, left-to-right.',
    workingConcept:
      'Nodes are inserted at the first available child slot discovered via a breadth-first queue. Traversals visit all nodes in Inorder (L-Root-R), Preorder (Root-L-R), or Postorder (L-R-Root).',
    stepByStepGuide: [
      'Insert new values in level-order (first open left or right slot).',
      'Inorder traversal visits Left subtree -> Node -> Right subtree.',
      'Preorder traversal visits Node -> Left subtree -> Right subtree.',
      'Postorder traversal visits Left subtree -> Right subtree -> Node.',
    ],
    pseudocode: [
      'procedure traverse(node, mode):',
      '  if node == null: return',
      '  if mode == PREORDER: visit(node.val)',
      '  traverse(node.left, mode)',
      '  if mode == INORDER: visit(node.val)',
      '  traverse(node.right, mode)',
      '  if mode == POSTORDER: visit(node.val)',
    ],
    complexity: {
      best: 'O(n) traversal',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(h) recursion',
    },
    applications: [
      'Abstract Syntax Trees (ASTs) in compilers',
      'Expression evaluation trees',
      'Binary Heap foundation',
    ],
  },
  'binary-search-tree': {
    id: 'binary-search-tree',
    moduleId: 'trees',
    title: 'Binary Search Tree (BST)',
    shortName: 'BST',
    subtitle: 'Ordered binary tree where left < node < right enables fast search, insert, and delete.',
    definition:
      'A Binary Search Tree maintains the ordering invariant: every value in a node’s left subtree is strictly smaller than the node’s value, and every value in its right subtree is greater.',
    workingConcept:
      'Insertions and searches compare key against current node and branch left or right. Deletion handles 0 children (leaf), 1 child (splice), or 2 children (replace with inorder successor).',
    stepByStepGuide: [
      'Compare key with the current node starting at root.',
      'Branch left if key < node.val, or right if key > node.val.',
      'Insert at the reached null link, or delete by splicing / swapping inorder successor.',
      'Inorder traversal always yields keys in ascending sorted order.',
    ],
    pseudocode: [
      'procedure bstInsert(node, key):',
      '  if node == null: return Node(key)',
      '  if key < node.val: node.left = bstInsert(node.left, key)',
      '  else if key > node.val: node.right = bstInsert(node.right, key)',
      '  return node',
    ],
    complexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(n) skewed',
      space: 'O(h)',
    },
    applications: [
      'Ordered symbol tables and range queries',
      'Auto-suggest sorted word indices',
      'Foundation for self-balancing trees (AVL, Red-Black)',
    ],
  },
  'avl-tree': {
    id: 'avl-tree',
    moduleId: 'trees',
    title: 'AVL Self-Balancing Tree',
    shortName: 'AVL Tree',
    subtitle: 'Height-balanced BST applying LL, RR, LR, and RL rotations whenever |BF| > 1.',
    definition:
      'An AVL Tree is a self-balancing Binary Search Tree where every node’s Balance Factor (height(left) - height(right)) is constrained to {-1, 0, +1}, guaranteeing O(log n) height.',
    workingConcept:
      'After BST insertion or deletion, heights update bottom-up. If |BF| reaches 2, the tree restores balance via a single Right (LL), single Left (RR), Left-Right (LR), or Right-Left (RL) rotation.',
    stepByStepGuide: [
      'Perform standard BST insertion or deletion.',
      'Recompute height and Balance Factor BF = height(L) - height(R) moving upward.',
      'Detect imbalance (BF > 1 or BF < -1) and identify LL, RR, LR, or RL case.',
      'Execute tree rotation(s) to restore |BF| <= 1.',
    ],
    pseudocode: [
      'procedure avlBalance(node):',
      '  bf = height(node.left) - height(node.right)',
      '  if bf > 1 and bf(node.left) >= 0: return rotateRight(node) // LL',
      '  if bf < -1 and bf(node.right) <= 0: return rotateLeft(node) // RR',
      '  if bf > 1: node.left = rotateLeft(node.left); return rotateRight(node) // LR',
      '  if bf < -1: node.right = rotateRight(node.right); return rotateLeft(node) // RL',
    ],
    complexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(log n)',
      space: 'O(log n)',
    },
    applications: [
      'Read-heavy in-memory database indices',
      'Memory-mapped region lookup tables in OS kernels',
      'Latency-critical ordered dictionaries',
    ],
  },

  // ============================================================================
  // 8. GRAPH
  // ============================================================================
  'graph-bfs': {
    id: 'graph-bfs',
    moduleId: 'graph',
    title: 'Breadth-First Search (BFS)',
    shortName: 'BFS Traversal',
    subtitle: 'Explore graph vertices level by level using a FIFO Queue.',
    definition:
      'Breadth-First Search traverses a graph outward in concentric distance waves from a start vertex, visiting all direct neighbors before advancing to nodes two edges away.',
    workingConcept:
      'Enqueue the start vertex and mark it visited. Repeatedly dequeue vertex u, inspect each neighbor v, and if unvisited, mark v visited and enqueue v.',
    stepByStepGuide: [
      'Mark start vertex as visited and push it onto the FIFO Queue.',
      'Dequeue front vertex u as the active node.',
      'Inspect every adjacent neighbor v of u.',
      'Mark unvisited neighbors visited and enqueue them until Queue is empty.',
    ],
    pseudocode: [
      'procedure BFS(graph, start):',
      '  visited.add(start); queue.enqueue(start)',
      '  while not queue.isEmpty() do',
      '    u = queue.dequeue()',
      '    for each v in graph.neighbors(u) do',
      '      if v not in visited: visited.add(v); queue.enqueue(v)',
    ],
    complexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
    },
    applications: [
      'Shortest path in unweighted graphs & social degrees of separation',
      'Web crawlers & network broadcast flooding',
      'Peer-to-peer neighbor discovery',
    ],
  },
  'graph-dfs': {
    id: 'graph-dfs',
    moduleId: 'graph',
    title: 'Depth-First Search (DFS)',
    shortName: 'DFS Traversal',
    subtitle: 'Plunge along each branch as deep as possible before backtracking via a LIFO Stack.',
    definition:
      'Depth-First Search explores a graph by following an unvisited edge as far forward as possible before backtracking to explore alternative branches.',
    workingConcept:
      'Push the start vertex onto a Stack. Pop vertex u; if unvisited, mark u visited and push its unvisited neighbors onto the stack so the deepest branch is explored next.',
    stepByStepGuide: [
      'Push the start vertex onto the LIFO Stack.',
      'Pop top vertex u from the Stack.',
      'If u is unvisited, mark u visited and record it in output.',
      'Push all unvisited neighbors of u onto the Stack and repeat.',
    ],
    pseudocode: [
      'procedure DFS(graph, start):',
      '  stack.push(start)',
      '  while not stack.isEmpty() do',
      '    u = stack.pop()',
      '    if u not in visited:',
      '      visited.add(u); pushUnvisitedNeighbors(stack, u)',
    ],
    complexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
    },
    applications: [
      'Topological sorting & cycle detection in build systems',
      'Connected components & maze solving',
      'Garbage collector reachability marking',
    ],
  },

  // ============================================================================
  // 9. HASHING
  // ============================================================================
  'hash-chaining': {
    id: 'hash-chaining',
    moduleId: 'hashing',
    title: 'Hash Table – Separate Chaining',
    shortName: 'Separate Chaining',
    subtitle: 'Map keys via h(k) = k mod m and store collisions inside per-bucket linked chains.',
    definition:
      'Separate Chaining resolves hash collisions by maintaining a linked list (chain) in each bucket slot. Multiple keys hashing to the same bucket index are appended to that bucket’s chain.',
    workingConcept:
      'Compute bucket idx = ((key % size) + size) % size. For insertion, traverse bucket idx; if key is absent, append to the chain. For search/delete, scan only the nodes in bucket idx.',
    stepByStepGuide: [
      'Compute bucket index idx = key mod tableSize.',
      'Jump directly to bucket idx in O(1).',
      'If bucket already holds keys, walk the bucket chain (collision handling).',
      'Insert, match, or remove the target key in the chain.',
    ],
    pseudocode: [
      'procedure chainingOp(table, key, m):',
      '  idx = key mod m',
      '  bucket = table[idx]',
      '  for node in bucket do',
      '    if node.key == key: handleMatch()',
      '  append(bucket, key) // on insert',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1 + α)',
      worst: 'O(n)',
      space: 'O(n + m)',
    },
    applications: [
      'Java HashMap & Python dictionary bucket chains',
      'Compiler symbol tables & string interning',
      'Database hash joins',
    ],
  },
  'hash-linear-probing': {
    id: 'hash-linear-probing',
    moduleId: 'hashing',
    title: 'Hash Table – Linear Probing',
    shortName: 'Linear Probing',
    subtitle: 'Open-addressing table probing (h(k) + i) mod m linearly on collision.',
    definition:
      'Linear Probing is an open-addressing strategy that stores all keys directly inside the fixed bucket array. When slot h(k) is occupied, it probes consecutive slots (h(k) + 1) mod m, (h(k) + 2) mod m, ... until finding an open slot or the key.',
    workingConcept:
      'Compute base = key mod m. For probe i = 0..m-1, inspect slot (base + i) % m. Insert at the first empty/tombstone slot; search stops on key match or genuine empty slot.',
    stepByStepGuide: [
      'Compute initial hash h(k) = key mod tableSize.',
      'Inspect slot (h(k) + i) mod tableSize for probe i = 0, 1, 2...',
      'If occupied by a different key, record a collision and advance probe i.',
      'Insert into the first empty slot or return match during search.',
    ],
    pseudocode: [
      'procedure linearProbeOp(table, key, m):',
      '  h = key mod m',
      '  for i = 0 to m - 1 do',
      '    slot = (h + i) mod m',
      '    if table[slot] == EMPTY or table[slot] == key: break',
      '  handle slot',
    ],
    complexity: {
      best: 'O(1)',
      average: 'O(1 / (1 - α))',
      worst: 'O(n)',
      space: 'O(m)',
    },
    applications: [
      'CPU cache-friendly open-addressed hash maps (SwissTable, Robin Hood)',
      'High-speed packet routing lookup tables',
      'In-memory deduplication filters',
    ],
  },
};

export const ALL_ALGORITHMS_LIST: AlgorithmMetadata[] = Object.values(ALGORITHMS);

export function getAlgorithmsByModule(moduleId: ModuleId): AlgorithmMetadata[] {
  return ALL_ALGORITHMS_LIST.filter((algo) => algo.moduleId === moduleId);
}
