import Image from 'next/image'
import React from 'react'

export default function BannerPage() {
    return (
        <div className='flex gap-32 flex-col pb-28'>
            <div className='flex justify-between px-20 pt-16'>
                <div className='flex gap-12 flex-col max-w-[700px]'>
                    <div>
                        <h1 className='text-[55px] font-bold leading-[60px] '>We make Education Loans Easy & Transparent </h1>
                        <h2 className='text-gradient text-[40px] leading-[60px]'>From Application to Approval</h2>
                    </div>
                    <p className='text-secondary-100 font-bold text-xl'>Secure the best ed loans for working professionals starting at 9.25%</p>
                    <button className='rounded-full px-8 max-w-64 font-bold text-white py-3' style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}>Check loan eligibility</button>
                </div>
                <div >
                    <Image src={"https://res.cloudinary.com/dydvnnl6r/image/upload/v1736834994/explore-more/efogezpcxbakhisukngy.svg"} width={500} height={432} alt='banner-image' />
                </div>
            </div>
            <div className='px-28 flex items-center justify-between gap-16'>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white '>Payback tenure of 8-15 years</button>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white '>Loan approvals in 48 hours</button>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white '>Save upto 8-10 lakhs</button>
                <button className='py-3 px-4 bg-[#000088] rounded-md text-white '>Unsecured loans upto to INR 1.5 Cr</button>

            </div>
        </div>
    )
}
