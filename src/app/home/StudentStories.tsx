'use client'
import React from 'react'
import Image from 'next/image'
import Carousel from 'react-elastic-carousel';
import { breakPoints, studentReviews, toolCarousel } from './constant';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import StudentPic from '../../../public/image/student.png'
import StarIcon from '@mui/icons-material/Star';
import HighLighter from '../../../public/vectors/StudentReviewHighlighter.svg'

export default function StudentStories() {
    const carouselContent = (item: any) => (
        <div className='flex flex-col justify-between items-center text-black h-full  p-4'>
            <div className='relative'>
                <Image src={StudentPic} alt={item.name} className='w-full h-full blur-sm' />
                <PlayCircleIcon className='absolute inset-0 m-auto text-yellow-300 w-16 h-16' />
                <div className='flex items-center text-base gap-1 absolute top-1 right-2'>
                    <span>
                        4.8
                    </span>
                    <StarIcon className='text-yellow-300' />
                </div>
            </div>
            <div className='flex flex-col gap-4 text-center text-black'>
                <p className='text-base'>{item.description}</p>
            </div>
            <div className='flex justify-between items-center gap-10'>
                <div className='flex items-center gap-4'>
                    <Image src={StudentPic} alt='pic' className='rounded-full w-10 h-10 object-contain' />
                    <div className='flex flex-col'>
                        <p className='font-bold'>{item.name}</p>
                        <span className='text-[10px]'>Pursuing {item.currentStudy} from <span className='font-bold'>{item.country}</span></span>
                    </div>
                </div>
                <div>
                    <div className='text-xs'>Loan amount</div>
                    <div className='text-primary-300 font-bold text-xs'>{item.amount}</div>
                </div>
            </div>
        </div>
    );
    return (
        <div className='bg-primary-50 pt-16 pb-32 px-20 mt-16'>
            <div className='text-center mb-16 relative'>
                <span className='font-bold text-4xl text-white'>
                    {"Inspiring stories of our"}
                    <span className='text-primary-300 ml-2'>{"students"}</span>
                </span>
                <Image src={HighLighter} className='absolute right-[31%] -top-14' />

            </div>
            <div>
                <Carousel breakPoints={breakPoints}>
                    {studentReviews.map((item, index) => (
                        <div key={index} className='bg-[#FAFBFB] border-primary-300 border w-[377px] h-[426px]'>
                            {carouselContent(item)}
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    )
}
