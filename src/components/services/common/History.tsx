import React from 'react';

// Define the types of the props
interface HistoryProps {
    heading: string;
    highlight: string;
    description1: string;
    description2?: string;
}

const History: React.FC<HistoryProps> = ({ heading, highlight, description1, description2 }) => {
    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h2 className='md:text-3xl text-2xl  font-bold text-center'>
                {heading}
                <span className='text-gradient'> {highlight}</span>
            </h2>
<<<<<<< HEAD
            <div className='py-5 md:px-10 lg:px-20'>
                <p className='lg:text-xl text-base text-[#3A3A3A]  text-justify'>{description1}</p>
                {description2?<p className='lg:text-xl text-base text-[#3A3A3A] py-4 text-justify'>{description2}</p>:<p></p>}
                
=======
            <div className='py-5 md:px-10 lg:px-20 font-light'>
                <p className='lg:text-xl text-base text-[#3A3A3A]  text-justify '>{description1}</p>
                <p className='lg:text-xl text-base text-[#3A3A3A] py-4 text-justify '>{description2}</p>
>>>>>>> 0df1f38ad5136b368dc3a0b9e7fc4eab5de474eb
            </div>
        </div>
    );
}

export default History;
