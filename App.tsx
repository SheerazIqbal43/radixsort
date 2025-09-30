import React, { useState, useEffect, useCallback } from 'react';
import { SortStep } from './types';
import { getDigit } from './utils';
import Controls from './components/Controls';
import ExplanationBox from './components/ExplanationBox';
import VisualizationArea from './components/VisualizationArea';
import BucketsArea from './components/BucketsArea';
import StepperControls from './components/StepperControls';

function App() {
    const [arraySize, setArraySize] = useState(10);
    const [maxDigits, setMaxDigits] = useState(3);
    const [sortHistory, setSortHistory] = useState<SortStep[]>([]);
    const [currentStateIndex, setCurrentStateIndex] = useState(0);
    const [initialArray, setInitialArray] = useState<number[]>([]);

    const precalculateSortHistory = useCallback((currentInitialArray: number[]): SortStep[] => {
        const history: SortStep[] = [];
        let currentArray = [...currentInitialArray];
        const maxVal = Math.max(...currentArray);
        const maxDigitsInArray = isFinite(maxVal) ? maxVal.toString().length : 0;

        history.push({
            array: [...currentArray],
            buckets: Array.from({ length: 10 }, () => []),
            explanation: 'Initial unsorted array.',
            pass: -1,
            distributingIndex: -1,
            collectingBucket: -1,
            maxDigitsInArray: maxDigitsInArray,
        });

        for (let d = 0; d < maxDigitsInArray; d++) {
            const buckets: number[][] = Array.from({ length: 10 }, () => []);
            history.push({
                array: [...currentArray],
                buckets: JSON.parse(JSON.stringify(buckets)),
                explanation: `Pass ${d + 1}: Sorting by the ${d === 0 ? "ones" : d === 1 ? "tens" : "hundreds"} digit. Starting distribution.`,
                pass: d,
                distributingIndex: -1,
                collectingBucket: -1,
                maxDigitsInArray: maxDigitsInArray,
            });

            for (let i = 0; i < currentArray.length; i++) {
                const num = currentArray[i];
                const digit = getDigit(num, d);
                buckets[digit].push(num);
                history.push({
                    array: [...currentArray],
                    buckets: JSON.parse(JSON.stringify(buckets)),
                    explanation: `Pass ${d + 1}: Moved ${num} to bucket ${digit}.`,
                    pass: d,
                    distributingIndex: i,
                    collectingBucket: -1,
                    maxDigitsInArray: maxDigitsInArray,
                });
            }

            let collectedArray: number[] = [];
            history.push({
                array: [...collectedArray],
                buckets: JSON.parse(JSON.stringify(buckets)),
                explanation: `Pass ${d + 1}: Distribution complete. Starting collection.`,
                pass: d,
                distributingIndex: -1,
                collectingBucket: -1,
                maxDigitsInArray: maxDigitsInArray,
            });

            for (let i = 0; i < 10; i++) {
                for (const num of buckets[i]) {
                    collectedArray.push(num);
                    history.push({
                        array: [...collectedArray],
                        buckets: JSON.parse(JSON.stringify(buckets)),
                        explanation: `Pass ${d + 1}: Collected ${num} from bucket ${i}.`,
                        pass: d,
                        distributingIndex: -1,
                        collectingBucket: i,
                        maxDigitsInArray: maxDigitsInArray,
                    });
                }
            }
            currentArray = collectedArray;
        }

        history.push({
            array: [...currentArray],
            buckets: Array.from({ length: 10 }, () => []),
            explanation: 'Array is sorted!',
            pass: -1,
            distributingIndex: -1,
            collectingBucket: -1,
            maxDigitsInArray: maxDigitsInArray,
        });
        
        return history;
    }, []);

    const generateNewArray = useCallback(() => {
        const maxVal = Math.pow(10, maxDigits) - 1;
        const minVal = maxDigits > 1 ? Math.pow(10, maxDigits - 1) : 0;
        const newArray = Array.from({ length: arraySize }, () =>
            Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal
        );
        setInitialArray(newArray);
        const newHistory = precalculateSortHistory(newArray);
        setSortHistory(newHistory);
        setCurrentStateIndex(0);
    }, [arraySize, maxDigits, precalculateSortHistory]);

    useEffect(() => {
        generateNewArray();
    }, [generateNewArray]);

    const handleForward = () => {
        if (currentStateIndex < sortHistory.length - 1) {
            setCurrentStateIndex(prev => prev + 1);
        }
    };

    const handleBackward = () => {
        if (currentStateIndex > 0) {
            setCurrentStateIndex(prev => prev - 1);
        }
    };

    const handleReset = () => {
        setCurrentStateIndex(0);
    };

    const currentState = sortHistory[currentStateIndex];

    return (
        <div id="app">
            <header>
                <h1>Radix Sort</h1>
                <div className="complexity-info">
                    <span>Time: O(d * (n + b))</span>
                    <span>Space: O(n + b)</span>
                </div>
            </header>

            <main>
                <Controls
                    arraySize={arraySize}
                    onArraySizeChange={setArraySize}
                    maxDigits={maxDigits}
                    onMaxDigitsChange={setMaxDigits}
                    onGenerate={generateNewArray}
                />

                {currentState && <ExplanationBox explanation={currentState.explanation} />}

                {currentState && (
                    <VisualizationArea
                        array={currentState.array}
                        initialArray={initialArray}
                        distributingIndex={currentState.distributingIndex}
                        pass={currentState.pass}
                        maxDigitsInArray={currentState.maxDigitsInArray}
                    />
                )}

                {currentState && (
                     <BucketsArea
                        buckets={currentState.buckets}
                        pass={currentState.pass}
                        maxDigitsInArray={currentState.maxDigitsInArray}
                    />
                )}

                <StepperControls
                    onBackward={handleBackward}
                    onForward={handleForward}
                    onReset={handleReset}
                    canGoBackward={currentStateIndex > 0}
                    canGoForward={currentStateIndex < sortHistory.length - 1}
                    canReset={sortHistory.length > 0}
                />
            </main>
            
            <footer>
                <p>Created by Sheeraz Iqbal</p>
            </footer>
        </div>
    );
}

export default App;
