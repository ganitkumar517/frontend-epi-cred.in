'use client'
import React from 'react'
import Heading from './Heading'
import Image from 'next/image'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

export default function WhyPartner() {
    const data = [
        {
            title: 'Zero Risk',
            description: 'Collaborate without financial uncertainty. Epicred ensures institutes receive fees upfront, eliminating payment delays and guaranteeing stable cash flow with zero default risk.',
            images: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758016045/low-risk_krpzsr.webp',
        },
        {
            title: 'Secure & Compliant',
            description: 'We follow strict financial compliance and data security standards, ensuring complete transparency and trust in every transaction, so you and your students are always protected.',
            images: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758016081/secure_tv51u0.webp',
        },
        {
            title: 'Higher Enrollment Rates',
            description: 'Flexible EMI options attract more students by making education affordable. With reduced upfront barriers, institutes see higher admissions and improved retention.',
            images: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758016088/rates_gntzsh.webp',
        },
        {
            title: 'Upfront Fee Settlement',
            description: 'Epicred pays your institution upfront, while students repay in manageable EMIs. This ensures steady revenue for you, hassle-free operations, and smoother financial planning.',
            images: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758016072/money_1_ulrguw.webp',
        }
    ];

    // Carousel items for mobile
    const carouselItems = data.map((ele, idx) => (
        <div key={idx} className='flex flex-col items-center gap-6 px-4 py-2'>
            <div className='flex justify-center items-center'>
                <div className='bg-[#ECF2FA] rounded-full p-8 w-32 h-32 mx-auto flex items-center justify-center'>
                    <Image src={ele.images} alt={ele.title} width={100} height={100} className='w-16 h-16' />
                </div>
            </div>
            <div className='flex flex-col gap-4 items-center text-center'>
                <p className='text-base text-[#4479CE] font-bold'>{ele.title}</p>
                <p className='text-xs'>{ele.description}</p>
            </div>
        </div>
    ));

    return (
        <div className='flex flex-col lg:gap-16 gap-6 py-6 lg:py-12 md:gap-12 md:py-12'>
            <Heading endText=' EpiCred?' startText='Why Partner with ' />
            {/* Desktop/Tablet: grid, Mobile: carousel */}
            <div className='hidden sm:grid lg:grid-cols-2 grid-cols-1 gap-12 md:mx-12 mx-4 xl:mx-auto max-w-7xl'>
                {data.map((ele, idx) => (
                    <div key={idx} className='flex flex-col md:flex-row items-center md:gap-8 gap-6'>
                        <div className='flex justify-center items-center'>
                            <div className='bg-[#ECF2FA] rounded-full p-8 md:w-40 md:h-40 w-32 h-32 mx-auto'>
                                <Image src={ele.images} alt={ele.title} width={100} height={100} className='w-16 h-16 md:w-[100px] md:h-[100px]' />
                            </div>
                        </div>
                        <div className='flex flex-col md:gap-6 gap-4'>
                            <p className='md:text-2xl text-base text-[#4479CE] font-bold'>{ele.title}</p>
                            <p className='lg:text-xl md:text-base text-xs text-justify'>{ele.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className='block sm:hidden'>
                <AliceCarousel
                    items={carouselItems}
                    responsive={{
                        0: { items: 1 }
                    }}
                    controlsStrategy="alternate"
                    disableDotsControls={false}
                    disableButtonsControls={true}
                    mouseTracking
                    infinite
                />
            </div>
            <style>{`
                .alice-carousel__dots-item:not(.__custom):hover, .alice-carousel__dots-item:not(.__custom).__active {
                    width:40px;
                    border-radius: 10px;
                    background: #4479CE;
                }
                `}</style>
        </div>
    )
}
