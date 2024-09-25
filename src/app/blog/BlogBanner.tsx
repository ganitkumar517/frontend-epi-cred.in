'use client';

import Image from 'next/image'
import React from 'react'
import BlogBannerImage from '../../../public/image/blog-banner-image.svg'

const BlogBanner = () => {
    return (
        <div className="bg-white flex flex-col py-10"
            style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='flex justify-between items-center lg:px-16 px-8'>
                <div className='flex flex-col gap-6'>
                    <h1 className='font-bold text-2xl md:text-4xl lg:text-5xl text-gradient h-10 lg:h-14'>EpiCred Blogs</h1>
                    <p className='lg:text-2xl md:text-base text-xs py-4 lg:py-8 text-justify lg:max-w-[500px] md:max-w-[300px] max-w-[180px]'>
                        Smart Financing Solutions for Students. Learn, Grow, and Achieve Without Financial Barriers.
                    </p>
                </div>
                <div className="flex justify-center mt-8 lg:mt-0">
                    <Image
                        src={BlogBannerImage}
                        alt="blog-banner-image"
                        className='md:w-[250px] w-auto h-auto md:h-[250px] lg:w-[300px] lg:h-[280px]'
                        height={0}
                        width={0}
                    />
                </div>
            </div>
        </div>
    )
}

export default BlogBanner
