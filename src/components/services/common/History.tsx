import React from 'react';

// Define the types of the props
interface HistoryProps {
    heading: string;
    highlight: string;
    description1: string;
    description2: string;
}

const History: React.FC<HistoryProps> = ({ heading, highlight, description1, description2 }) => {
    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center'>
                {heading}
                <span className='text-gradient'> {highlight}</span>
            </h2>
            <div className='py-5 md:px-12  lg:px-24 font-light '>
                <p className='lg:text-base md:text-sm text-xs text-[#3A3A3A]  text-justify '>{description1}</p>
                <p className='lg:text-base md:text-sm text-xs text-[#3A3A3A] py-4 text-justify '>{description2}</p>
            </div>
        </div>
    );
}

export default History;
