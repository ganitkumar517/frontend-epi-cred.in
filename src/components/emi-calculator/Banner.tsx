import Image from 'next/image';
import React from 'react';


const Banner = () => {
    return (
        <div className="bg-white flex flex-col py-10"
            style={{ backgroundImage: "url('https://res.cloudinary.com/dydvnnl6r/image/upload/v1732174565/image/rcf4vmmntezruyawxumc.svg" }}>
            <div className="flex flex-col sm:flex-row-reverse justify-between items-center lg:px-16 sm:px-8 px-6">
                {/* Image First on Mobile, Right on Tablet/Desktop */}
                <div className="flex justify-center mb-4 md:mb-0">
                    <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
                        <Image
                            src={'https://res.cloudinary.com/dydvnnl6r/image/upload/w_320,h_320/tools/our-tools/tso2pknei9zxxiuttifo.svg'}
                            alt="flag"
                            layout="fill" // Dynamically fills the container
                            objectFit="contain" // Maintains aspect ratio
                            className="rounded-lg"
                            priority // Optional: adds rounded corners
                        />
                    </div>
                </div>

                {/* Title and Description */}
                <div className="flex flex-col sm:gap-4">
                    <h1 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-gradient pb-3">
                        Education Loan EMI Calculator
                    </h1>
                    <p className="lg:text-2xl text-base text-[#008] font-bold  pb-2 text-justify lg:max-w-[912px] sm:max-w-[300px]">
                        Calculate Your Education Loan EMI Quickly and Accurately with EpiCred
                    </p>
                    <p className='text-secondary-75 lg:max-w-[912px] md:max-w-[350px] pt-4 md:pt-0'>Planning for your education is an exciting journey, but understanding how to repay your education loan can be confusing. EpiCred’s Education Loan EMI Calculator makes it easy for you to figure out your monthly payments. It’s quick, accurate, and simple to use! All you need to do is enter a few details, and you’ll get an instant result. Best of all, it’s completely free, so you can make well-informed decisions about your loan without any cost.</p>
                </div>
            </div>
        </div>
    );
};

export default Banner;
