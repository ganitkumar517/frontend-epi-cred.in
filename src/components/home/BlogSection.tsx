'use client'
import { useGetAllBlogQuery } from '@/store/api/blogApi'
import Image from 'next/image'
import React from 'react'

export default function BlogSection() {
    const { data: blogData, isLoading } = useGetAllBlogQuery({})
    if (isLoading) {
        return <div>...loading</div>
    }
    // Only take the first 3 blog items
    const blogsToShow = blogData?.data?.slice(0, 3) || []
    return (
        <div className="flex justify-center items-center flex-col py-20 xl:px-32 lg:px-20 px-4">
            <div className='flex justify-between items-center w-full'>
                <h2 className='text-[#3A3A3A] font-bold  md:text-2xl text-base relative'>
                    Helpful Articles for
                    <h2 className='text-gradient ml-2 inline'>Students</h2>
                </h2>
                <a href='/blog' className='underline text-[#6994D8]'>View All Posts</a>
            </div>
            <div className='flex md:flex-row flex-col gap-6 mt-8'>
                {blogsToShow.map((ele: any, idx: number) => (
                    <a href={`/blog/${ele?.slug_url}`} key={ele._id || idx} className="flex flex-col items-start lg:max-w-[360px] w-full">
                        <div className=' relative'>
                            <Image src={ele.thumbnail_url} alt={ele?.title || ''} width={360} height={180} className="object-fill  lg:w-[360px] h-[180px] rounded-[32px] border" />
                        </div>
                        <p className='text-sm text-black font-bold mt-2'>{ele?.title}</p>
                    </a>
                ))}
            </div>
        </div>
    )
}
