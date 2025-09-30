import React from 'react';

interface StepperControlsProps {
    onBackward: () => void;
    onForward: () => void;
    onReset: () => void;
    canGoBackward: boolean;
    canGoForward: boolean;
    canReset: boolean;
}

const StepperControls: React.FC<StepperControlsProps> = ({
    onBackward,
    onForward,
    onReset,
    canGoBackward,
    canGoForward,
    canReset,
}) => {
    return (
        <div className="stepper-controls">
            <button id="backward-btn" onClick={onBackward} disabled={!canGoBackward}>
                Backward
            </button>
            <button id="forward-btn" onClick={onForward} disabled={!canGoForward}>
                Forward
            </button>
            <button id="reset-btn" onClick={onReset} disabled={!canReset}>
                Reset
            </button>
        </div>
    );
};

export default StepperControls;
