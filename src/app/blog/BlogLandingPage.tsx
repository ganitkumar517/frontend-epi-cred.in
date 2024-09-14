'use client'
import React, { useState } from 'react'
import BannerImage from '../../../public/blog/blog-banner.svg'
import Image from 'next/image'
import NavBreadcrumbs from './NavBreadCrumbs'
import RecentBlog from './RecentBlog'
import Topics from './Topics'
import AllBlogPosts from './AllBlogPosts'
import WantToWrite from './WantToWrite'


interface ISelectedChips {
    id: string,
    color: string,
    name: string
}
export default function BlogHomePage() {
    const [selectedChips, setSelectedChips] = useState<ISelectedChips[]>([]);

    return (
        <div className='flex flex-col gap-20'>
            <div>
                <div className='relative'>
                    <div className='relative'>
                        <Image src={BannerImage} alt='blog-banner' className='w-full h-[400px] object-cover' />
                        <div className='bg-[#00000080] absolute h-full w-full top-0'></div>
                    </div>
                    <div className='absolute w-[700px] top-1/4 left-24'>
                        <h1 className='text-5xl font-bold text-white mb-6'>How an Education Loan Transformed My Life</h1>
                        <p className='text-xl text-white'>Unlock the door to a world of opportunities with an education loan. Discover how it can change your life.</p>
                    </div>
                </div>
                <div className='p-9'>
                    <NavBreadcrumbs />
                </div>
                <div className='flex gap-6 flex-col items-center text-center'>
                    <p className='text-[#7F56D9]'>Our blog</p>
                    <h3 className='text-[#101828] text-4xl'>Make your study abroad dream real.</h3>
                    <p className='text-[#667085] text-xl w-[700px]'>Subscribe to learn about abroad study options, educational loans, new product , solutions, and updates.</p>
                    <div className='flex gap-4'>
                        <input type='email' placeholder='Enter your Email' className='border rounded-lg py-2 px-2 w-80 outline-none'></input>
                        <button className='py-2 px-5 bg-[#7F56D9] text-white rounded-lg' >Subscribe</button>
                    </div>
                </div>
            </div>
            <div>
                <RecentBlog />
            </div>
            <div>
                <Topics setSelectedChips={setSelectedChips} selectedChips={selectedChips} />
            </div>
            <div>
                <AllBlogPosts selectedChips={selectedChips} setSelectedChips={setSelectedChips} />
            </div>
            <div>
                <WantToWrite />
            </div>
        </div>
    )
}
