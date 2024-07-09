'use client'
import React from 'react';
import Image from 'next/image';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { studentReviews } from './constant';
import StudentPic from '../../../public/image/student.png'
import StarIcon from '@mui/icons-material/Star';
import Heading from './Heading';
import PlayIcon from '../../../public/vectors/playIcon.svg'
import DoubleCotIcon from '../../../public/vectors/doubleCotIcon.svg'
import CircleHighlighter from '../../../public/vectors/Circles.svg'
import { ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';

const responsive = {
    superLargeDesktop: {
        breakpoint: { max: 4000, min: 1400 },
        items: 2,
        slidesToSlide: 1
    },
    desktop: {
        breakpoint: { max: 1400, min: 1199 },
        items: 2,
        slidesToSlide: 1
    },
    tablet: {
        breakpoint: { max: 1199, min: 767 },
        items: 2,
        slidesToSlide: 1
    },
    mobile: {
        breakpoint: { max: 767, min: 0 },
        items: 1,
        slidesToSlide: 1
    }
};

const CustomLeftArrow = ({ onClick }) => {
    return (
        <button onClick={onClick} className='absolute left-0 z-10 border border-[#DA00FF] rounded-full text-center w-12 h-12 pl-3 '>
            <ArrowBackIos fontSize='large' className='w-6 h-6 text-[#DA00FF]' />
        </button>
    );
};

const CustomRightArrow = ({ onClick }) => {
    return (
        <button onClick={onClick} className='absolute right-0 z-10 border border-[#DA00FF] rounded-full text-center w-12 h-12 '>
            <ArrowForwardIos fontSize='large' className='w-6 h-6 text-[#DA00FF]' />
        </button>
    );
};

export default function OurTools() {
    const carouselContent = (item: any) => (
        <div key={item} className='border-gradient h-[413px] w-[570px] flex justify-between gap-6 items-center text-black p-3 mx-auto my-12 wow animate__animated animate__fadeInUp'>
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
        <div className='pt-16 pb-32 px-20 mt-16 relative'>
            <div className='text-center mb-16 animate__animated animate__fadeInUp'>
                <Heading startText={"Inspiring stories of our"} endText={"students"} />
            </div>
            <div className='relative'>
                <Carousel
                    responsive={responsive}
                    ssr={true}
                    infinite={true}
                    autoPlay={false}
                    showDots={true}
                    arrows={true}
                    customLeftArrow={<CustomLeftArrow />}
                    customRightArrow={<CustomRightArrow />}
                    containerClass="carousel-container"
                    itemClass="carousel-item"
                >
                    {studentReviews.map(carouselContent)}
                </Carousel>
            </div>
            <style jsx global>{`
                .react-multi-carousel-dot button {
                    background: #d7d7d7;
                    border: none;
                   
                }
                .react-multi-carousel-dot--active button {
                    background: #01202b;
                    border: none;
                }
            `}</style>
        </div>
    );
}
