'use client'
import React from 'react';
import Image from 'next/image';
import { Carousel, CarouselResponsiveOption } from 'primereact/carousel';
import { Button } from 'primereact/button';
import HighLighter from '../../../public/vectors/OurToolHighlighter.svg';
import { breakPoints, toolCarousel } from './constant';

interface ToolCarouselItem {
    image: string;
    title: string;
    description: string;
    buttonText: string;
}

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

const OurTools: React.FC = () => {
    const carouselContent = (item: ToolCarouselItem) => (
        <div key={item.title} className='bg-success-50 mx-16 h-[500px] rounded-10'>
            <div className='flex flex-col justify-between items-center h-full text-white p-4'>
                <Image src={item.image} alt={item.title} width={150} height={100} className='pt-10' />
                <div className='flex flex-col gap-4 text-center text-black'>
                    <h2 className='font-bold text-3xl'>{item.title}</h2>
                    <p className='text-xl'>{item.description}</p>
                </div>
                <Button label={item.buttonText} className='bg-primary-300 py-3 px-6 rounded-10 w-full' />
            </div>
        </div>
    );

    return (
        <div className='bg-[#15294B] p-20'>
            <div className='text-center mb-16'>
                <span className='font-bold text-4xl text-white relative'>
                    {"Our"}
                    <span className='text-primary-300 ml-2'>{"tools"}</span>
                    <Image src={HighLighter} alt="Highlighter" className='absolute right-0 -top-2' />
                </span>
            </div>
            <div>
                <Carousel value={toolCarousel} numVisible={3} numScroll={1} responsiveOptions={responsiveOptions} className="custom-carousel" circular autoplayInterval={3000} itemTemplate={carouselContent} />
            </div>
        </div>
    );
}

export default OurTools;
