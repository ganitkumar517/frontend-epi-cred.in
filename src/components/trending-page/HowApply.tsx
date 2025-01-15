import Image from 'next/image'
import React from 'react'
import HowApplyImage from '../../../public/explore-more/how-apply.svg'
export default function HowApply() {
    return (
        <div style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }} className='p-8 flex items-center gap-16 flex-col'>
            <h3 className='text-[40px] font-bold leading-10 text-white text-center'>How to Apply ?</h3>
            <Image src={HowApplyImage} alt='apply-processing' className='w-full h-auto object-contain' />
            <button className='rounded-full bg-white py-3 px-8 mt-6 font-bold' style={{ boxShadow: '0px 6px 32px 0px rgba(255, 255, 255, 0.40)' }}>Apply Now</button>
        </div>
    )
}
