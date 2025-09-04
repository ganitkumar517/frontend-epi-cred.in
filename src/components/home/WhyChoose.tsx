import React from 'react'
import Heading from './Heading'
import Image from 'next/image'
const Logo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731586240/HomePage/qsnxylb2tv9oe3fs0e0c.svg";

export default function WhyChoose() {
    return (
        <div className='flex flex-col gap-16 py-20 md:px-12 lg:px-28 px-4'>
            <Heading endText='EpiCred?' startText='Why Choose ' />
            <div className='lg:px-16 lg:py-12 md:py-9 md:px-4 py-4 px-3 rounded-3xl flex justify-between lg:gap-16 md:gap-4 gap-3 max-w-6xl mx-auto' style={{ background: 'rgba(68, 121, 206, 0.06)' }}>
                <div className='lg:max-w-[400px] md:max-w-[180px] max-w-full'>
                    <p className='lg:text-4xl md:text-2xl text-sm font-bold py-12'>Features</p>
                    <hr className='my-6 border-spacing-0.5 border-[#82A5DE]' />
                    <div>
                        {["Service Charges", "Loan Deals", "Scholarship Support", "College Coverage", "Approval Speed", "Guidance", "Lender Options"].map((ele) => (
                            <p className='lg:text-xl md:text-base text-xs lg:px-8 md:px-4 py-4 border-b border-[#82A5DE] font-bold'>{ele}</p>
                        ))}
                    </div>
                </div>
                <div className='flex lg:gap-16 md:gap-4 gap-3'>
                    <div className='lg:max-w-[240px]  md:max-w-[180px] max-w-full lg:p-8 md:p-4 p-3 rounded-2xl' style={{ background: 'linear-gradient(180deg, #710085 0%, #24416F 100%)' }}>
                        <div className='lg:py-[34px] py-9'>
                            <Image src={Logo} alt="EpiCred" width={142} height={34} layout="intrinsic" className='bg-white px-2 py-1 rounded-xl' />
                        </div>
                        <hr className='my-6 border-spacing-0.5 border-white ' />
                        <div>
                            {["Zero Charges", "Best Options", "Available", "Tier-4 Colleges", "Fast", "Personalized", "Multiple"].map((ele) => (
                                <p className='lg:text-base md:text-sm text-[10px] lg:px-5 md:px-4 py-[18px] border-b border-white  font-bold text-white'>{ele}</p>
                            ))}
                        </div>
                    </div>
                    <div className='max-w-full'>
                        <p className='lg:text-4xl md:text-2xl text-sm font-bold py-12'>Others</p>
                        <hr className='my-6 border-spacing-0.5 border-[#82A5DE] ' />
                        <div>
                            {["Hidden Fees", "Limited Options", "Not Provided", "Restricted", "Slow", "Generic", "Limited Options"].map((ele) => (
                                <p className='lg:text-base md:text-sm text-[10px] lg:px-8 md:px-4 py-[18px] border-b border-[#82A5DE]  font-bold '>{ele}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
