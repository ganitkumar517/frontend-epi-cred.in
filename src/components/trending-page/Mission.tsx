import Image from 'next/image'
import React from 'react'

export default function Mission() {
    return (
        <div className='py-16 px-20 flex flex-col gap-16'>
            <div className='text-4xl font-bold text-center'>Our Mission: <span className='text-gradient'>Affordable Education Abroad for Everyone</span></div>
            <div className='flex items-center justify-between'>
                <div className='text-center bg-[#F5F6F7] rounded-2xl flex flex-col justify-center items-center py-3 w-[248px] px-8 gap-4 '>
                    Need-Based Scholarship
                    <Image src="/explore-more/need-based-scholarship.svg" alt="need-based-scholarship" width={184} height={80} />
                    <div className='flex items-center'>
                        <p className='text-2xl font-bold'>100%</p>
                        <p>Tuition fee coverage</p>
                    </div>
                </div>
                <div className='text-center bg-[#F5F6F7] rounded-2xl flex flex-col justify-center items-center py-3 w-[248px] px-8 gap-4 '>
                    Merit-Based Scholarship
                    <Image src="/explore-more/merit-based-scholarship.svg" alt="merit-based-scholarship" width={184} height={80} />
                    <p className='text-2xl font-bold'>$ 20,000</p>
                </div>
                <div className='text-center bg-[#F5F6F7] rounded-2xl flex flex-col justify-center items-center py-3 w-[248px] px-8 gap-4 '>
                    Women-in-STEM Scholarship
                    <Image src="/explore-more/women-stem-scholarship.svg" alt="women-stem-scholarship" width={184} height={80} />
                    <p className='text-2xl font-bold'>$ 50,000</p>
                </div>
                <div className=' flex flex-col  w-auto gap-5 '>
                    <div>
                        <p className='text-2xl font-bold'>200 Cr+</p>
                        <p>Total loan amount disbursed</p>
                    </div>
                    <div>
                        <p className='text-2xl font-bold'>1,000+</p>
                        <p>Students Assisted</p>
                    </div>
                </div>
            </div>
            <div className='flex flex-col justify-center items-center gap-8'>
                <p className='text-lg font-bold text-center'>Apply for your education loan with Epicred and qualify for a scholarship</p>
                <button
                    className="rounded-full px-8 max-w-64 font-bold text-white py-3 mt-8"
                    style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}
                >
                    Explore Scholarships
                </button>
            </div>
        </div>
    )
}
