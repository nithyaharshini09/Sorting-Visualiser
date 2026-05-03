/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AlgorithmType = 'bubble' | 'selection' | 'insertion';

export interface ArrayElement {
  id: number;
  value: number;
}

export interface Step {
  array: ArrayElement[];
  highlights: number[]; // Indices currently being compared/swapped
  swappedIndices: number[]; // Indices that were just swapped
  comparisonCount: number;
  swapCount: number;
  description: string;
}

export interface AlgorithmInfo {
  name: string;
  bestCase: string;
  averageCase: string;
  worstCase: string;
  description: string;
}
