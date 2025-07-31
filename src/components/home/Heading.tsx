import React from 'react'

interface HeadingProps {
    startText: string;
    endText: string;
    HighLighterComponent?: React.ReactNode;
}

const Heading: React.FC<HeadingProps> = ({ startText, endText, HighLighterComponent }) => {
    return (
        <div className='text-center  '>
            <h2 className='text-[#3A3A3A] font-bold lg:text-3xl md:text-2xl text-base relative'>
                {startText}
                <h2 className='text-gradient ml-2 inline'>{endText}</h2>
                {HighLighterComponent}
            </h2>
        </div>
    )
}

export default Heading;
