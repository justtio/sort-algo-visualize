// Helper function to generate a random array
export const generateRandomArray = (size) => {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 99) + 1);
};

// --- Sorting Algorithm Implementations ---

// Bubble Sort
export const bubbleSortSteps = (arr) => {
  const history = [];
  const n = arr.length;
  let arrayCopy = [...arr];

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [],
    explanation: "初始数组状态。",
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      history.push({
        array: [...arrayCopy],
        comparisons: [j, j + 1],
        swaps: [],
        sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
        explanation: `比较元素 ${arrayCopy[j]} 和 ${arrayCopy[j + 1]}。`,
      });

      if (arrayCopy[j] > arrayCopy[j + 1]) {
        const val1 = arrayCopy[j];
        const val2 = arrayCopy[j + 1];
        [arrayCopy[j], arrayCopy[j + 1]] = [arrayCopy[j + 1], arrayCopy[j]];
        swapped = true;
        history.push({
          array: [...arrayCopy],
          comparisons: [],
          swaps: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
          explanation: `因为 ${val1} 大于 ${val2}，交换元素 ${val1} (索引 ${j}) 和 ${val2} (索引 ${
            j + 1
          })。`,
        });
      }
    }
    history.push({
      array: [...arrayCopy],
      comparisons: [],
      swaps: [],
      sorted: Array.from({ length: i + 1 }, (_, k) => n - 1 - k),
      explanation: `第 ${i + 1} 轮结束，最大元素 ${
        arrayCopy[n - 1 - i]
      } 已归位。`,
    });

    if (!swapped) {
      history.push({
        array: [...arrayCopy],
        comparisons: [],
        swaps: [],
        sorted: Array.from({ length: n }, (_, k) => k),
        explanation: "数组已完全排序，提前终止。",
      });
      break;
    }
  }
  if (history[history.length - 1].sorted.length !== n) {
    history.push({
      array: [...arrayCopy],
      comparisons: [],
      swaps: [],
      sorted: Array.from({ length: n }, (_, k) => k),
      explanation: "排序完成。",
    });
  }
  return history;
};

// Selection Sort
export const selectionSortSteps = (arr) => {
  const history = [];
  const n = arr.length;
  let arrayCopy = [...arr];

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [],
    explanation: "初始数组状态。",
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    history.push({
      array: [...arrayCopy],
      comparisons: [i],
      swaps: [],
      sorted: Array.from({ length: i }, (_, k) => k),
      explanation: `在未排序部分中查找最小元素，从索引 ${i} 开始。`,
    });

    for (let j = i + 1; j < n; j++) {
      history.push({
        array: [...arrayCopy],
        comparisons: [minIdx, j],
        swaps: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `比较当前最小元素 ${arrayCopy[minIdx]} 和 ${arrayCopy[j]}。`,
      });
      if (arrayCopy[j] < arrayCopy[minIdx]) {
        minIdx = j;
        history.push({
          array: [...arrayCopy],
          comparisons: [minIdx],
          swaps: [],
          sorted: Array.from({ length: i }, (_, k) => k),
          explanation: `找到新的最小元素 ${arrayCopy[minIdx]}，更新最小索引为 ${minIdx}。`,
        });
      }
    }

    if (minIdx !== i) {
      const val_i = arrayCopy[i];
      const val_minIdx = arrayCopy[minIdx];
      [arrayCopy[i], arrayCopy[minIdx]] = [arrayCopy[minIdx], arrayCopy[i]];
      history.push({
        array: [...arrayCopy],
        comparisons: [],
        swaps: [i, minIdx],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `将最小元素 ${val_minIdx} (索引 ${minIdx}) 交换到正确位置 ${i}，替换元素 ${val_i}。`,
      });
    } else {
      history.push({
        array: [...arrayCopy],
        comparisons: [],
        swaps: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `索引 ${i} 的元素 ${arrayCopy[i]} 已经是最小的，无需交换。`,
      });
    }
    history.push({
      array: [...arrayCopy],
      comparisons: [],
      swaps: [],
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      explanation: `元素 ${arrayCopy[i]} 已归位。`,
    });
  }
  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: "排序完成。",
  });
  return history;
};

// Insertion Sort
export const insertionSortSteps = (arr) => {
  const history = [];
  const n = arr.length;
  let arrayCopy = [...arr];

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [0], // First element is considered sorted
    explanation: "初始数组状态。第一个元素被认为是已排序的。",
  });

  for (let i = 1; i < n; i++) {
    let key = arrayCopy[i];
    let j = i - 1;

    history.push({
      array: [...arrayCopy],
      comparisons: [i],
      swaps: [],
      sorted: Array.from({ length: i }, (_, k) => k),
      explanation: `取元素 ${key} (索引 ${i}) 作为要插入的键。`,
    });

    while (j >= 0 && arrayCopy[j] > key) {
      history.push({
        array: [...arrayCopy],
        comparisons: [j, i], // Compare current sorted element (at j) with key (at i)
        swaps: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `比较已排序部分中的元素 ${arrayCopy[j]} 和待插入的键 ${key}。`,
      });
      // Before the shift, capture the value that will be moved.
      const valueBeingShifted = arrayCopy[j];
      arrayCopy[j + 1] = arrayCopy[j]; // Shift element to the right
      history.push({
        array: [...arrayCopy],
        comparisons: [],
        swaps: [j, j + 1], // Indicate the element moved from j to j+1
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `因为 ${valueBeingShifted} 大于键 ${key}，将 ${valueBeingShifted} 从索引 ${j} 右移到索引 ${
          j + 1
        }。`,
      });
      j = j - 1;
    }
    arrayCopy[j + 1] = key;
    history.push({
      array: [...arrayCopy],
      comparisons: [],
      swaps: [j + 1, i], // Highlight where key is inserted, and its original position
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      explanation: `将键 ${key} 插入到正确位置 ${j + 1}。`,
    });
  }
  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: "排序完成。",
  });
  return history;
};

// Merge Sort
export const mergeSortSteps = (arr) => {
  const history = [];
  let arrayCopy = [...arr];
  const n = arr.length;

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [],
    explanation: "初始数组状态。开始归并排序。",
  });

  const merge = (arr, l, m, r, currentSortedIndices) => {
    const n1 = m - l + 1;
    const n2 = r - m;

    let L = new Array(n1);
    let R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    let i = 0; // Initial index of first subarray
    let j = 0; // Initial index of second subarray
    let k = l; // Initial index of merged subarray

    history.push({
      array: [...arr],
      comparisons: [],
      swaps: [],
      sorted: [...currentSortedIndices],
      explanation: `合并子数组 [${l}, ${m}] 和 [${m + 1}, ${r}]。`,
    });

    while (i < n1 && j < n2) {
      history.push({
        array: [...arr],
        comparisons: [l + i, m + 1 + j],
        swaps: [],
        sorted: [...currentSortedIndices],
        explanation: `比较 ${L[i]} (左子数组) 和 ${R[j]} (右子数组)。`,
      });
      if (L[i] <= R[j]) {
        arr[k] = L[i];
        history.push({
          array: [...arr],
          comparisons: [],
          swaps: [k], // Indicate element placed
          sorted: [...currentSortedIndices],
          explanation: `将 ${L[i]} 从左子数组放入位置 ${k}。`,
        });
        i++;
      } else {
        arr[k] = R[j];
        history.push({
          array: [...arr],
          comparisons: [],
          swaps: [k], // Indicate element placed
          sorted: [...currentSortedIndices],
          explanation: `将 ${R[j]} 从右子数组放入位置 ${k}。`,
        });
        j++;
      }
      k++;
    }

    while (i < n1) {
      arr[k] = L[i];
      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [k],
        sorted: [...currentSortedIndices],
        explanation: `将剩余的 ${L[i]} 从左子数组放入位置 ${k}。`,
      });
      i++;
      k++;
    }

    while (j < n2) {
      arr[k] = R[j];
      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [k],
        sorted: [...currentSortedIndices],
        explanation: `将剩余的 ${R[j]} 从右子数组放入位置 ${k}。`,
      });
      j++;
      k++;
    }
    // Mark the merged segment as sorted for visualization
    const newSortedIndices = Array.from(
      { length: r - l + 1 },
      (_, idx) => l + idx
    );
    history.push({
      array: [...arr],
      comparisons: [],
      swaps: [],
      sorted: [...currentSortedIndices, ...newSortedIndices],
      explanation: `子数组 [${l}, ${r}] 合并完成。`,
    });
    return newSortedIndices; // Return indices that just got sorted
  };

  const mergeSortRec = (arr, l, r, currentSortedIndices) => {
    if (l >= r) {
      return [];
    }
    const m = Math.floor(l + (r - l) / 2);

    history.push({
      array: [...arr],
      comparisons: [],
      swaps: [],
      sorted: [...currentSortedIndices],
      explanation: `将数组分为两半：[${l}, ${m}] 和 [${m + 1}, ${r}]。`,
    });

    const leftSorted = mergeSortRec(arr, l, m, currentSortedIndices);
    const rightSorted = mergeSortRec(arr, m + 1, r, currentSortedIndices);

    // Combine sorted indices from recursive calls
    const combinedSorted = [
      ...currentSortedIndices,
      ...leftSorted,
      ...rightSorted,
    ];

    return merge(arr, l, m, r, combinedSorted);
  };

  mergeSortRec(arrayCopy, 0, n - 1, []);

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: "归并排序完成。",
  });
  return history;
};

// Quick Sort
export const quickSortSteps = (arr) => {
  const history = [];
  let arrayCopy = [...arr];
  const n = arr.length;

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [],
    explanation: "初始数组状态。开始快速排序。",
  });

  const swap = (arr, i, j) => {
    [arr[i], arr[j]] = [arr[j], arr[i]];
  };

  const partition = (arr, low, high, currentSortedIndices) => {
    const pivot = arr[high]; // Pivot is the last element
    let i = low - 1; // Index of smaller element

    history.push({
      array: [...arr],
      comparisons: [high],
      swaps: [],
      sorted: [...currentSortedIndices],
      explanation: `选择 ${pivot} (索引 ${high}) 作为枢轴。`,
    });

    for (let j = low; j < high; j++) {
      history.push({
        array: [...arr],
        comparisons: [j, high], // Compare current element with pivot
        swaps: [],
        sorted: [...currentSortedIndices],
        explanation: `比较元素 ${arr[j]} (索引 ${j}) 和枢轴 ${pivot} (索引 ${high})。`,
      });
      // If current element is smaller than or equal to pivot
      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          const val_at_i_before_swap = arrayCopy[i]; // Value at the position where arr[j] will move to
          const val_at_j_before_swap = arrayCopy[j]; // Value that is less than pivot
          swap(arr, i, j);
          history.push({
            array: [...arr],
            comparisons: [],
            swaps: [i, j],
            sorted: [...currentSortedIndices],
            explanation: `元素 ${val_at_j_before_swap} (索引 ${j}) 小于枢轴。将其与元素 ${val_at_i_before_swap} (索引 ${i}) 交换，将 ${val_at_j_before_swap} 移到左侧分区。`,
          });
        } else {
          history.push({
            array: [...arr],
            comparisons: [],
            swaps: [],
            sorted: [...currentSortedIndices],
            explanation: `元素 ${arr[j]} (索引 ${j}) 小于枢轴，无需交换 (已在正确位置)。`,
          });
        }
      }
    }

    // Place the pivot in its correct position
    const val_at_i_plus_1_for_pivot_swap = arrayCopy[i + 1];
    if (i + 1 !== high) {
      swap(arr, i + 1, high);
      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [i + 1, high],
        sorted: [...currentSortedIndices, i + 1],
        explanation: `将枢轴 ${pivot} (索引 ${high}) 交换到最终位置 ${
          i + 1
        }，替换元素 ${val_at_i_plus_1_for_pivot_swap}。`,
      });
    } else {
      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [],
        sorted: [...currentSortedIndices, i + 1],
        explanation: `枢轴 ${pivot} (索引 ${high}) 已在最终位置 ${i + 1}。`,
      });
    }
    return i + 1;
  };

  const quickSortRec = (arr, low, high, currentSortedIndices) => {
    if (low < high) {
      const pi = partition(arr, low, high, currentSortedIndices);
      // The pivot `pi` is now sorted. Add it to the sorted list for subsequent recursive calls.
      const newSortedIndices = [...currentSortedIndices, pi];

      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [],
        sorted: [...newSortedIndices],
        explanation: `枢轴 ${arr[pi]} (索引 ${pi}) 已归位。对左右子数组递归排序。`,
      });

      quickSortRec(arr, low, pi - 1, newSortedIndices);
      quickSortRec(arr, pi + 1, high, newSortedIndices);
    } else if (low === high) {
      // Single element subarray is sorted
      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [],
        sorted: [...currentSortedIndices, low],
        explanation: `子数组只包含一个元素 (索引 ${low})，已排序。`,
      });
    }
  };

  quickSortRec(arrayCopy, 0, n - 1, []);

  // After the main recursion, all elements are sorted.
  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: "快速排序完成。",
  });
  return history;
};

// Heap Sort
export const heapSortSteps = (arr) => {
  const history = [];
  let arrayCopy = [...arr];
  const n = arr.length;
  let currentSortedIndices = [];

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [],
    explanation: "初始数组状态。开始堆排序。",
  });

  const swap = (arr, i, j) => {
    [arr[i], arr[j]] = [arr[j], arr[i]];
  };

  const heapify = (arr, n, i) => {
    let largest = i; // Initialize largest as root
    let l = 2 * i + 1; // left child
    let r = 2 * i + 2; // right child

    history.push({
      array: [...arr],
      comparisons: [i, l, r].filter((idx) => idx < n),
      swaps: [],
      sorted: [...currentSortedIndices],
      explanation: `对索引 ${i} 的子树进行堆化。比较父节点 ${arr[i]} 与子节点。`,
    });

    // If left child is larger than root
    if (l < n && arr[l] > arr[largest]) {
      largest = l;
    }

    // If right child is larger than largest so far
    if (r < n && arr[r] > arr[largest]) {
      largest = r;
    }

    // If largest is not root
    if (largest !== i) {
      const val_i = arrayCopy[i];
      const val_largest = arrayCopy[largest];
      swap(arr, i, largest);
      history.push({
        array: [...arr],
        comparisons: [],
        swaps: [i, largest],
        sorted: [...currentSortedIndices],
        explanation: `因为子节点 ${val_largest} (索引 ${largest}) 大于父节点 ${val_i} (索引 ${i})，交换它们以维护最大堆性质。`,
      });
      // Recursively heapify the affected sub-tree
      heapify(arr, n, largest);
    }
  };

  // Build heap (rearrange array)
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    history.push({
      array: [...arrayCopy],
      comparisons: [],
      swaps: [],
      sorted: [...currentSortedIndices],
      explanation: `从最后一个非叶子节点 ${i} 开始构建最大堆。`,
    });
    heapify(arrayCopy, n, i);
  }

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: [...currentSortedIndices],
    explanation: "最大堆已构建完成。",
  });

  // One by one extract an element from heap
  for (let i = n - 1; i > 0; i--) {
    // Move current root to end
    const val_0 = arrayCopy[0];
    const val_i = arrayCopy[i];
    swap(arrayCopy, 0, i);
    history.push({
      array: [...arrayCopy],
      comparisons: [],
      swaps: [0, i],
      sorted: [...currentSortedIndices, i], // Mark the element at 'i' as sorted
      explanation: `将当前最大元素 ${val_0} (堆顶，索引 0) 交换到数组末尾 (索引 ${i})，替换元素 ${val_i}。`,
    });
    currentSortedIndices.push(i); // Add the newly sorted index

    // call max heapify on the reduced heap
    heapify(arrayCopy, i, 0); // i is the new size of the heap
  }
  currentSortedIndices.push(0); // The last element (at index 0) is also sorted

  history.push({
    array: [...arrayCopy],
    comparisons: [],
    swaps: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: "堆排序完成。",
  });
  return history;
};