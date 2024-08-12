import Image from 'next/image'
import React from 'react'
import BannerImage from '../../../public/coast-of-living/Banner.svg'
export default function Banner() {
    return (
        <div>
            <Image src={BannerImage} alt='bannerImage' className='w-full' />
            {/* /<p className='text-neutral-900 font-bold text-xl text-center p-2'>Estimate Your Expenses: Navigate Living Costs with Ease.</p> */}
        </div>
    )
}
