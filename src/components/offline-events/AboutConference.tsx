'use client'
import Image from 'next/image';
import React from 'react';
import AboutImage from '../../../public/image/About-conference.svg'
export default function AboutConference() {
    

    

    return (
        <div className='flex items-center justify-center gap-20 mt-10'>
             <div className='relative'>
                <div className='w-[374px] h-[473px] '></div>
                <Image src={AboutImage} alt='offline-event-image' className='w-[374px] h-[473px] absolute top-10 left-10' />
            </div>
            <div className='w-[450px] flex gap-4 flex-col mt-32'>
                <h1 className='text-gradient text-5xl font-bold'>About Conference</h1>
                <p className='text-[16px]'>Dream of studying abroad? Join India's biggest student hub! Learn from toppers, chat with international students, win big prizes, and discover how education loans can make your dream a reality!</p>
                <p className='text-[#02347D]'>Building no 404, CyberHub, Gurugram</p>
                <div className='flex gap-4 mt-12'>
                    <div className='bg-[#02347D] p-4 text-white'>
                     <p className='text-4xl font-bold'>4</p>
                     <p className='text-xs'>Hours Event</p>
                    </div>
                    <div className='bg-[#02347D] p-4 text-white'>
                     <p className='text-4xl font-bold'>15 +</p>
                     <p className='text-xs'>Activities</p>
                    </div>
                </div>
             </div>
           
        </div>
    );
}
