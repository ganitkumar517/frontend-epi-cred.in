import React from 'react'

interface HeadingProps {
    startText: string;
    endText: string;
    HighLighterComponent?: React.ReactNode;
}

const Heading: React.FC<HeadingProps> = ({ startText, endText, HighLighterComponent }) => {
    return (
        <div className='text-center wow animate__animated animate__fadeInUp'>
            <span className='text-[#3A3A3A] font-bold lg:text-4xl xl:text-4xl text-2xl relative'>
                {startText}
                <span className='text-gradient ml-2'>{endText}</span>
                {HighLighterComponent}
            </span>
        </div>
    )
}

export default Heading;
