'use client'
import React from 'react';
import Image from 'next/image';
import Carousel from 'react-elastic-carousel';
import { breakPoints, toolCarousel } from './constant';
import HighLighter from '../../../public/vectors/OurToolHighlighter.svg'
export default function OurTools() {
    const carouselContent = (item) => (
        <div className='flex flex-col justify-between items-center h-full text-white p-4'>
            <Image src={item.image} alt={item.title} width={150} height={100} className='pt-10' />
            <div className='flex flex-col gap-4 text-center text-black'>
                <h2 className='font-bold text-3xl'>{item.title}</h2>
                <p className='text-xl'>{item.description}</p>
            </div>
            <button className='bg-primary-300 py-3 px-6 rounded-10 w-full'>{item.buttonText}</button>
        </div>
    );

    return (
        <div className='bg-[#15294B] p-20'>
            <div className='text-center mb-16 relative'>
                <span className='font-bold text-4xl text-white'>
                    {"Our"}
                    <span className='text-primary-300 ml-2'>{"tools"}</span>
                </span>
                <Image src={HighLighter} className='absolute right-[44%] -top-2' />
            </div>
            <div>
                <Carousel breakPoints={breakPoints}>
                    {toolCarousel.map((item, index) => (
                        <div key={index} className='bg-success-50 w-[350px] h-[500px] rounded-10'>
                            {carouselContent(item)}
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    );
}
