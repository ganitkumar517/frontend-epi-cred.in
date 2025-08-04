'use client'

import React, { useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';

const WhyUse = () => {
    const router = useRouter();

    return (
        <div className='flex flex-col gap-6  mt-6'>
            <p className='md:text-sm text-xs font-light '>One of the first things that probably crossed your mind when thinking about studying abroad is: “How does it cost to study abroad from India?” </p>
            <p className='md:text-sm text-xs font-light '>Honestly speaking, there isn't even one right answer. The cost, in total, truly differs based on the country you're going to, the university, your degree, and what kind of life you're going to lead. But just for a rough estimation, most Indians generally spend somewhere between INR 10 to 50 lakhs yearly. That takes into account the fees, expenses, food, transportation, and all the little day-to-day stuff.</p>
            <div className='flex flex-col justify-center items-center'>
                <button
                    className="shin bg-custom-effect p-2 w-full md:text-base text-sm lg:w-[600px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
                    onClick={() => router.push('/cost-of-studying-abroad')}
                >
                    Free Cost of Studying Abroad Calculator
                </button>
            </div>

            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Why Use a Cost of  <span className='text-gradient'> Studying Abroad Calculator?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Studying abroad isn't simply a matter of tuition. There are several other cost elements that differ according to the country, university, lifestyle, and even eating habits. Without accurate budgeting, students often underestimate the average cost of studying abroad. This leads to last-minute stress or financial hurdles.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs py-2 '>This is where the cost of studying abroad calculator becomes your best friend. It gives you:</p>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            A detailed yearly cost breakdown
                        </p>,
                        <p>
                            Visual insights like pie charts to understand your spending
                        </p>,
                        <p>
                            A chance to plan better, compare options, and avoid surprises
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default WhyUse