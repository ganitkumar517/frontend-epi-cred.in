import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const WhatCurrency = () => {

    return (
        <div className='flex flex-col gap-6  mt-6'>
            <p className='md:text-sm text-xs font-light '>Ready to go to your dream university, but wait, have you checked how much local currency you need to convert to go there, or are you confused about what the cost of living is in study abroad in your local currency? If you’re struggling with this, EpiCred smart currency converter tool is your perfect solution. This tool doesn’t just convert your local currency—it allows you to compare multiple foreign currencies with precision. While it’s built primarily for students planning to study abroad, anyone can use it. It provides accurate, fast, and effortless results.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center '>
                What is a <span className='text-gradient'> Currency Converter?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>A currency converter is a web-based online tool that helps students convert the value of local currency into another currency (planning to study abroad) based on real data and analysis. </p>
            <p className='md:text-sm text-xs font-light '>E.g., if you are an Indian student planning to study in the USA, if you know how much 1 Lakh Indian rupee costs in USD, you will easily get it using this tool. Currency converter is not only used by students but can also be used by travelers, businesspeople, etc.</p>
        </div>
    )
}

export default WhatCurrency