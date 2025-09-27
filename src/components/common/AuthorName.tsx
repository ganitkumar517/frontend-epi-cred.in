'use client'
import { useGetOverviewDataByIdQuery } from '@/store/api/blogApi';
import Image from 'next/image';
import React from 'react'

export default function AuthorName({ authorId = 'Abhishek-Rawat-1' }) {
    const { data, isLoading, isError } = useGetOverviewDataByIdQuery({ overviewSlug: authorId });

    if (isLoading) {
        return <div>...loading</div>
    }
    console.log(data[0], 'this is data')

    return (
        <div className='lg:px-20 md:px-10 px-4 pb-10'>
            <div className='border-l-4 border-[#4479CE] p-6 mt-12 w-full flex flex-col  gap-4  rounded-xl' style={{ boxShadow: '0px 4px 32px 0px rgba(68, 115, 206, 0.12)' }}>
                <div className='flex items-start  gap-4'>
                    <Image src={data[0]?.userProfilePic} alt={data[0]?.name} width={48} height={48} className='rounded-full border w-12 h-12  object-contain p-0.5' />
                    <div className='flex items-start flex-col gap-1'>
                        <div className='md:text-sm text-xs'>Written by:</div>
                        <a
                            className='hover:underline text-[#4479CE] md:text-sm text-xs cursor-pointer'
                            href={`/writer-page/${data?.[0]?.overviewWriter?.slug}`}
                        >
                            {data?.[0]?.name?.split(' ')[0]}
                        </a>
                    </div>
                </div>
                <div className='flex items-start flex-col gap-1'>
                    {/* <div className='md:text-sm text-xs'>Date:</div>
            <div className='md:text-sm text-xs text-[#6941C6]'>{dayjs(blog?.updatedAt).format('DD/MM/YYYY')}</div> */}
                    <div className='text-xs md:text-sm text-[#667085]'>{data[0]?.overviewDescription}</div>
                </div>
            </div>
        </div>
    )
}
