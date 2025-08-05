import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter } from 'next/navigation';

const WhatRoi = () => {
    const router = useRouter();
    return (
        <div className='flex flex-col gap-6  mt-6'>
            <p className='md:text-sm text-xs font-light '>Worried if that college degree will be a smart investment? With tuition and living costs going up, and no guarantees in the job market, you need to know if the numbers will work in your favor. </p>
            <p className='md:text-sm text-xs font-light '>That's where our Higher Education ROI Calculator comes in. We designed it to cut through the guesswork. It lets you compare the total cost of your degree with your expected earnings, so you can make a financial decision with confidence. </p>
            <div className='flex flex-col justify-center items-center mt-6'>
                <button
                    onClick={() => router.push('/roi-calculator')}
                    className="shin bg-custom-effect p-2 w-full lg:w-[600px] md:text-base text-sm rounded-lg text-white font-bold hover:scale-105 transition-custom"
                >
                    Check Your ROI Now
                </button>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                What is  <span className='text-gradient'> ROI in Higher Education?</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>ROI (Return on Investment) measures how much profit or gain you get from the money you invest in your education. In simple terms, it compares what you’ll spend on your degree with what you’ll earn after completing it.</p>
            <h3>The ROI Formula</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p className='font-bold'>
                            ROI = (Total Earnings - Total Cost of Education) / Total Cost of Education × 100%
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-light '>The higher the ROI, the more worthwhile your investment.</p>
        </div>
    )
}

export default WhatRoi