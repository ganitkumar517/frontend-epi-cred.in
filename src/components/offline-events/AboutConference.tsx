'use client'
import Image from 'next/image';
import React from 'react';
import AboutImage from '../../../public/image/About-conference.svg'
export default function AboutConference() {
    

    

    return (
        <div className='flex items-center justify-center  mt-10'>
             <div className='w-1/2 pl-20'>
                
                <Image src={AboutImage} alt='offline-event-image' width={528} height={577} />
            </div>
            <div className=' flex gap-4 w-1/2 flex-col pt-28'>
                <h1 className='text-gradient text-[64px] font-bold whitespace-nowrap'>About Conference</h1>
                <p className='text-[20px] text-[#3A3A3A] '>Dream of studying abroad? Join India's biggest student hub! Learn from toppers, chat with international students, win big prizes, and discover how education loans can make your dream a reality!</p>
                <p className='text-[#02347D] text-[24px] font-bold'>Building no 404, CyberHub, Gurugram</p>
                <div className='flex gap-4 mt-20 text-center'>
                    <div className='bg-[#02347D] p-4 text-white '>
                     <p className='text-4xl font-bold'>4</p>
                     <p className='text-xs'>Hours Event</p>
                    </div>
                    <div className='bg-[#02347D] p-4 text-white'>
                    <div className='flex justify-evenly gap-1 '>
                     <p className='text-4xl  font-bold'>15</p>
                     <p className='text-3xl  font-bold'>+</p>
                    </div>
                     <p className='text-xs'>Activities</p>
                    </div>
                </div>
             </div>
           

        </div>
    );
}
