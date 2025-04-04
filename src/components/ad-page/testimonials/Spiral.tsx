'use client'

import React, { useEffect, useRef, useState } from 'react'
import './style.css'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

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
            name: "Dinesh",
            college: "Regent College",
            course: "30 Lakhs",
            description: 'Epicred made the whole loan process simple and stress-free for my studies in UK. Their team was super supportive, and I’m really thankful for their help!',
            image: '/home/testimonials/karampreet-singh.svg',
            flag: '/home/testimonials/country/uk.svg'
        },
        {
            name: "Amma Zaid",
            college: "Parsons School of Design",
            course: "70 Lakhs",
            description: 'Epicred made my loan process smooth and stress-free for studying at Parsons. They also guided me with scholarship options.',
            image: '/home/testimonials/ritu-rani.svg',
            flag: '/home/testimonials/country/usa.svg'
        },
        {
            name: "Annish",
            college: "Griffith College",
            course: "20 Lakhs",
            description: 'Epicred made my study abroad loan process easy and smooth. Their team supported me at every step, and I’m really grateful for their help!',
            image: '/home/testimonials/mohd-moin.svg',
            flag: '/home/testimonials/country/ireland.svg'
        },
        {
            name: "Amarjeet Singh",
            college: "Canadore College",
            course: "18 Lakhs",
            description: 'Epicred made my loan process smooth and stress-free for Canadore College, Canada. Their team was helpful and supportive at every step. I’m really happy with their service!',
            image: '/home/testimonials/saranjeet-kaur.svg',
            flag: '/home/testimonials/country/canada.svg'
        },
        {
            name: "BS Sagar",
            college: "Drexel University",
            course: "40 Lakhs",
            description: "It was a great experience to sanctioned my education loan through EpiCred.They supported like friend throughout the process",
            image: '/home/testimonials/karan-dass.svg',
            flag: '/home/testimonials/country/usa.svg'
        },
    ];

    const translateY = useTransform(
        scrollYProgress,
        [0, 1.7],
        [0, 189.995]
    );

    return (
        <div className="spiral-container lg:h-[240vh] h-[200vh] -mb-80 lg:mb-0  " ref={containerRef}>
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
                                translateY: translateY,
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
                                            <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 font-normal text-black'>College <AccountBalanceIcon className='text-xs' /></span>{countryData[0].college}</div>
                                            <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2  font-normal text-black'>Loan Amount <CurrencyRupeeIcon className='text-xs' /></span>{countryData[0].course}</div>
                                        </div>
                                        <div className='flex justify-center items-center h-full'>
                                            <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-auto'>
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
                                                <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex font-normal items-center gap-2 text-black'>College <AccountBalanceIcon className='text-xs' /></span>{countryData[1].college}</div>
                                                <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex  font-normal items-center gap-2 text-black'>Loan Amount <CurrencyRupeeIcon className='text-xs' /></span>{countryData[1].course}</div>
                                            </div>
                                            <div className='flex justify-center items-center h-full'>
                                                <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-auto'>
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
                                                    <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex font-normal items-center gap-2 text-black'>College <AccountBalanceIcon className='text-xs' /></span>{countryData[2].college}</div>
                                                    <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex  font-normal  items-center gap-2 text-black'>Loan Amount <CurrencyRupeeIcon className='text-xs' /></span>{countryData[2].course}</div>
                                                </div>
                                                <div className='flex justify-center items-center h-full'>
                                                    <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-auto'>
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
                                                        <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center font-normal gap-2 text-black'>College <AccountBalanceIcon className='text-xs' /></span>{countryData[3].college}</div>
                                                        <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center font-normal gap-2 text-black'>Loan Amount <CurrencyRupeeIcon className='text-xs' /></span>{countryData[3].course}</div>
                                                    </div>
                                                    <div className='flex justify-center items-center h-full'>
                                                        <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-auto'>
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
                                                            <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 font-normal text-black'>College <AccountBalanceIcon className='text-xs' /></span>{countryData[4].college}</div>
                                                            <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 font-normal text-black'>Loan Amount <CurrencyRupeeIcon className='text-xs' /></span>{countryData[4].course}</div>
                                                        </div>
                                                        <div className='flex justify-center items-center h-full'>
                                                            <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg overflow-scroll  max-h-32 h-auto'>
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