'use client'
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import BannerImage from '../../../public/image/offline-event-banner.svg'
export default function Banner() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const eventDate = new Date('2024-09-31T00:00:00'); // Replace with your event date
        const interval = setInterval(() => {
            const now = new Date();
            const difference = eventDate.getTime() - now.getTime();

            if (difference <= 0) {
                clearInterval(interval);
                // Optionally handle what happens when the countdown reaches zero
            } else {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);
                const seconds = Math.floor((difference / 1000) % 60);

                setTimeLeft({ days, hours, minutes, seconds });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className='flex items-center justify-evenly'>
            <div className='w-1/2 flex  flex-col'>
                <h1 className='text-gradient text-[65px] font-bold'>Students<br/> <span className='whitespace-nowrap'>Conference 2024</span></h1>
                <div className='flex items-center gap-4 font-bold'>
                    <span className='flex flex-col items-center mt-7 text-6xl text-[#02347D]'>{timeLeft.days}<span className='text-xl'>Days</span></span>
                    <span className='text-6xl text-[#02347D]'>:</span>
                    <span className='flex flex-col items-center text-6xl mt-7 text-[#02347D]'>  {timeLeft.hours} <span className='text-xl'>Hours</span></span>
                    <span className='text-6xl text-[#02347D]'>:</span>
                    <span className='flex flex-col items-center text-6xl mt-7 text-[#02347D]'>  {timeLeft.minutes}<span className='text-xl'>Mins</span></span>
                    <span className='text-6xl text-[#02347D]'>:</span>
                    <span className='flex flex-col items-center text-6xl mt-7 text-[#02347D]'>  {timeLeft.seconds}<span className='text-xl'>Secs</span></span>
                </div>
            </div>
            <div className='relative pr-12'>
                <div className='w-[374px] h-[473px] border-2 border-red-700'></div>
                <Image src={BannerImage} alt='offline-event-image' className='w-[374px] h-[473px] absolute top-10 left-10' />
            </div>
        </div>
    );
}
