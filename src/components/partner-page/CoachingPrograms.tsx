'use client'
import React, { useState } from 'react'
import Heading from './Heading'
import Image from 'next/image'

export default function CoachingPrograms() {
    const data = [
        {
            title: 'IIT-JEE Coaching (PCM)',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003511/pcm_m2gukf.webp',
            color: 'bg-[#FCE9FF]'
        },
        {
            title: 'NEET Coaching (PCB)',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003511/pcb_ckefth.webp',
            color: 'bg-[#DDD3FF]'
        },
        {
            title: 'Science & Math Tuition',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003511/math-tuition_srxxhg.webp',
            color: 'bg-[#EAFFEA]'
        },
        {
            title: 'Data Science & AI',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003510/ai_ggxpld.webp',
            color: 'bg-[#FFFFE2]'
        },
        {
            title: 'SAT / ACT',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003510/act_vjgjzv.webp',
            color: 'bg-[#EAF2FF]'
        },
        {
            title: 'GATE/CUET',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003510/cuet_zlw7ia.webp',
            color: 'bg-[#FFECEA]'
        },
        {
            title: 'IELTS / TOEFL',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003511/toefl_ezqurp.webp',
            color: 'bg-[#FFEAFD]'
        },
        {
            title: 'GRE',
            icon: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758003510/gre_vjeea7.webp',
            color: 'bg-[#F0F0F0]'
        }
    ]

    const [showAll, setShowAll] = useState(false);

    // For mobile, show only first 4 unless showAll is true
    const mobileItems = showAll ? data : data.slice(0, 4);

    return (
        <div className='flex flex-col lg:gap-16 gap-6 py-6 lg:py-12 md:gap-12 md:py-12'>
            <Heading endText=' Coaching Programs' startText='Available for All Major ' />
            {/* Desktop/Tablet grid */}
            <div className='hidden md:grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-9 max-w-6xl mx-auto'>
                {data.map((ele, idx) => (
                    <div
                        key={idx}
                        className='relative overflow-hidden w-[260px] max-h-[180px] border rounded-[20px] flex flex-col items-center py-5 px-4 gap-4 transition-shadow duration-200 hover:shadow-[0_4px_24px_0_rgba(68,121,206,0.24)]'
                    >
                        <p className='md:text-xl text-sm z-10 font-bold'>{ele.title}</p>
                        <Image src={ele.icon} alt={ele.title} height={80} width={80} className='z-10' />
                        <div className={`w-24 h-24 rounded-full absolute -bottom-8 -right-8 ${ele.color}`} />
                        <div className={`w-6 h-6 absolute bottom-5 left-4 rounded-full ${ele.color}`} />
                    </div>
                ))}
            </div>
            {/* Mobile grid with "View All" button */}
            <div className='md:hidden flex flex-col items-center'>
                <div className='grid grid-cols-1 gap-9 max-w-6xl mx-auto'>
                    {mobileItems.map((ele, idx) => (
                        <div key={idx} className='relative overflow-hidden w-[260px] max-h-[180px] border rounded-[20px] flex flex-col items-center py-5 px-4 gap-4'>
                            <p className='md:text-xl text-sm z-10 font-bold'>{ele.title}</p>
                            <Image src={ele.icon} alt={ele.title} height={80} width={80} className='z-10' />
                            <div className={`w-24 h-24 rounded-full absolute -bottom-8 -right-8 ${ele.color}`} />
                            <div className={`w-6 h-6 absolute bottom-5 left-4 rounded-full ${ele.color}`} />
                        </div>
                    ))}
                </div>
                {!showAll && data.length > 4 && (
                    <button
                        className='mt-6 px-6 py-2 rounded-lg text-sm text-[#4479CE] underline'
                        onClick={() => setShowAll(true)}
                    >
                        View All
                    </button>
                )}
                {showAll &&
                    <button
                        className='mt-6 px-6 py-2 rounded-lg text-sm text-[#4479CE] underline'
                        onClick={() => setShowAll(false)}
                    >
                        View Less
                    </button>
                }
            </div>
        </div>
    )
}
