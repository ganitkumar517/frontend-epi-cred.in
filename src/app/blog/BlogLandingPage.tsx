'use client'
import React, { useState } from 'react'
import BannerImage from '../../../public/blog/blog-banner.svg'
import Image from 'next/image'
import NavBreadcrumbs from './NavBreadCrumbs'
import RecentBlog from './RecentBlog'
import Topics from './Topics'
import AllBlogPosts from './AllBlogPosts'
import WantToWrite from './WantToWrite'
import Banner from '@/components/common/Banner'

interface ISelectedChips {
    id: string,
    color: string,
    name: string
}

export default function BlogHomePage() {
    const [selectedChips, setSelectedChips] = useState<ISelectedChips[]>([]);

    return (
        <div className='flex flex-col gap-20'>
            {/* Banner Section */}
            <div>
                <Banner title={<>EpiCred Blogs</>}
                    description={<> Smart Financing Solutions for Students. Learn, Grow, and Achieve Without Financial Barriers.</>}
                    imageSrc="https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/image/zfc6vkhnsln7t5dkhr94.svg"
                />
                {/* Breadcrumb Section */}
                <div className='p-4 md:p-9'>
                    <NavBreadcrumbs blogName='' />
                </div>

                {/* Subscribe Section */}
                <div className='flex flex-col gap-6 items-center text-center px-4'>
                    <p className='text-[#7F56D9] text-lg md:text-xl'>Our blog</p>
                    <h2 className='text-[#101828] text-2xl md:text-3xl lg:text-4xl'>
                        Make your study abroad dream real.
                    </h2>
                    <p className='text-[#667085] text-base md:text-lg lg:text-xl max-w-full md:max-w-[700px]'>
                        Subscribe to learn about abroad study options, educational loans, new products, solutions, and updates.
                    </p>
                    <div className='flex flex-col md:flex-row gap-4'>
                        <input type='email' placeholder='Enter your Email' className='border rounded-lg py-2 px-4 w-full md:w-80 outline-none' />
                        <button className='py-2 px-5 bg-[#7F56D9] text-white rounded-lg'>
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Recent Blog Section */}
            {/* <div className='px-4 md:px-16 lg:px-4 xl:px-16'>
                <RecentBlog />
            </div> */}
            {/* Topics Section */}
            <div className='px-4 md:px-16'>
                <Topics setSelectedChips={setSelectedChips} selectedChips={selectedChips} />
            </div>

            {/* All Blog Posts Section */}
            <div className='px-4 md:px-16'>
                <AllBlogPosts selectedChips={selectedChips} setSelectedChips={setSelectedChips} title='All blog posts' />
            </div>

            {/* Want to Write Section */}
            <div>
                <WantToWrite />
            </div>
        </div>
    )
}
