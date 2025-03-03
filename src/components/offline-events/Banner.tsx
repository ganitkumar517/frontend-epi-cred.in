'use client'
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
const BannerImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/w_374,h_473,c_scale,q_auto:best,f_auto/v1/image/fmpzi6pwxhggmqf0hk3e"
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
        <div className='flex flex-col-reverse lg:flex-row items-center justify-evenly -mt-10 md:mt-0'>
            <div className='w-full md:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left mt-10 md:mt-16 lg:mt-0'>
                <h1 className='text-gradient text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight'>
                    Students<br />
                    <span className='whitespace-nowrap'>Conference 2024</span>
                </h1>
                <div className='flex items-center gap-2 sm:gap-4 font-bold'>
                    <div className='flex flex-col items-center mt-7 text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>
                        {timeLeft.days}
                        <span className='text-base sm:text-lg lg:text-xl'>Days</span>
                    </div>
                    <span className='text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>:</span>
                    <div className='flex flex-col items-center mt-7 text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>
                        {timeLeft.hours}
                        <span className='text-base sm:text-lg lg:text-xl'>Hours</span>
                    </div>
                    <span className='text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>:</span>
                    <div className='flex flex-col items-center mt-7 text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>
                        {timeLeft.minutes}
                        <span className='text-base sm:text-lg lg:text-xl'>Mins</span>
                    </div>
                    <span className='text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>:</span>
                    <div className='flex flex-col items-center mt-7 text-4xl sm:text-5xl lg:text-6xl text-[#02347D]'>
                        {timeLeft.seconds}
                        <span className='text-base sm:text-lg lg:text-xl'>Secs</span>
                    </div>
                </div>
            </div>
            <div className='relative pr-0 md:pr-12 mt-8 md:mt-0'>
                <div className='w-[300px] md:w-[374px] h-[400px] md:h-[473px] border-2 border-red-700'></div>
                <Image src={BannerImage} alt='offline-event-image' priority width={374} height={473} className='absolute top-5 sm:top-6 md:top-10 left-5 sm:left-6 md:left-10 w-[300px] md:w-[374px] h-[400px] md:h-[473px]' />
            </div>
        </div>
    );
}
