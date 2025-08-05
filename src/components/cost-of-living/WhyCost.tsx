import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhyCost = () => {

    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Why is the Cost-of-Living  <span className='text-gradient'> Tool ideal for students?</span>
            </h2>
            <p className='md:text-sm text-xs font-light '>In the market, a lot of tools are available to find out the cost of living, but this cost of living comparison tool is only built for the student community to make their decision right and be financially ready.</p>
        </div>
    )
}

export default WhyCost