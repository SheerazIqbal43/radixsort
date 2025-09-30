import React from 'react';
import { formatNumber } from '../utils';

interface VisualizationAreaProps {
    array: number[];
    initialArray: number[];
    distributingIndex: number;
    pass: number;
    maxDigitsInArray: number;
}

const VisualizationArea: React.FC<VisualizationAreaProps> = ({
    array,
    initialArray,
    distributingIndex,
    pass,
    maxDigitsInArray,
}) => {
    const maxVal = Math.max(...initialArray);

    return (
        <div id="visualization-area" aria-live="polite">
            {array.map((num, index) => {
                const classNames = ['bar'];
                if (distributingIndex === index) classNames.push('highlight');
                if (distributingIndex > -1 && distributingIndex >= index) classNames.push('faded');
                
                return (
                    <div
                        key={`${num}-${index}`}
                        className={classNames.join(' ')}
                        style={{ height: `${(num / maxVal) * 100}%` }}
                        dangerouslySetInnerHTML={{ __html: formatNumber(num, pass, maxDigitsInArray) }}
                    />
                );
            })}
        </div>
    );
};

export default VisualizationArea;
