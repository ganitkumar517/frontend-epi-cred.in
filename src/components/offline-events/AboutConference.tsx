'use client'
import Image from 'next/image';
import React from 'react';
const AboutImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/image/y8coxjpza6ofrdoezr97";

export default function AboutConference() {
    return (
        <div className='flex flex-col-reverse lg:flex-row items-center justify-center mt-10 lg:mt-16 px-4 sm:px-8 gap-10 lg:px-20'>
            {/* Image Section */}
            <div className='w-full md:w-1/2 flex justify-center lg:justify-start lg:pl-8'>
                <Image src={AboutImage} alt='offline-event-image' width={528} height={577} className='w-[300px] sm:w-[400px] md:w-[528px] h-auto' />
            </div>
            {/* Text Section */}
            <div className='w-full md:w-1/2 flex flex-col items-center lg:items-start pt-12 lg:pt-28'>
                <h1 className='text-gradient text-4xl sm:text-5xl md:text-6xl font-bold text-center lg:text-left whitespace-nowrap'>
                    About Conference
                </h1>
                <p className='text-lg sm:text-xl text-[#3A3A3A] mt-4 text-justify '>
                    Dream of studying abroad? Join India's biggest student hub! Learn from toppers, chat with international students, win big prizes, and discover how education loans can make your dream a reality!
                </p>
                <p className='text-[#02347D] text-xl sm:text-2xl font-bold mt-4 text-center lg:text-left'>
                    Building no 404, CyberHub, Gurugram
                </p>
                <div className='flex gap-4 mt-12 lg:mt-20 text-center justify-center lg:justify-start'>
                    {/* Event Info Box */}
                    <div className='bg-[#02347D] p-4 text-white flex flex-col items-center'>
                        <p className='text-3xl sm:text-4xl font-bold'>4</p>
                        <p className='text-xs sm:text-sm'>Hours Event</p>
                    </div>
                    <div className='bg-[#02347D] p-4 text-white flex flex-col items-center'>
                        <div className='flex gap-1 items-center'>
                            <p className='text-3xl sm:text-4xl font-bold'>15</p>
                            <p className='text-2xl sm:text-3xl font-bold'>+</p>
                        </div>
                        <p className='text-xs sm:text-sm'>Activities</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
