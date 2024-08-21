import React, { ReactNode } from 'react';

interface HeadingProps {
    startText: string;
    endText: string;
    HighLighterComponent?: ReactNode;
}

const Heading: React.FC<HeadingProps> = ({ startText, endText, HighLighterComponent }) => {
    return (
        <div className='text-center'>
            <span className='font-bold text-4xl relative'>
                {startText}
                <span className='text-primary-300 ml-2'>{endText}</span>
                {HighLighterComponent}
            </span>
        </div>
    );
}

export default Heading;
