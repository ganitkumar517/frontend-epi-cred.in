
'use client'
import React from 'react';
import Image from 'next/image';
import { PopupButton } from 'react-calendly';

const Banner = () => {
    return (
        <div className="relative w-full bg-white h-auto lg:py-20 md:py-10 py-0 ">
            <div className="flex flex-col lg:flex-row items-center justify-between w-full h-full md:gap-12 gap-9">
                {/* Left Section: Text and Buttons */}
                <div className="flex flex-col xl:pl-24 md:pl-12 pl-4 xl:gap-10 md:gap-6 gap-4 mt-7 md:mt-0 z-30 w-full">
                    <div>
                        <h2 className="font-bold md:text-6xl text-2xl relative leading-tight">
                            Boost Admissions with<br />
                            <span className="inline text-[#9D51FF]">No-Cost EMI</span>
                        </h2>
                    </div>
                    <p className="md:text-2xl text-base md:max-w-[580px] max-w-[280px]">
                        Join EpiCred’s network and unlock innovation, impact, and shared growth.
                    </p>
                    <div className="flex justify-between md:justify-start pr-4 gap-4 mt-2 lg:mt-4 z-30 flex-wrap">
                        <PopupButton
                            url="https://calendly.com/simran-jakhar-epicred"
                            rootElement={document.body} // required
                            text="Book a Demo"
                            styles={{ background: 'linear-gradient(180deg, #6F00FF 0%, #36007C 100%)' }}
                            className="text-white md:text-base text-xs px-6 py-3 w-full md:w-[180px] lg:w-[200px] rounded-lg font-bold hover:scale-105 transition-custom text-nowrap cursor-pointer"
                        />
                        {/* <button
                            className="border border-[#6F00FF] rounded-xl p-2 md:text-base text-xs w-[150px] md:w-[180px] lg:w-[200px] px-6 font-bold hover:scale-105 transition-custom cursor-pointer bg-white text-transparent bg-clip-text"
                            style={{
                                background: 'linear-gradient(180deg, #6F00FF 0%, #36007C 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            Partner with Us
                        </button> */}
                    </div>
                </div>
                {/* Right Section: Banner Image */}
                <div className="flex justify-center items-center w-full mb-6 md:mb-0">
                    <Image
                        src={'https://res.cloudinary.com/dydvnnl6r/image/upload/v1758113249/banner_nwwwlr.webp'}
                        alt={"partner-banner-image"}
                        width={468}
                        height={375}
                        priority
                        decoding="async"
                        className="z-20 w-[260px] h-auto md:w-[400px] md:h-[320px] xl:w-[468px] xl:h-[375px] object-contain"
                    />
                </div>
            </div>
        </div>
    );
};

export default Banner;