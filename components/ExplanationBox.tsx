import React from 'react';

interface ExplanationBoxProps {
    explanation: string;
}

const ExplanationBox: React.FC<ExplanationBoxProps> = ({ explanation }) => {
    return (
        <div id="explanation-box">
            <p id="explanation-text">{explanation}</p>
        </div>
    );
};

export default ExplanationBox;
