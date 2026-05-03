/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Step, ArrayElement } from '../types';

export function bubbleSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;

  // Initial state
  steps.push({
    array: [...arr],
    highlights: [],
    swappedIndices: [],
    comparisonCount: 0,
    swapCount: 0,
    description: 'Initial array',
  });

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      comparisons++;
      
      // Comparison step
      steps.push({
        array: [...arr],
        highlights: [j, j + 1],
        swappedIndices: [],
        comparisonCount: comparisons,
        swapCount: swaps,
        description: `Comparing ${arr[j].value} and ${arr[j+1].value}`,
      });

      if (arr[j].value > arr[j + 1].value) {
        swaps++;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        
        // Swap step
        steps.push({
          array: [...arr],
          highlights: [j, j + 1],
          swappedIndices: [j, j + 1],
          comparisonCount: comparisons,
          swapCount: swaps,
          description: `Swapped ${arr[j+1].value} and ${arr[j].value}`,
        });
      }
    }
  }

  // Final step
  steps.push({
    array: [...arr],
    highlights: [],
    swappedIndices: [],
    comparisonCount: comparisons,
    swapCount: swaps,
    description: 'Array is sorted!',
  });

  return steps;
}

export function selectionSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: [...arr],
    highlights: [],
    swappedIndices: [],
    comparisonCount: 0,
    swapCount: 0,
    description: 'Initial array',
  });

  for (let i = 0; i < arr.length; i++) {
    let minIdx = i;
    
    for (let j = i + 1; j < arr.length; j++) {
      comparisons++;
      steps.push({
        array: [...arr],
        highlights: [minIdx, j],
        swappedIndices: [],
        comparisonCount: comparisons,
        swapCount: swaps,
        description: `Checking if ${arr[j].value} is smaller than current minimum ${arr[minIdx].value}`,
      });

      if (arr[j].value < arr[minIdx].value) {
        minIdx = j;
        steps.push({
          array: [...arr],
          highlights: [minIdx],
          swappedIndices: [],
          comparisonCount: comparisons,
          swapCount: swaps,
          description: `New minimum found: ${arr[minIdx].value}`,
        });
      }
    }

    if (minIdx !== i) {
      swaps++;
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({
        array: [...arr],
        highlights: [i, minIdx],
        swappedIndices: [i, minIdx],
        comparisonCount: comparisons,
        swapCount: swaps,
        description: `Swapped current position ${i} with minimum element ${arr[i].value}`,
      });
    }
  }

  steps.push({
    array: [...arr],
    highlights: [],
    swappedIndices: [],
    comparisonCount: comparisons,
    swapCount: swaps,
    description: 'Array is sorted!',
  });

  return steps;
}

export function insertionSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: [...arr],
    highlights: [],
    swappedIndices: [],
    comparisonCount: 0,
    swapCount: 0,
    description: 'Initial array',
  });

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    steps.push({
      array: [...arr],
      highlights: [i],
      swappedIndices: [],
      comparisonCount: comparisons,
      swapCount: swaps,
      description: `Picking ${key.value} to insert into sorted sub-array`,
    });

    while (j >= 0 && arr[j].value > key.value) {
      comparisons++;
      swaps++; 
      arr[j + 1] = arr[j];
      
      steps.push({
        array: [...arr],
        highlights: [j, j + 1],
        swappedIndices: [j, j + 1],
        comparisonCount: comparisons,
        swapCount: swaps,
        description: `Shifting ${arr[j].value} to the right`,
      });
      j--;
    }
    
    if (j >= 0) comparisons++;

    arr[j + 1] = key;
    steps.push({
      array: [...arr],
      highlights: [j + 1],
      swappedIndices: [j + 1],
      comparisonCount: comparisons,
      swapCount: swaps,
      description: `Inserted ${key.value} at index ${j + 1}`,
    });
  }

  steps.push({
    array: [...arr],
    highlights: [],
    swappedIndices: [],
    comparisonCount: comparisons,
    swapCount: swaps,
    description: 'Array is sorted!',
  });

  return steps;
}
