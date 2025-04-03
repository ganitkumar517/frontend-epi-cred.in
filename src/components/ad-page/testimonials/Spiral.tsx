'use client'

import React, { useEffect, useRef, useState } from 'react'
import './style.css'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';

export default function Spiral() {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const rotateY = useTransform(
        scrollYProgress,
        [0, 1.7],
        [0, -305.972]
    );

    const countryData = [
        {
            name: "Karampreet Singh",
            college: "Richmond American University",
            course: "BA in Business Management (International Business)",
            description: "I'm Karampreet Singh, and Admitio made my study abroad dream a reality. With a two-year gap after my 12th, many consultancies said I had no chance of getting a UK student visa. But Admitio guided me at every step—helping me pick the right university, answering all my questions, and simplifying the process. Thanks to their support, I’m now studying in London and excited about my future!",
            image: '/home/testimonials/karampreet-singh.svg',
            flag: '/home/testimonials/country/uk.svg'
        },
        {
            name: "Mohd Moin",
            college: "Charles Darwin University",
            course: "Master's in Information Technology (AI)",
            description: "I'm Mohd Moin, and Admitio was a game-changer for me. Navigating university applications, visas, and loans seemed overwhelming, especially since my parents couldn’t sponsor my education. But with Admitio’s expert guidance, I secured admission to Charles Darwin University, and I’m now pursuing my Master’s in AI!",
            image: '/home/testimonials/mohd-moin.svg',
            flag: '/home/testimonials/country/australia.svg'
        },
        {
            name: "Ritu Rani",
            college: "University of Law",
            course: "Msc Project management",
            description: "I'm Ritu Rani, and I’m grateful to Admitio for making my study abroad process smooth and stress-free. They helped me choose the perfect course and were always available to clear my doubts. Their guidance made everything easy, and today, I’m pursuing my MSc in Project Management at the University of Law!",
            image: '/home/testimonials/ritu-rani.svg',
            flag: '/home/testimonials/country/uk.svg'
        },
        {
            name: "Saranjeet Kaur",
            college: "Aston University",
            course: "MSc in Business and Management",
            description: "I'm Saranjeet Kaur, and Admitio played a crucial role in my study abroad journey. From selecting the right course to helping me secure an education loan, they made the entire process hassle-free. Thanks to their support, I got into Aston University, a top-ranked institution for business education!",
            image: '/home/testimonials/saranjeet-kaur.svg',
            flag: '/home/testimonials/country/uk.svg'
        },
        {
            name: "Karan Das",
            college: "University of Law",
            course: "Msc Project management",
            description: "Admitio made my study abroad experience seamless! Their AI Course Finder helped me shortlist universities, and their team guided me through the loan process. I highly recommend their free and reliable services. Thanks to them, I’m now pursuing my MSc in Project Management at the University of Law!",
            image: '/home/testimonials/karan-dass.svg',
            flag: '/home/testimonials/country/uk.svg'
        },
    ];

    const translateY = useTransform(
        scrollYProgress,
        [0, 1.7],
        [0, -49.995]
    );

    return (
        <div className="spiral-container h-[230vh] " ref={containerRef}>
            <div className="">
                <div className="spiral-wrapper">
                    <div className="spiral-item">
                        <motion.div
                            className="spiral-block first"
                            style={{
                                willChange: 'transform',
                                transform: `translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                transformStyle: 'preserve-3d',
                                rotateY: rotateY,
                            }}
                        >
                            <div className="spiral-box">
                                <motion.div
                                    className="spiral-content-block"
                                    style={{
                                        willChange: 'transform',
                                        transform: `translate3d(0px, ${translateY.get()}rem, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                        transformStyle: 'preserve-3d',
                                        translateY: translateY,
                                    }}
                                >
                                    <div className="card-content-block overflow-hidden">
                                        <div className='flex gap-8 items-center justify-between self-start w-full'>
                                            <div>
                                                <div className="service-title !text-start text-2xl">{countryData[0].name}</div>
                                            </div>
                                            <div className='max-w-[90px] max-h-[90px] w-full h-full rounded-lg overflow-hidden'>
                                                <Image src={countryData[0].image} width={90} height={90} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-2 w-full items-start '>
                                            <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>College <AccountBalanceIcon /></span>{countryData[0].college}</div>
                                            <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>Course <LibraryBooksIcon /></span>{countryData[0].course}</div>
                                        </div>
                                        <div className='flex justify-center items-center h-full'>
                                            <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-full'>
                                                <p className="card-description !text-justify">{countryData[0].description}</p>
                                            </div>
                                            <Image src={countryData[0].flag} width={380} height={190} alt='country-flag' className='absolute bottom-0 left-0 right-0 z-0   ' />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                            <div className="spiral-block">
                                <div className="spiral-box _01">
                                    <motion.div
                                        className="spiral-content-block"
                                        style={{
                                            willChange: 'transform',
                                            transform: `translate3d(0px, ${translateY.get()}rem, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                            transformStyle: 'preserve-3d',
                                        }}
                                    >

                                        <div className="card-content-block overflow-hidden">
                                            <div className='flex gap-8 items-center justify-between self-start w-full'>
                                                <div>
                                                    <div className="service-title !text-start text-2xl">{countryData[1].name}</div>
                                                </div>
                                                <div className='max-w-[90px] max-h-[90px] w-full h-full rounded-lg overflow-hidden'>
                                                    <Image src={countryData[1].image} width={90} height={90} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                </div>
                                            </div>
                                            <div className='flex flex-col gap-2 w-full items-start'>
                                                <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>College <AccountBalanceIcon /></span>{countryData[1].college}</div>
                                                <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>Course <LibraryBooksIcon /></span>{countryData[1].course}</div>
                                            </div>
                                            <div className='flex justify-center items-center h-full'>
                                                <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-full'>
                                                    <p className="card-description !text-justify">{countryData[1].description}</p>
                                                </div>
                                                <Image src={countryData[1].flag} width={380} height={190} alt='country-flag' className='absolute bottom-0 left-0 right-0 z-0 h-auto' />
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                                <div className="spiral-block">
                                    <div className="spiral-box _02">
                                        <motion.div
                                            className="spiral-content-block"
                                            style={{
                                                willChange: 'transform',
                                                transform: `translate3d(0px, ${translateY.get()}rem, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                                transformStyle: 'preserve-3d',
                                            }}
                                        >

                                            <div className="card-content-block overflow-hidden">
                                                <div className='flex gap-8 items-center justify-between self-start w-full'>
                                                    <div>
                                                        <div className="service-title !text-start text-2xl">{countryData[2].name}</div>
                                                    </div>
                                                    <div className='max-w-[90px] max-h-[90px] w-full h-full rounded-lg overflow-hidden'>
                                                        <Image src={countryData[2].image} width={90} height={90} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                    </div>
                                                </div>
                                                <div className='flex flex-col gap-2 w-full items-start'>
                                                    <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>College <AccountBalanceIcon /></span>{countryData[2].college}</div>
                                                    <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>Course <LibraryBooksIcon /></span>{countryData[2].course}</div>
                                                </div>
                                                <div className='flex justify-center items-center h-full'>
                                                    <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-full'>
                                                        <p className="card-description !text-justify">{countryData[2].description}</p>
                                                    </div>
                                                    <Image src={countryData[2].flag} width={380} height={190} alt='country-flag' className='absolute bottom-0 left-0 right-0 z-0 h-auto' />
                                                </div>
                                            </div>
                                        </motion.div>
                                    </div>
                                    <div className="spiral-block">
                                        <div className="spiral-box _03">
                                            <motion.div
                                                className="spiral-content-block"
                                                style={{
                                                    willChange: 'transform',
                                                    transform: `translate3d(0px, ${translateY.get()}rem, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                                    transformStyle: 'preserve-3d',
                                                }}
                                            >
                                                <div className="card-content-block overflow-hidden">
                                                    <div className='flex gap-8 items-center justify-between self-start w-full'>
                                                        <div>
                                                            <div className="service-title !text-start text-2xl">{countryData[3].name}</div>
                                                        </div>
                                                        <div className='max-w-[90px] max-h-[90px] w-full h-full rounded-lg overflow-hidden'>
                                                            <Image src={countryData[3].image} width={90} height={90} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                        </div>
                                                    </div>
                                                    <div className='flex flex-col gap-2 w-full items-start'>
                                                        <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>College <AccountBalanceIcon /></span>{countryData[3].college}</div>
                                                        <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>Course <LibraryBooksIcon /></span>{countryData[3].course}</div>
                                                    </div>
                                                    <div className='flex justify-center items-center h-full'>
                                                        <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-full'>
                                                            <p className="card-description !text-justify">{countryData[3].description}</p>
                                                        </div>
                                                        <Image src={countryData[3].flag} width={380} height={190} alt='country-flag' className='absolute bottom-0 left-0 right-0 z-0 h-auto' />
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </div>
                                        <div className="spiral-block">
                                            <div className="spiral-box _04">
                                                <motion.div
                                                    className="spiral-content-block"
                                                    style={{
                                                        willChange: 'transform',
                                                        transform: `translate3d(0px, ${translateY.get()}rem, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                                        transformStyle: 'preserve-3d',
                                                    }}
                                                >
                                                    <div className="card-content-block overflow-hidden">
                                                        <div className='flex gap-8 items-center justify-between self-start w-full'>
                                                            <div>
                                                                <div className="service-title !text-start text-2xl">{countryData[4].name}</div>
                                                            </div>
                                                            <div className='max-w-[90px] max-h-[90px] w-full h-full rounded-lg overflow-hidden'>
                                                                <Image src={countryData[4].image} width={90} height={90} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                            </div>
                                                        </div>
                                                        <div className='flex flex-col gap-2 w-full items-start'>
                                                            <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>College <AccountBalanceIcon /></span>{countryData[4].college}</div>
                                                            <div className="text-[10px] font-normal flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 text-black'>Course <LibraryBooksIcon /></span>{countryData[4].course}</div>
                                                        </div>
                                                        <div className='flex justify-center items-center h-full'>
                                                            <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-full'>
                                                                <p className="card-description !text-justify">{countryData[4].description}</p>
                                                            </div>
                                                            <Image src={countryData[4].flag} width={380} height={190} alt='country-flag' className='absolute bottom-0 left-0 right-0 z-0 h-auto' />
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}