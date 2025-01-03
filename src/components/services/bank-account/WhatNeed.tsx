import React from 'react';

// Define the types of the props


const WhatNeed = () => {
    return (
        <div className='pt-8  px-4'>
            <h1 className='text-3xl text-[#3A3A3A] font-bold text-center'>
                What Do You<span className="text-gradient">Need?</span>
            </h1>
            <p className='text-[#3A3A3A]  text-center py-2 md:text-xl text-base'>Essential Documents to Get Started Without Delays</p>
            <div className='flex flex-col justify-start items-start'>
                <div className='py-5 md:px-10 lg:px-36'>
                    <p className='text-xl text-[#3A3A3A] '>To open your account, you need these simple things:</p>
                    <ul className="text-xl text-[#3A3A3A] py-4 text-justify list-disc list-inside">
                        <li>A valid passport (from India or the UK)</li>
                        <li>A selfie of yourself</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default WhatNeed;
