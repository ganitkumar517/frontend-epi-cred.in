import React from 'react'

interface HeadingProps {
    startText: string;
    endText: string;
}

const Heading: React.FC<HeadingProps> = ({ startText, endText }) => {
    return (
        <div className='text-center  '>
            <h2 className='text-[#3A3A3A] font-bold lg:text-4xl md:text-2xl text-xl relative'>
                {startText}
                <h2 className=' inline text-[#9D51FF]'>{endText}</h2>

            </h2>
        </div>
    )
}

export default Heading;
