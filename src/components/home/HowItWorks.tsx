'use client'
import Image from 'next/image'
import React from 'react'
import Step1 from '../../../public/HowItWorks/step1.gif'
import Step2 from '../../../public/HowItWorks/step2.gif'
import Step3 from '../../../public/HowItWorks/step3.gif'
import Step4 from '../../../public/HowItWorks/step4.gif'
import Step5 from '../../../public/HowItWorks/step5.gif'

import StepFrame from '../../../public/HowItWorks/step-frame.webp'
import ClaimFormDialog from '../trending-page/ClaimFormDialog'

const steps = [
    {
        img: Step1,
        label: 'Sign up on Epicred',
        number: '01',
    },
    {
        img: Step2,
        label: 'View offers from 15+ lenders offering the lowest interest rate',
        number: '02',
    },
    {
        img: Step3,
        label: 'Shortlist best Lenders with help of our Fund Advisor',
        number: '03',
    },
    {
        img: Step4,
        label: 'Upload Documents',
        number: '04',
    },
    {
        img: Step5,
        label: 'Loan Approval and Disbursement',
        number: '05',
    },
]


export default function HowItWorks() {
    return (
        <div className='flex flex-col gap-16 py-20 md:px-12 px-4'>
            <h2 className="text-gradient lg:text-3xl md:text-2xl text-base font-bold text-center md:w-[210px] w-[120px] mx-auto">How it Works?</h2>
            <div className='relative flex flex-col items-center max-w-5xl mx-auto'>
                {/* Desktop Steps */}
                <div className='hidden md:flex justify-center w-full relative'>
                    {steps.map((step, idx) => (
                        <div key={idx} className='flex flex-col gap-6 items-center justify-start px-2 md:px-4 lg:px-0 xl:px-6 md:w-[120px] lg:w-44 xl:w-52'>
                            <div className='relative flex items-center justify-center'>
                                <Image src={StepFrame} alt={`step-${idx + 1}-frame`} width={160} height={170} className='lg:w-40 lg:h-[170px] w-32 h-36 md:w-20 md:h-[85px]' />
                                <Image
                                    src={step.img}
                                    alt={`step-${idx + 1}-gif`}
                                    width={100}
                                    height={100}
                                    className='absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 lg:w-[100px] lg:h-[100px] h-12 w-12 md:w-12 md:h-12'
                                />
                            </div>
                            <div className='border-gradient !rounded-full lg:w-9 lg:h-9 h-8 w-8 flex justify-center items-center font-bold lg:text-base md:text-sm'>{step.number}</div>
                            <p className='text-center text-xs md:text-xs lg:text-base'>{step.label}</p>
                        </div>
                    ))}
                    <div className='absolute left-0 right-0 lg:top-[64%] top-1/2 w-full mx-auto -z-10'>
                        <hr className='border-4 border-[#ECF2FA]' />
                    </div>
                </div>
                {/* Mobile Steps */}
                <div className='flex flex-col gap-10 w-full md:hidden relative'>
                    {steps.map((step, idx) => (
                        <div key={idx} className='flex items-center justify-between gap-6 w-full'>
                            <div className='relative flex items-center justify-center '>
                                <Image src={StepFrame} alt={`step-${idx + 1}-frame`} width={60} height={64} className='w-20 h-[85px]' />
                                <Image
                                    src={step.img}
                                    alt={`step-${idx + 1}-gif`}
                                    width={48}
                                    height={48}
                                    className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12'
                                />
                            </div>
                            <div className=' border-gradient !rounded-full w-8 h-8 flex justify-center items-center font-bold text-xs bg-white'>{step.number}</div>
                            <p className='text-sm w-32'>{step.label}</p>
                        </div>
                    ))}
                    {/* Vertical full-height hr */}
                    <div className='absolute left-[42%] top-0 -translate-x-1/2 h-full w-0.5 -z-10 flex items-center'>
                        <hr className='border-4 border-[#ECF2FA] h-full w-0.5 m-0 p-0 border-l-4 border-t-0 border-r-0 border-b-0 rounded-full' style={{ height: '100%' }} />
                    </div>
                </div>
            </div>
            <button
                onClick={() => window.location.href = '#form'}
                className='bg-custom-effect hover:scale-105 transition-custom py-3 px-6 !rounded-full w-44 z-50   text-white font-bold mx-auto'
            >
                Apply Now
            </button>
        </div>
    )
}
