"use strict";

/* ==========================================
   DSA VISUALIZER
   9 SORTING AND SEARCHING ALGORITHMS
========================================== */

// ELEMENTS
const $ = (id) => document.getElementById(id);

const barsEl = $("bars");
const algorithmGrid = $("algorithmGrid");

const algorithmTitle = $("algorithmTitle");
const algorithmDescription = $("algorithmDescription");

const customInput = $("customInput");
const inputHint = $("inputHint");

const sizeInput = $("size");
const speedInput = $("speed");
const sizeOut = $("sizeOut");
const speedOut = $("speedOut");

const startBtn = $("startBtn");
const pauseBtn = $("pauseBtn");
const resetBtn = $("resetBtn");
const backBtn = $("backBtn");
const stepBtn = $("stepBtn");
const randomBtn = $("randomBtn");
const applyBtn = $("applyBtn");

const passesEl = $("passes");
const comparesEl = $("compares");
const swapsEl = $("swaps");
const stepCountEl = $("stepCount");

const statusEl = $("status");
const explainEl = $("explain");
const logEl = $("log");

const viEl = $("vi");
const vjEl = $("vj");
const vstepEl = $("vstep");

const arrayText = $("arrayText");
const progressBar = $("progressBar");

const sourceCode = $("sourceCode");
const codeTitle = $("codeTitle");
const codeNote = $("codeNote");
const copyCodeBtn = $("copyCodeBtn");

const howList = $("howList");

// CONFIGURATION

const SPEEDS = [
    { label: "Very Slow", ms: 1000 },
    { label: "Slow", ms: 600 },
    { label: "Medium", ms: 300 },
    { label: "Fast", ms: 120 },
    { label: "Very Fast", ms: 40 }
];

const ALGORITHMS = {

    bubble: {
        name: "Bubble Sort",
        category: "sorting",
        description: "Repeatedly compares neighboring elements and swaps them when they are in the wrong order.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        steps: [
            "Compare two neighboring elements.",
            "If the left element is bigger, swap the two elements.",
            "Continue comparing the next neighboring elements.",
            "Repeat the process until the array is sorted.",
            "Stop early if a complete pass has no swaps."
        ],
        code: [
            "function bubbleSort(arr) {",
            "  for (let i = 0; i < arr.length - 1; i++) {",
            "    let swapped = false;",
            "    for (let j = 0; j < arr.length - i - 1; j++) {",
            "      if (arr[j] > arr[j + 1]) {",
            "        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];",
            "        swapped = true;",
            "      }",
            "    }",
            "    if (!swapped) break;",
            "  }",
            "  return arr;",
            "}"
        ]
    },

    selection: {
        name: "Selection Sort",
        category: "sorting",
        description: "Finds the smallest element in the unsorted portion and places it in the correct position.",
        best: "O(n²)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        steps: [
            "Start at the first unsorted position.",
            "Assume the current position contains the minimum value.",
            "Compare it with the remaining elements.",
            "Find the smallest element.",
            "Swap it into the correct position."
        ],
        code: [
            "function selectionSort(arr) {",
            "  for (let i = 0; i < arr.length - 1; i++) {",
            "    let min = i;",
            "    for (let j = i + 1; j < arr.length; j++) {",
            "      if (arr[j] < arr[min]) {",
            "        min = j;",
            "      }",
            "    }",
            "    [arr[i], arr[min]] = [arr[min], arr[i]];",
            "  }",
            "  return arr;",
            "}"
        ]
    },

    insertion: {
        name: "Insertion Sort",
        category: "sorting",
        description: "Builds a sorted section one element at a time by inserting each element into its correct position.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        steps: [
            "Start with the second element.",
            "Store the current element as the key.",
            "Compare the key with elements on its left.",
            "Shift larger elements one position to the right.",
            "Insert the key into its correct position."
        ],
        code: [
            "function insertionSort(arr) {",
            "  for (let i = 1; i < arr.length; i++) {",
            "    let key = arr[i];",
            "    let j = i - 1;",
            "    while (j >= 0 && arr[j] > key) {",
            "      arr[j + 1] = arr[j];",
            "      j--;",
            "    }",
            "    arr[j + 1] = key;",
            "  }",
            "  return arr;",
            "}"
        ]
    },

    quick: {
        name: "Quick Sort",
        category: "sorting",
        description: "Selects a pivot, partitions the array around it, and recursively sorts the two partitions.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n²)",
        space: "O(log n)",
        steps: [
            "Choose a pivot element.",
            "Compare the other elements with the pivot.",
            "Move smaller elements to the left.",
            "Move larger elements to the right.",
            "Repeat on both partitions."
        ],
        code: [
            "function quickSort(arr, low, high) {",
            "  if (low < high) {",
            "    let pivot = arr[high];",
            "    let i = low - 1;",
            "    for (let j = low; j < high; j++) {",
            "      if (arr[j] < pivot) {",
            "        i++;",
            "        [arr[i], arr[j]] = [arr[j], arr[i]];",
            "      }",
            "    }",
            "    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];",
            "    let p = i + 1;",
            "    quickSort(arr, low, p - 1);",
            "    quickSort(arr, p + 1, high);",
            "  }",
            "  return arr;",
            "}"
        ]
    },

    counting: {
        name: "Counting Sort",
        category: "sorting",
        description: "Counts how many times each integer occurs, then reconstructs the array in sorted order.",
        best: "O(n + k)",
        average: "O(n + k)",
        worst: "O(n + k)",
        space: "O(n + k)",
        steps: [
            "Find the minimum and maximum values.",
            "Create a counting array.",
            "Count each value's frequency.",
            "Read the frequency array in order.",
            "Rebuild the sorted array."
        ],
        code: [
            "function countingSort(arr) {",
            "  let min = Math.min(...arr);",
            "  let max = Math.max(...arr);",
            "  let count = new Array(max - min + 1).fill(0);",
            "  for (let value of arr) {",
            "    count[value - min]++;",
            "  }",
            "  let index = 0;",
            "  for (let i = 0; i < count.length; i++) {",
            "    while (count[i] > 0) {",
            "      arr[index++] = i + min;",
            "      count[i]--;",
            "    }",
            "  }",
            "  return arr;",
            "}"
        ]
    },

    radix: {
        name: "Radix Sort",
        category: "sorting",
        description: "Sorts numbers digit by digit, starting from the ones place and moving to higher places.",
        best: "O(d(n + b))",
        average: "O(d(n + b))",
        worst: "O(d(n + b))",
        space: "O(n + b)",
        steps: [
            "Find the largest number.",
            "Start with the ones digit.",
            "Group elements according to their current digit.",
            "Collect the groups in digit order.",
            "Repeat for tens, hundreds, and higher digits."
        ],
        code: [
            "function radixSort(arr) {",
            "  let max = Math.max(...arr);",
            "  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {",
            "    let output = new Array(arr.length);",
            "    let count = new Array(10).fill(0);",
            "    for (let value of arr) {",
            "      let digit = Math.floor(value / exp) % 10;",
            "      count[digit]++;",
            "    }",
            "    for (let i = 1; i < 10; i++) {",
            "      count[i] += count[i - 1];",
            "    }",
            "    for (let i = arr.length - 1; i >= 0; i--) {",
            "      let digit = Math.floor(arr[i] / exp) % 10;",
            "      output[--count[digit]] = arr[i];",
            "    }",
            "    arr = output;",
            "  }",
            "  return arr;",
            "}"
        ]
    },

    merge: {
        name: "Merge Sort",
        category: "sorting",
        description: "Divides the array into smaller sections, sorts them, and merges the sections back together.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(n)",
        steps: [
            "Divide the array into two halves.",
            "Continue dividing until each section has one element.",
            "Compare elements from the two sections.",
            "Merge them in sorted order.",
            "Continue merging until the entire array is sorted."
        ],
        code: [
            "function mergeSort(arr) {",
            "  if (arr.length <= 1) return arr;",
            "  let mid = Math.floor(arr.length / 2);",
            "  let left = mergeSort(arr.slice(0, mid));",
            "  let right = mergeSort(arr.slice(mid));",
            "  return merge(left, right);",
            "}",
            "",
            "function merge(left, right) {",
            "  let result = [];",
            "  while (left.length && right.length) {",
            "    if (left[0] <= right[0]) {",
            "      result.push(left.shift());",
            "    } else {",
            "      result.push(right.shift());",
            "    }",
            "  }",
            "  return [...result, ...left, ...right];",
            "}"
        ]
    },

    linear: {
        name: "Linear Search",
        category: "searching",
        description: "Checks each element one by one until the target value is found or the array ends.",
        best: "O(1)",
        average: "O(n)",
        worst: "O(n)",
        space: "O(1)",
        steps: [
            "Start at the first element.",
            "Compare the current element with the target.",
            "If they match, the target is found.",
            "Otherwise, move to the next element.",
            "Stop when found or when the array ends."
        ],
        code: [
            "function linearSearch(arr, target) {",
            "  for (let i = 0; i < arr.length; i++) {",
            "    if (arr[i] === target) {",
            "      return i;",
            "    }",
            "  }",
            "  return -1;",
            "}"
        ]
    },

    binary: {
        name: "Binary Search",
        category: "searching",
        description: "Searches a sorted array by repeatedly dividing the search range in half.",
        best: "O(1)",
        average: "O(log n)",
        worst: "O(log n)",
        space: "O(1)",
        steps: [
            "Make sure the array is sorted.",
            "Find the middle element.",
            "Compare the middle element with the target.",
            "Discard the half that cannot contain the target.",
            "Repeat until the target is found or the range is empty."
        ],
        code: [
            "function binarySearch(arr, target) {",
            "  let left = 0;",
            "  let right = arr.length - 1;",
            "  while (left <= right) {",
            "    let mid = Math.floor((left + right) / 2);",
            "    if (arr[mid] === target) return mid;",
            "    if (arr[mid] < target) {",
            "      left = mid + 1;",
            "    } else {",
            "      right = mid - 1;",
            "    }",
            "  }",
            "  return -1;",
            "}"
        ]
    }
};

// STATE

let originalArray = [45, 12, 78, 23, 56, 9, 34, 67];
let arr = [...originalArray];

let selectedAlgorithm = "bubble";

let frames = [];
let frameIndex = 0;

let timer = null;
let running = false;

let targetValue = 23;

// FRAME CREATOR

function createFrame(data = {}) {

    frames.push({
        array: [...arr],
        active: data.active || [],
        done: data.done || [],
        pivot: data.pivot ?? null,

        message: data.message || "",
        explanation: data.explanation || "",

        pass: data.pass ?? 0,
        i: data.i ?? "-",
        j: data.j ?? "-",

        comparisons: data.comparisons ?? 0,
        swaps: data.swaps ?? 0,

        line: data.line ?? 0
    });
}

// METRICS FOR FRAME GENERATION

let comparisons = 0;
let swaps = 0;
let passCount = 0;

// COMMON HELPERS

function swapValues(i, j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    swaps++;
}

function compareValues() {
    comparisons++;
}

function finishFrame(message = "Algorithm completed.") {
    createFrame({
        done: arr.map((_, i) => i),
        message,
        explanation: message,
        line: 0
    });
}

// ==========================================
// 1. BUBBLE SORT
// ==========================================

function generateBubbleSort() {

    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {

        let changed = false;
        passCount++;

        for (let j = 0; j < n - i - 1; j++) {

            compareValues();

            createFrame({
                active: [j, j + 1],
                pass: passCount,
                i,
                j,
                comparisons,
                swaps,
                line: 4,
                message: `Comparing ${arr[j]} and ${arr[j + 1]}.`,
                explanation:
                    `Kinukumpara natin ang ${arr[j]} at ${arr[j + 1]}. ` +
                    `Tinitingnan kung mas malaki ang nasa kaliwa.`
            });

            if (arr[j] > arr[j + 1]) {

                swapValues(j, j + 1);
                changed = true;

                createFrame({
                    active: [j, j + 1],
                    pass: passCount,
                    i,
                    j,
                    comparisons,
                    swaps,
                    line: 5,
                    message: `Swapped ${arr[j + 1]} and ${arr[j]}.`,
                    explanation:
                        `Mas malaki ang nasa kaliwa. ` +
                        `Kaya pinagpalit natin ang dalawang values.`
                });
            }
        }

        createFrame({
            done: [n - i - 1],
            pass: passCount,
            i,
            comparisons,
            swaps,
            line: 8,
            message: `Pass ${passCount} completed.`,
            explanation:
                `Tapos na ang Pass ${passCount}. ` +
                `Ang pinakamalaking natitirang value ay nasa tamang puwesto na.`
        });

        if (!changed) break;
    }

    finishFrame("Bubble Sort completed! All elements are sorted.");
}

// ==========================================
// 2. SELECTION SORT
// ==========================================

function generateSelectionSort() {

    let n = arr.length;

    for (let i = 0; i < n - 1; i++) {

        passCount++;

        let min = i;

        createFrame({
            active: [min],
            pass: passCount,
            i,
            j: min,
            line: 2,
            message: `Assuming ${arr[min]} is the minimum.`,
            explanation:
                `Ipinagpapalagay muna natin na ${arr[min]} ang pinakamaliit.`
        });

        for (let j = i + 1; j < n; j++) {

            compareValues();

            createFrame({
                active: [min, j],
                pass: passCount,
                i,
                j,
                comparisons,
                swaps,
                line: 4,
                message: `Comparing ${arr[j]} with ${arr[min]}.`,
                explanation:
                    `Kinukumpara ang ${arr[j]} sa kasalukuyang minimum na ${arr[min]}.`
            });

            if (arr[j] < arr[min]) {

                min = j;

                createFrame({
                    active: [min],
                    pass: passCount,
                    i,
                    j,
                    comparisons,
                    swaps,
                    line: 5,
                    message: `${arr[min]} is the new minimum.`,
                    explanation:
                        `Mas maliit ang value na ito. ` +
                        `Kaya ito na ang bagong minimum.`
                });
            }
        }

        if (min !== i) {

            swapValues(i, min);

            createFrame({
                active: [i, min],
                pass: passCount,
                i,
                j: min,
                comparisons,
                swaps,
                line: 8,
                message: "Minimum value placed in correct position.",
                explanation:
                    `Inilagay natin ang pinakamaliit na value sa position ${i}.`
            });
        }

        createFrame({
            done: Array.from({ length: i + 1 }, (_, k) => k),
            pass: passCount,
            i,
            comparisons,
            swaps,
            line: 9,
            message: `Position ${i} is completed.`,
            explanation: "Tapos na ang position na ito."
        });
    }

    finishFrame("Selection Sort completed!");
}

// ==========================================
// 3. INSERTION SORT
// ==========================================

function generateInsertionSort() {

    for (let i = 1; i < arr.length; i++) {

        passCount++;

        let key = arr[i];
        let j = i - 1;

        createFrame({
            active: [i],
            pass: passCount,
            i,
            j,
            line: 2,
            message: `Selected ${key} as the key.`,
            explanation:
                `Pinili natin ang ${key} bilang key na ilalagay sa tamang puwesto.`
        });

        while (j >= 0) {

            compareValues();

            createFrame({
                active: [j, j + 1],
                pass: passCount,
                i,
                j,
                comparisons,
                swaps,
                line: 4,
                message: `Comparing ${arr[j]} with key ${key}.`,
                explanation:
                    `Kinukumpara ang ${arr[j]} sa key na ${key}.`
            });

            if (arr[j] > key) {

                arr[j + 1] = arr[j];
                swaps++;

                createFrame({
                    active: [j, j + 1],
                    pass: passCount,
                    i,
                    j,
                    comparisons,
                    swaps,
                    line: 5,
                    message: `Moving ${arr[j]} one position right.`,
                    explanation:
                        `Mas malaki ang ${arr[j]} kaysa ${key}. ` +
                        `Ililipat natin ito sa kanan.`
                });

                j--;

            } else {
                break;
            }
        }

        arr[j + 1] = key;

        createFrame({
            active: [j + 1],
            done: Array.from({ length: i }, (_, k) => k),
            pass: passCount,
            i,
            j,
            comparisons,
            swaps,
            line: 8,
            message: `Inserted ${key} into position ${j + 1}.`,
            explanation:
                `Inilagay na natin ang ${key} sa tamang puwesto.`
        });
    }

    finishFrame("Insertion Sort completed!");
}

// ==========================================
// 4. QUICK SORT
// ==========================================

function generateQuickSort() {

    function quick(low, high) {

        if (low >= high) return;

        let pivot = arr[high];
        let i = low - 1;

        createFrame({
            pivot: high,
            active: [high],
            i: low,
            j: high,
            line: 2,
            message: `Selected ${pivot} as pivot.`,
            explanation:
                `Pinili natin ang ${pivot} bilang pivot. ` +
                `Ito ang magiging basehan ng paghahati.`
        });

        for (let j = low; j < high; j++) {

            compareValues();

            createFrame({
                active: [j],
                pivot: high,
                i,
                j,
                comparisons,
                swaps,
                line: 4,
                message: `Comparing ${arr[j]} with pivot ${pivot}.`,
                explanation:
                    `Kinukumpara ang ${arr[j]} sa pivot na ${pivot}.`
            });

            if (arr[j] < pivot) {

                i++;

                if (i !== j) {
                    swapValues(i, j);
                }

                createFrame({
                    active: [i, j],
                    pivot: high,
                    i,
                    j,
                    comparisons,
                    swaps,
                    line: 7,
                    message: `${arr[i]} placed in the smaller partition.`,
                    explanation:
                        `Mas maliit ang value kaysa pivot. ` +
                        `Inilalagay natin ito sa kaliwang bahagi.`
                });
            }
        }

        let pivotPosition = i + 1;

        if (pivotPosition !== high) {
            swapValues(pivotPosition, high);
        }

        createFrame({
            active: [pivotPosition],
            done: [pivotPosition],
            i: low,
            j: high,
            comparisons,
            swaps,
            line: 10,
            message: `Pivot placed at position ${pivotPosition}.`,
            explanation:
                `Nasa tamang puwesto na ang pivot na ${pivot}.`
        });

        quick(low, pivotPosition - 1);
        quick(pivotPosition + 1, high);
    }

    quick(0, arr.length - 1);

    finishFrame("Quick Sort completed!");
}

// ==========================================
// 5. COUNTING SORT
// ==========================================

function generateCountingSort() {

    const min = Math.min(...arr);
    const max = Math.max(...arr);

    const count = new Array(max - min + 1).fill(0);

    for (let i = 0; i < arr.length; i++) {

        count[arr[i] - min]++;

        compareValues();

        createFrame({
            active: [i],
            pass: 1,
            i,
            j: "-",
            comparisons,
            swaps,
            line: 5,
            message: `Counting the value ${arr[i]}.`,
            explanation:
                `Dinadagdagan natin ang frequency ng value na ${arr[i]}.`
        });
    }

    let index = 0;

    for (let i = 0; i < count.length; i++) {

        while (count[i] > 0) {

            arr[index] = i + min;

            createFrame({
                active: [index],
                pass: 2,
                i,
                j: index,
                comparisons,
                swaps,
                line: 9,
                message: `Placing ${arr[index]} in the sorted array.`,
                explanation:
                    `May natitirang bilang para sa value na ${i + min}. ` +
                    `Inilalagay natin ito sa output array.`
            });

            index++;
            count[i]--;
        }
    }

    finishFrame("Counting Sort completed!");
}

// ==========================================
// 6. RADIX SORT
// ==========================================

function generateRadixSort() {

    const max = Math.max(...arr);

    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {

        passCount++;

        let output = new Array(arr.length);
        let count = new Array(10).fill(0);

        for (let i = 0; i < arr.length; i++) {

            let digit = Math.floor(arr[i] / exp) % 10;

            count[digit]++;

            createFrame({
                active: [i],
                pass: passCount,
                i,
                comparisons,
                swaps,
                line: 7,
                message: `Reading digit ${digit} from ${arr[i]}.`,
                explanation:
                    `Kinukuha natin ang digit na ${digit} ng ${arr[i]}.`
            });
        }

        for (let i = 1; i < 10; i++) {
            count[i] += count[i - 1];
        }

        for (let i = arr.length - 1; i >= 0; i--) {

            let digit = Math.floor(arr[i] / exp) % 10;

            output[--count[digit]] = arr[i];

            createFrame({
                active: [i],
                pass: passCount,
                i,
                comparisons,
                swaps,
                line: 14,
                message: `Placing ${arr[i]} according to digit ${digit}.`,
                explanation:
                    `Inilalagay ang ${arr[i]} sa tamang puwesto batay sa digit na ${digit}.`
            });
        }

        arr = output;

        createFrame({
            done: arr.map((_, i) => i),
            pass: passCount,
            comparisons,
            swaps,
            line: 17,
            message: `Completed digit position ${exp}.`,
            explanation:
                `Tapos na ang sorting para sa digit position ${exp}.`
        });
    }

    finishFrame("Radix Sort completed!");
}

// ==========================================
// 7. MERGE SORT
// ==========================================

function generateMergeSort() {

    function mergeSort(left, right) {

        if (left >= right) return;

        const mid = Math.floor((left + right) / 2);

        createFrame({
            active: [left, mid, right],
            i: left,
            j: right,
            line: 2,
            message: `Dividing array from ${left} to ${right}.`,
            explanation:
                `Hinahati natin ang array sa mas maliliit na bahagi.`
        });

        mergeSort(left, mid);
        mergeSort(mid + 1, right);

        let leftPart = arr.slice(left, mid + 1);
        let rightPart = arr.slice(mid + 1, right + 1);

        let i = 0;
        let j = 0;
        let k = left;

        while (i < leftPart.length && j < rightPart.length) {

            compareValues();

            createFrame({
                active: [k],
                i,
                j,
                comparisons,
                swaps,
                line: 10,
                message: `Comparing ${leftPart[i]} and ${rightPart[j]}.`,
                explanation:
                    `Kinukumpara ang ${leftPart[i]} at ${rightPart[j]} bago pagsamahin.`
            });

            if (leftPart[i] <= rightPart[j]) {
                arr[k] = leftPart[i++];
            } else {
                arr[k] = rightPart[j++];
            }

            swaps++;

            createFrame({
                active: [k],
                i,
                j,
                comparisons,
                swaps,
                line: 12,
                message: `Placing ${arr[k]} into position ${k}.`,
                explanation:
                    `Inilalagay ang ${arr[k]} sa tamang posisyon.`
            });

            k++;
        }

        while (i < leftPart.length) {
            arr[k] = leftPart[i++];
            swaps++;
            createFrame({
                active: [k],
                comparisons,
                swaps,
                line: 16,
                message: `Copying remaining value ${arr[k]}.`,
                explanation: "Kinokopya ang natitirang value sa kaliwang bahagi."
            });
            k++;
        }

        while (j < rightPart.length) {
            arr[k] = rightPart[j++];
            swaps++;
            createFrame({
                active: [k],
                comparisons,
                swaps,
                line: 17,
                message: `Copying remaining value ${arr[k]}.`,
                explanation: "Kinokopya ang natitirang value sa kanang bahagi."
            });
            k++;
        }

        createFrame({
            done: Array.from(
                { length: right - left + 1 },
                (_, index) => left + index
            ),
            comparisons,
            swaps,
            message: "Two sections have been merged.",
            explanation: "Matagumpay na pinagsama ang dalawang sorted sections."
        });
    }

    mergeSort(0, arr.length - 1);

    finishFrame("Merge Sort completed!");
}

// ==========================================
// 8. LINEAR SEARCH
// ==========================================

function generateLinearSearch() {

    const target = targetValue;

    for (let i = 0; i < arr.length; i++) {

        compareValues();

        createFrame({
            active: [i],
            i,
            j: "-",
            comparisons,
            swaps,
            line: 2,
            message: `Checking ${arr[i]} against target ${target}.`,
            explanation:
                `Sinusuri natin ang ${arr[i]}. ` +
                `Hinahanap natin ang target na ${target}.`
        });

        if (arr[i] === target) {

            createFrame({
                active: [i],
                done: [i],
                i,
                comparisons,
                swaps,
                line: 3,
                message: `Target ${target} found at index ${i}!`,
                explanation:
                    `Nahanap na natin ang ${target} sa index ${i}.`
            });

            finishFrame(`Search successful! Target found at index ${i}.`);
            return;
        }
    }

    finishFrame(`Target ${target} was not found in the array.`);
}

// ==========================================
// 9. BINARY SEARCH
// ==========================================

function generateBinarySearch() {

    const target = targetValue;

    // Binary Search requires a sorted array.
    arr.sort((a, b) => a - b);

    createFrame({
        done: arr.map((_, i) => i),
        line: 0,
        message: "Array prepared in ascending order.",
        explanation:
            "Inayos muna natin ang array dahil kailangan sorted ang data sa Binary Search."
    });

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {

        const mid = Math.floor((left + right) / 2);

        compareValues();

        createFrame({
            active: [mid],
            i: left,
            j: right,
            comparisons,
            swaps,
            line: 4,
            message: `Middle value is ${arr[mid]}.`,
            explanation:
                `Ang middle index ay ${mid}, at ang value nito ay ${arr[mid]}.`
        });

        if (arr[mid] === target) {

            createFrame({
                active: [mid],
                done: [mid],
                i: left,
                j: right,
                comparisons,
                swaps,
                line: 5,
                message: `Target ${target} found at index ${mid}!`,
                explanation:
                    `Nahanap natin ang target na ${target} sa index ${mid}.`
            });

            finishFrame(`Binary Search successful! Target found at index ${mid}.`);
            return;
        }

        if (arr[mid] < target) {

            left = mid + 1;

            createFrame({
                active: [mid],
                i: left,
                j: right,
                comparisons,
                swaps,
                line: 7,
                message: "Searching the right half.",
                explanation:
                    `${arr[mid]} ay mas maliit kaysa ${target}. ` +
                    `Kaya sa kanang bahagi tayo maghahanap.`
            });

        } else {

            right = mid - 1;

            createFrame({
                active: [mid],
                i: left,
                j: right,
                comparisons,
                swaps,
                line: 9,
                message: "Searching the left half.",
                explanation:
                    `${arr[mid]} ay mas malaki kaysa ${target}. ` +
                    `Kaya sa kaliwang bahagi tayo maghahanap.`
            });
        }
    }

    finishFrame(`Target ${target} was not found.`);
}

// ==========================================
// GENERATE ALGORITHM FRAMES
// ==========================================

function generateFrames() {

    stopAnimation();

    frames = [];
    frameIndex = 0;

    comparisons = 0;
    swaps = 0;
    passCount = 0;

    arr = [...originalArray];

    if (selectedAlgorithm === "bubble") generateBubbleSort();
    if (selectedAlgorithm === "selection") generateSelectionSort();
    if (selectedAlgorithm === "insertion") generateInsertionSort();
    if (selectedAlgorithm === "quick") generateQuickSort();
    if (selectedAlgorithm === "counting") generateCountingSort();
    if (selectedAlgorithm === "radix") generateRadixSort();
    if (selectedAlgorithm === "merge") generateMergeSort();
    if (selectedAlgorithm === "linear") generateLinearSearch();
    if (selectedAlgorithm === "binary") generateBinarySearch();

    renderFrame(0);
    updateButtons();
}

// ==========================================
// RENDER VISUALIZATION
// ==========================================

function renderFrame(index) {

    if (!frames.length) return;

    frameIndex = Math.max(0, Math.min(index, frames.length - 1));

    const frame = frames[frameIndex];

    barsEl.innerHTML = "";

    barsEl.classList.toggle("dense", frame.array.length > 20);

    const maxValue = Math.max(1, ...frame.array);
    const minValue = Math.min(0, ...frame.array);

    frame.array.forEach((value, i) => {

        const bar = document.createElement("div");
        bar.className = "bar";

        // Keep negative values visible too.
        const range = Math.max(1, maxValue - minValue);
        const height = 15 + ((value - minValue) / range) * 75;

        bar.style.height = height + "%";

        if (frame.active.includes(i)) {
            bar.classList.add("compare");
        }

        if (frame.done.includes(i)) {
            bar.classList.remove("compare");
            bar.classList.add("done");
        }

        if (frame.pivot === i) {
            bar.classList.add("pivot");
        }

        const label = document.createElement("span");
        label.textContent = value;

        bar.appendChild(label);
        barsEl.appendChild(bar);
    });

    arrayText.textContent = "[" + frame.array.join(", ") + "]";

    stepCountEl.textContent = frameIndex;
    passesEl.textContent = frame.pass;
    comparesEl.textContent = frame.comparisons;
    swapsEl.textContent = frame.swaps;

    viEl.textContent = frame.i;
    vjEl.textContent = frame.j;
    vstepEl.textContent = frameIndex;

    statusEl.textContent = frame.message;
    explainEl.textContent = frame.explanation;

    progressBar.style.width =
        (frameIndex / Math.max(1, frames.length - 1)) * 100 + "%";

    updateCodeHighlight(frame.line);

    addLog(frame);
}

// ==========================================
// EXECUTION HISTORY
// ==========================================

let lastLoggedFrame = -1;

function addLog(frame) {

    if (frameIndex === 0) {
        logEl.innerHTML = "";
        lastLoggedFrame = -1;
    }

    if (frameIndex <= lastLoggedFrame) return;

    const entry = document.createElement("p");

    entry.textContent =
        `Step ${frameIndex}: ${frame.message}`;

    logEl.prepend(entry);

    lastLoggedFrame = frameIndex;

    while (logEl.children.length > 40) {
        logEl.removeChild(logEl.lastChild);
    }
}

// ==========================================
// SOURCE CODE DISPLAY
// ==========================================

function updateCodeDisplay() {

    const code = ALGORITHMS[selectedAlgorithm].code;

    codeTitle.textContent = selectedAlgorithm + "-sort.js";

    if (
        selectedAlgorithm === "linear" ||
        selectedAlgorithm === "binary"
    ) {
        codeTitle.textContent = selectedAlgorithm + "-search.js";
    }

    sourceCode.innerHTML = "";

    code.forEach((line, index) => {

        const lineEl = document.createElement("span");

        lineEl.className = "code-line";
        lineEl.dataset.line = index;

        lineEl.textContent =
            String(index + 1).padStart(2, "0") + "  " + line;

        sourceCode.appendChild(lineEl);
    });
}

function updateCodeHighlight(line) {

    const lines = sourceCode.querySelectorAll(".code-line");

    lines.forEach((element, index) => {
        element.classList.toggle(
            "current",
            index === line
        );
    });

    const current = sourceCode.querySelector(".current");

    if (current) {
        current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
        });
    }
}

// ==========================================
// UPDATE ALGORITHM INFORMATION
// ==========================================

function updateAlgorithmInfo() {

    const info = ALGORITHMS[selectedAlgorithm];

    algorithmTitle.textContent = info.name;
    algorithmDescription.textContent = info.description;

    $("bestComplexity").textContent = info.best;
    $("averageComplexity").textContent = info.average;
    $("worstComplexity").textContent = info.worst;
    $("spaceComplexity").textContent = info.space;

    $("tableBest").textContent = info.best;
    $("tableAverage").textContent = info.average;
    $("tableWorst").textContent = info.worst;
    $("tableSpace").textContent = info.space;

    howList.innerHTML = "";

    info.steps.forEach((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        howList.appendChild(li);
    });

    inputHint.textContent =
        selectedAlgorithm === "radix"
            ? "Radix Sort accepts non-negative whole numbers only."
            : selectedAlgorithm === "binary"
            ? "Binary Search automatically sorts the array first. Enter a target value when prompted."
            : "Enter whole numbers separated by commas.";

    updateCodeDisplay();
}

// ==========================================
// SELECT ALGORITHM
// ==========================================

function selectAlgorithm(name) {

    if (!ALGORITHMS[name]) return;

    stopAnimation();

    selectedAlgorithm = name;

    document.querySelectorAll(".algorithm-card").forEach(card => {
        card.classList.toggle(
            "selected",
            card.dataset.algorithm === name
        );
    });

    updateAlgorithmInfo();
    generateFrames();

    statusEl.textContent =
        ALGORITHMS[name].name + " is ready. Press Play to begin.";
}

// ==========================================
// PLAY / PAUSE / RESET
// ==========================================

function getDelay() {
    return SPEEDS[Number(speedInput.value) - 1].ms;
}

function stopAnimation() {

    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }

    running = false;
}

function playAnimation() {

    if (running) return;

    if (frameIndex >= frames.length - 1) {
        renderFrame(0);
    }

    running = true;

    timer = setInterval(() => {

        if (frameIndex >= frames.length - 1) {

            stopAnimation();
            updateButtons();

            statusEl.textContent += " Animation finished!";
            return;
        }

        renderFrame(frameIndex + 1);

    }, getDelay());

    updateButtons();
}

function pauseAnimation() {

    stopAnimation();
    updateButtons();
}

function resetAnimation() {

    stopAnimation();
    renderFrame(0);
    updateButtons();

    statusEl.textContent = "Animation reset. Ready to start.";
}

// ==========================================
// BUTTON STATES
// ==========================================

function updateButtons() {

    startBtn.disabled =
        running || frameIndex >= frames.length - 1;

    pauseBtn.disabled = !running;

    resetBtn.disabled = false;

    backBtn.disabled =
        running || frameIndex === 0;

    stepBtn.disabled =
        running || frameIndex >= frames.length - 1;

    pauseBtn.textContent = running ? "Ⅱ Pause" : "Ⅱ Pause";
}

// ==========================================
// RANDOM ARRAY
// ==========================================

function generateRandomArray() {

    stopAnimation();

    const size = Number(sizeInput.value);

    originalArray = Array.from(
        { length: size },
        () => Math.floor(Math.random() * 90) + 10
    );

    customInput.value = originalArray.join(", ");

    generateFrames();
}

// ==========================================
// APPLY CUSTOM INPUT
// ==========================================

function applyCustomInput() {

    stopAnimation();

    const values = customInput.value
        .split(",")
        .map(value => value.trim());

    if (
        values.length < 2 ||
        values.some(value => value === "")
    ) {
        alert("Please enter at least two numbers separated by commas.");
        return;
    }

    const parsed = values.map(Number);

    if (
        parsed.some(value => !Number.isSafeInteger(value))
    ) {
        alert("Please enter valid whole numbers only.");
        return;
    }

    if (parsed.length > 25) {
        alert("Maximum of 25 elements is allowed.");
        return;
    }

    if (
        selectedAlgorithm === "radix" &&
        parsed.some(value => value < 0)
    ) {
        alert("Radix Sort accepts non-negative numbers only.");
        return;
    }

    if (
        selectedAlgorithm === "radix" &&
        Math.max(...parsed) > 999999
    ) {
        alert("For Radix Sort, maximum number is 999999.");
        return;
    }

    if (
        selectedAlgorithm === "counting" &&
        Math.max(...parsed) - Math.min(...parsed) > 10000
    ) {
        alert("The value range is too large for this Counting Sort demo.");
        return;
    }

    originalArray = [...parsed];

    sizeInput.value = parsed.length;
    sizeOut.textContent = parsed.length;

    generateFrames();

    statusEl.textContent = "Custom array applied successfully.";
}

// ==========================================
// CATEGORY FILTER
// ==========================================

document.querySelectorAll(".category-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        document.querySelectorAll(".algorithm-card").forEach(card => {

            const name = card.dataset.algorithm;

            const show =
                category === "all" ||
                ALGORITHMS[name].category === category;

            card.style.display = show ? "flex" : "none";
        });
    });
});

// ==========================================
// ALGORITHM CARD EVENTS
// ==========================================

algorithmGrid.addEventListener("click", event => {

    const card = event.target.closest(".algorithm-card");

    if (!card) return;

    selectAlgorithm(card.dataset.algorithm);
});

// ==========================================
// MAIN BUTTON EVENTS
// ==========================================

startBtn.addEventListener("click", playAnimation);

pauseBtn.addEventListener("click", pauseAnimation);

resetBtn.addEventListener("click", resetAnimation);

randomBtn.addEventListener("click", generateRandomArray);

applyBtn.addEventListener("click", applyCustomInput);

// STEP FORWARD

stepBtn.addEventListener("click", () => {

    if (running) return;

    if (frameIndex < frames.length - 1) {
        renderFrame(frameIndex + 1);
    }

    updateButtons();
});

// STEP BACKWARD

backBtn.addEventListener("click", () => {

    if (running) return;

    if (frameIndex > 0) {
        renderFrame(frameIndex - 1);
    }

    updateButtons();
});

// ==========================================
// SPEED CONTROL
// ==========================================

speedInput.addEventListener("input", () => {

    const speed = SPEEDS[Number(speedInput.value) - 1];

    speedOut.textContent = speed.label;

    if (running) {
        stopAnimation();
        playAnimation();
    }
});

// ==========================================
// ARRAY SIZE CONTROL
// ==========================================

sizeInput.addEventListener("input", () => {

    sizeOut.textContent = sizeInput.value;

    generateRandomArray();
});

// ==========================================
// COPY SOURCE CODE
// ==========================================

copyCodeBtn.addEventListener("click", async () => {

    const code = ALGORITHMS[selectedAlgorithm].code.join("\n");

    try {
        await navigator.clipboard.writeText(code);

        copyCodeBtn.textContent = "Copied!";

        setTimeout(() => {
            copyCodeBtn.textContent = "Copy Code";
        }, 1500);

    } catch (error) {
        alert("Unable to copy. Please select the code manually.");
    }
});

// ==========================================
// MOBILE NAVIGATION
// ==========================================

$("menuToggle").addEventListener("click", () => {
    $("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        $("navLinks").classList.remove("open");
    });
});

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

function initialize() {

    sizeOut.textContent = sizeInput.value;
    speedOut.textContent = SPEEDS[2].label;

    updateAlgorithmInfo();
    generateFrames();

    updateButtons();
}

initialize();

// ==========================================
// FLOW: START -> PILI NG ALGORITHM -> PLAY
// ==========================================

(function stepFlow() {

    const navbar = document.querySelector(".navbar");
    const mainEl = $("home");
    const runSections = document.querySelectorAll('[data-step="run"]');

    let started = false;
    let runShown = false;

    // 1) START: ilabas ang navbar at ang pamimilian ng algorithm
    function showLibrary() {

        if (!started) {
            started = true;
            navbar.classList.remove("is-hidden");
            mainEl.classList.remove("is-hidden");
        }

        setTimeout(() => {
            mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
    }

    // 2) PILI NG ALGORITHM: ilabas ang visualizer at controls
    function showVisualizer() {

        if (runShown) return;
        runShown = true;

        runSections.forEach(section => {
            section.classList.remove("is-hidden");
        });

        setTimeout(() => {
            $("currentAlgorithm").scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 80);
    }

    $("heroStartBtn").addEventListener("click", showLibrary);

    $("heroTeamBtn").addEventListener("click", () => {
        $("team").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    algorithmGrid.addEventListener("click", event => {
        if (event.target.closest(".algorithm-card")) {
            showVisualizer();
        }
    });

})();

// ==========================================
// TEAM FLIP CARDS (CLICK PARA MAG-FLIP)
// ==========================================

document.querySelectorAll(".flip-card").forEach(card => {

    const toggleFlip = () => card.classList.toggle("flipped");

    card.addEventListener("click", toggleFlip);

    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleFlip();
        }
    });
});