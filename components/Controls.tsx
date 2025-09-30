import React from 'react';

interface ControlsProps {
    arraySize: number;
    onArraySizeChange: (value: number) => void;
    maxDigits: number;
    onMaxDigitsChange: (value: number) => void;
    onGenerate: () => void;
}

const Controls: React.FC<ControlsProps> = ({
    arraySize,
    onArraySizeChange,
    maxDigits,
    onMaxDigitsChange,
    onGenerate
}) => {
    return (
        <div className="controls-container">
            <div className="control-group">
                <label htmlFor="array-size">Array Size: <span id="array-size-value">{arraySize}</span></label>
                <input
                    type="range"
                    id="array-size"
                    min="5"
                    max="30"
                    value={arraySize}
                    onChange={(e) => onArraySizeChange(Number(e.target.value))}
                    aria-label="Array Size"
                />
            </div>
            <div className="control-group">
                <label htmlFor="max-digits">Max Digits: <span id="max-digits-value">{maxDigits}</span></label>
                <input
                    type="range"
                    id="max-digits"
                    min="2"
                    max="4"
                    value={maxDigits}
                    onChange={(e) => onMaxDigitsChange(Number(e.target.value))}
                    aria-label="Maximum Digits"
                />
            </div>
            <button id="generate-btn" className="primary-btn" onClick={onGenerate}>
                Generate New Array
            </button>
        </div>
    );
};

export default Controls;
