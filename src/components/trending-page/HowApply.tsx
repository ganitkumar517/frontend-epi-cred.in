import Image from 'next/image'
import React from 'react'
import HowApplyImage from '../../../public/explore-more/how-apply.svg'
import HowApplyMobileImage from '../../../public/explore-more/how-apply-mobile.svg'
export default function HowApply() {
    return (
        <div style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} className='p-8 py-10  flex items-center gap-2 md:gap-16 flex-col'>
            <h3 className='text-xl md:text-[40px] font-bold leading-10 text-white text-center'>How to Apply ?</h3>
            <Image src={HowApplyImage} alt='apply-processing' className='hidden md:block w-full h-auto object-contain' />
            <Image src={HowApplyMobileImage} alt='apply-processing' className='md:hidden w-full h-auto object-contain' />
            <button className='rounded-full bg-white py-3 px-8 mt-6 font-bold' style={{ boxShadow: '0px 6px 32px 0px rgba(255, 255, 255, 0.40)' }} onClick={() => window.location.href = "https://epicred.in/auth"}>Apply Now</button>
        </div>
    )
}
