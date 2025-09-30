import React from 'react';
import { formatNumber } from '../utils';

interface BucketsAreaProps {
    buckets: number[][];
    pass: number;
    maxDigitsInArray: number;
}

const BucketsArea: React.FC<BucketsAreaProps> = ({ buckets, pass, maxDigitsInArray }) => {
    return (
        <div id="buckets-area" aria-live="polite">
            <h2>Buckets</h2>
            <div id="buckets-container">
                {buckets.map((bucket, i) => (
                    <div key={i} className="bucket" data-label={i}>
                        {bucket.map((num, j) => (
                            <div
                                key={`${num}-${j}`}
                                className="bucket-item"
                                dangerouslySetInnerHTML={{ __html: formatNumber(num, pass, maxDigitsInArray) }}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BucketsArea;
