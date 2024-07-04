'use client'
import React from 'react';
import Image from 'next/image';
import { Carousel, CarouselResponsiveOption } from 'primereact/carousel';
import { Button } from 'primereact/button';
import { studentReviews } from './constant';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import StudentPic from '../../../public/image/student.png'
import StarIcon from '@mui/icons-material/Star';
import HighLighter from '../../../public/vectors/StudentReviewHighlighter.svg'
import Heading from './Heading';
import PlayIcon from '../../../public/vectors/playIcon.svg'
import DoubleCotIcon from '../../../public/vectors/doubleCotIcon.svg'
import CircleHighlighter from '../../../public/vectors/Circles.svg'

const responsiveOptions: CarouselResponsiveOption[] = [
    {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
];

export default function OurTools() {
    const carouselContent = (item: any) => (
        <div key={item} className=' border-gradient h-[413px] mx-16 flex justify-between gap-6 items-center text-black p-3'>
            <div className='h-full relative w-[300px] cursor-pointer'>
                <Image src={StudentPic} alt={item.name} className='w-full h-full blur-[1px] rounded-lg' />
                <Image src={PlayIcon} alt="play-icon" className='absolute inset-0 m-auto ' />
                <div className='flex items-center text-base gap-1 absolute top-1 right-2'>
                    <span>
                        4.8
                    </span>
                    <StarIcon className='text-yellow-300' />
                </div>
            </div>
            <div className='flex flex-col gap-6 relative max-w-[222px] max-h-[264px]'>
                <div className='flex flex-col gap-4 text-center text-black'>
                    <Image src={DoubleCotIcon} alt="cots" />
                    <p className='text-base text-start'>{item.description}</p>
                </div>
                <div>
                    <div className='text-base'>Loan amount</div>
                    <div className='text-gradient font-bold text-base'>{item.amount}</div>
                </div>
                <div className='flex justify-between items-center gap-10'>
                    <div className='flex items-center gap-4'>
                        <Image src={StudentPic} alt='pic' className='rounded-full w-10 h-10 object-fill' />
                        <div className='flex flex-col'>
                            <p className='font-bold text-xs'>{item.name}</p>
                            <span className='text-[10px]'>Pursuing {item.currentStudy} from <span className='font-bold'>{item.country}</span></span>
                        </div>
                    </div>
                </div>
                <Image src={CircleHighlighter} alt='circle' className='absolute -bottom-10 -left-10' />
            </div>
        </div>
    );
    return (
        <div className='pt-16 pb-32 px-20 mt-16'>
            <div className='text-center mb-16 relative'>
                <Heading startText={"Inspiring stories of our"} endText={"students"} />
            </div>
            <div>
                <Carousel value={studentReviews} numVisible={2} numScroll={1} responsiveOptions={responsiveOptions} className="custom-carousel" circular autoplayInterval={3000} itemTemplate={carouselContent} />
            </div>
        </div>
    );
}
