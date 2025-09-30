export interface SortStep {
    array: number[];
    buckets: number[][];
    explanation: string;
    pass: number;
    distributingIndex: number;
    collectingBucket: number;
    maxDigitsInArray: number;
}
