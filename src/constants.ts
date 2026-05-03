/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlgorithmInfo, AlgorithmType } from './types';

export const ALGORITHMS: Record<AlgorithmType, AlgorithmInfo> = {
  bubble: {
    name: 'Bubble Sort',
    bestCase: 'O(n)',
    averageCase: 'O(n²)',
    worstCase: 'O(n²)',
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
  },
  selection: {
    name: 'Selection Sort',
    bestCase: 'O(n²)',
    averageCase: 'O(n²)',
    worstCase: 'O(n²)',
    description: 'Divides the input list into two parts: a sorted sublist of items which is built up from left to right and a sublist of the remaining unsorted items.',
  },
  insertion: {
    name: 'Insertion Sort',
    bestCase: 'O(n)',
    averageCase: 'O(n²)',
    worstCase: 'O(n²)',
    description: 'Builds the final sorted array one item at a time by taking one element from the unsorted part and inserting it into its correct position in the sorted part.',
  },
};

export const INITIAL_ARRAY_SIZE = 15;
export const MIN_VALUE = 5;
export const MAX_VALUE = 100;
export const DEFAULT_SPEED = 200; // Slower default
