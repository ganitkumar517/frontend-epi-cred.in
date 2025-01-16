import Image from 'next/image'
import React from 'react'

export default function BannerPage() {
    return (
        <div className='flex gap-7 lg:gap-32 flex-col lg:pb-28 pb-9 border-t border-neutral-300'>
            <div className='flex flex-col lg:flex-row justify-between lg:px-20 md:px-6 px-4 pt-12 lg:pt-16'>
                <div className='flex gap-5 ld:gap-12 flex-col lg:max-w-[700px]'>
                    <div>
                        <h1 className='md:text-[55px] text-2xl text-center lg:text-start font-bold md:leading-[60px] '>We make Education Loans Easy & Transparent </h1>
                        <h2 className='text-gradient md:text-[40px] text-xl text-center lg:text-start  md:leading-[60px]'>From Application to Approval</h2>
                    </div>
                    <p className='text-secondary-100 font-bold text-sm md:text-xl text-center lg:text-start'>Secure the best ed loans for working professionals starting at 9.25%</p>
                    <button className='hidden lg:block rounded-full px-8 max-w-64 font-bold text-white py-3' style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} onClick={() => window.location.href = "https://epicred.in/check-loan-eligibility"}>Check loan eligibility</button>
                </div>
                <div className='mt-[61px] lg:mt-0 flex  flex-col items-center gap-8' >
                    <Image src={"https://res.cloudinary.com/dydvnnl6r/image/upload/v1736834994/explore-more/efogezpcxbakhisukngy.svg"} width={500} height={432} alt='banner-image' priority />
                    <button className='lg:hidden rounded-full px-8 max-w-64 font-bold text-white py-3' style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} onClick={() => window.location.href = "https://epicred.in/check-loan-eligibility"}>Check loan eligibility</button>
                </div>
            </div>
            <div className='px-4 md:px-28 grid grid-cols-2 lg:grid-cols-4 justify-between lg:gap-16 gap-2'>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Payback tenure of 8-15 years</button>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Loan approvals in 48 hours</button>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Save upto 8-10 lakhs</button>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white  md:text-base text-xs'>Unsecured loans upto to INR 1.5 Cr</button>

            </div>
        </div>
    )
}
