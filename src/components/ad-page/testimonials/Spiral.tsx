'use client'

import React, { useEffect, useRef, useState } from 'react'
import './style.css'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';

export default function Spiral() {
    const containerRef = useRef(null);
    const scrollableRefs = useRef<HTMLDivElement[]>([]);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Add refs for scrollable content
    useEffect(() => {
        // Find all scrollable content divs
        const scrollableElements = document.querySelectorAll('.scrollable-content');
        scrollableRefs.current = Array.from(scrollableElements) as HTMLDivElement[];

        // Add event listeners to prevent scroll propagation
        const handleWheel = (e: WheelEvent) => {
            e.stopPropagation();
        };

        scrollableRefs.current.forEach(element => {
            element.addEventListener('wheel', handleWheel, { passive: false });
        });

        return () => {
            scrollableRefs.current.forEach(element => {
                element.removeEventListener('wheel', handleWheel);
            });
        };
    }, []);

    const rotateY = useTransform(
        scrollYProgress,
        [0, 1.7],
        [0, -305.972]
    );

    const countryData = [
        {
            name: "Amisha Charak",
            college: "University Of Bolton",
            course: "30 Lakhs",
            description: `I am Amisha. When I first considered taking an educational loan, I was overwhelmed by the options and worried about making the wrong choice. EpiCred changed my perspective completely. Their personalized approach made me feel valued from the first consultation. They patiently explained each detail and alleviated my concerns. This helped me choose the best financial plan for my studies, and I got 30 Lakhs as an education loan. I am now studying at the University of Bolton. Today, I can proudly say that EpiCred not only funded my education but also supported me emotionally through the entire process.`,
            image: '/home/testimonials/amisha.svg',
            flag: '/home/testimonials/country/uk.svg'
        },
        {
            name: "Amma Zaid",
            college: "Parsons School Of Design",
            course: "70 Lakhs",
            description: `Hey, I’m Amma Zaid. Let me tell you, deciding on an educational loan isn't easy. I spent days researching, comparing rates, and feeling lost in the sea of information. EpiCred stood out because they didn't just offer loans. They offered clarity and reassurance. The team answered every question patiently. I received a huge amount of 70 lakhs that has helped release the financial burden on me. Thank you, EpiCred!`,
            image: '/home/testimonials/amma-zaid.svg',
            flag: '/home/testimonials/country/usa.svg'
        },
        {
            name: "Annish D'Souza",
            college: "Griffith College",
            course: "20 Lakhs",
            description: `Taking an educational loan was one of the scariest choices I ever made. I can still recall how unsure I was about my future, wondering if I could ever afford to follow my dreams. EpiCred was a lifesaver, like a beacon of hope. Their team offered me financial aid and empathized with my fears, walking me through each step with care and compassion. I'm really grateful to the EpiCred team. I'm currently enrolled at my dream university and confident that my future is in safe hands.`,
            image: '/home/testimonials/annish.svg',
            flag: '/home/testimonials/country/ireland.svg'
        },
        {
            name: "Dinesh",
            college: "Regent College",
            course: "30 Lakhs",
            description: 'I always dreamed of studying abroad, but financing my education felt like an impossible hurdle. I didn’t have any collateral to secure a loan, and even though my academics were strong, my financial situation wasn’t stable enough to fund my studies on my own. At one point, I genuinely felt like giving up. Every bank I approached either asked for collateral or complicated documentation that I couldn’t provide. Then, I came across EpiCred. Their team assured me that a collateral-free loan was possible and guided me through the entire process with clarity. They broke down my options, helped me understand the requirements, and even took care of my documentation. What once felt like an impossible dream is now my reality. I’m studying at Regent College, and it’s all thanks to EpiCred. I can’t express how grateful I am for their support.',
            image: '/home/testimonials/dinesh.svg',
            flag: '/home/testimonials/country/canada.svg'
        },
        {
            name: "Ramandeep Kaur",
            college: "University Of Bedfordshire",
            course: "30 Lakhs",
            description: "Selecting EpiCred for my student loan was seriously the a good decision. At first, I was kind of on the fence, unsure if I could handle the money side of things. When I started looking, I was totally puzzled by all the confusing stuff like collateral vs. non-collateral loans, interest rates, repayment schedules, and an endless list of paperwork. I was totally lost! But from the first time I called EpiCred, their experts were totally professional and friendly, which totally put my nerves at ease. They took the time to explain everything, figured out what kind of loan was best for me, and even helped me get my paperwork in order without any hassle. Thanks to EpiCred, with a loan of 30 lakhs, I'm now pursuing my dreams with financial security and peace of mind, without the overwhelming stress I initially felt.",
            image: '/home/testimonials/ramandeep.svg',
            flag: '/home/testimonials/country/usa.svg'
        },
    ];

    const translateY = useTransform(
        scrollYProgress,
        [0, 1.7],
        [0, 389.995]
    );

    const translateYAllDesktop = useTransform(scrollYProgress, [0, 1], [0, 0]);
    const translateYAllMobile = useTransform(scrollYProgress, [0, 1], [0, 100]);

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
        checkScreenSize(); // Initial check
        window.addEventListener("resize", checkScreenSize);
        return () => window.removeEventListener("resize", checkScreenSize);
    }, []);

    return (
        <div className="spiral-container lg:h-[200vh] md:h-[150vh] h-[180vh] -mb-20 lg:mb-40 md:mt-0 mt-10" ref={containerRef}>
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
                                translateY: isMobile ? translateYAllMobile : translateYAllDesktop,
                            }}
                        >
                            <div className="spiral-box">
                                <motion.div
                                    className="spiral-content-block"
                                    style={{
                                        willChange: 'transform',
                                        transform: `translate3d(0px, ${translateY.get()}rem, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)`,
                                        transformStyle: 'preserve-3d',
                                        // translateY: translateY,
                                    }}
                                >
                                    <div className="card-content-block overflow-hidden">
                                        <div className='flex gap-8 items-center justify-between self-start w-full'>
                                            <div className='flex flex-col gap-2 w-full items-start '>
                                                <div className='mb-4'>
                                                    <div className="service-title !text-start text-2xl">{countryData[0].name}</div>
                                                </div>
                                                <div className="text-[10px] font-bold flex items-start gap-2 text-[#5D0033]"><span className='flex items-center gap-2 font-normal text-black'>College <AccountBalanceIcon className='!text-xs' /></span>{countryData[0].college}</div>
                                                <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2  font-normal text-black'>Loan Amount <CurrencyRupeeIcon className='!text-xs' /></span>{countryData[0].course}</div>
                                            </div>
                                            <div className='max-w-[100px] max-h-[120px] w-full h-full rounded-lg overflow-hidden'>
                                                <Image src={countryData[0].image} width={120} height={120} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                            </div>
                                        </div>

                                        <div className='flex justify-center items-center h-full'>
                                            <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg  overflow-y-auto max-h-32 h-auto scrollable-content'>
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
                                                <div className='flex flex-col gap-2 w-full items-start'>
                                                    <div className='mb-4'>
                                                        <div className="service-title !text-start text-2xl">{countryData[1].name}</div>
                                                    </div>
                                                    <div className="text-[10px] font-bold flex items-start whitespace-nowrap gap-2 text-[#5D0033]"><span className='flex font-normal items-center gap-2 text-black'>College <AccountBalanceIcon className='!text-xs' /></span>{countryData[1].college}</div>
                                                    <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex  font-normal items-center gap-2 text-black'>Loan Amount <CurrencyRupeeIcon className='!text-xs' /></span>{countryData[1].course}</div>
                                                </div>
                                                <div className='max-w-[100px] max-h-[120px] w-full h-full rounded-lg overflow-hidden'>
                                                    <Image src={countryData[1].image} width={120} height={120} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                </div>
                                            </div>

                                            <div className='flex justify-center items-center h-full'>
                                                <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg  overflow-y-auto max-h-32 h-auto scrollable-content'>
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
                                                    <div className='flex flex-col gap-2 w-full items-start'>
                                                        <div className='mb-4'>
                                                            <div className="service-title !text-start text-2xl">{countryData[2].name}</div>
                                                        </div>
                                                        <div className="text-[10px] font-bold flex items-start gap-2 text-[#5D0033]"><span className='flex font-normal items-center gap-2 text-black'>College <AccountBalanceIcon className='!text-xs' /></span>{countryData[2].college}</div>
                                                        <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex  font-normal  items-center gap-2 text-black'>Loan Amount <CurrencyRupeeIcon className='!text-xs' /></span>{countryData[2].course}</div>
                                                    </div>
                                                    <div className='max-w-[100px] max-h-[120px] w-full h-full rounded-lg overflow-hidden'>
                                                        <Image src={countryData[2].image} width={120} height={120} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                    </div>
                                                </div>
                                                <div className='flex justify-center items-center h-full'>
                                                    <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg  overflow-y-auto max-h-32 h-auto scrollable-content'>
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
                                                        <div className='flex flex-col gap-2 w-full items-start'>
                                                            <div className='mb-4'>
                                                                <div className="service-title !text-start text-2xl">{countryData[3].name}</div>
                                                            </div>
                                                            <div className="text-[10px] font-bold flex items-start gap-2 text-[#5D0033]"><span className='flex items-center font-normal gap-2 text-black'>College <AccountBalanceIcon className='!text-xs' /></span>{countryData[3].college}</div>
                                                            <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center font-normal gap-2 text-black'>Loan Amount <CurrencyRupeeIcon className='!text-xs' /></span>{countryData[3].course}</div>
                                                        </div>
                                                        <div className='max-w-[100px] max-h-[120px] w-full h-full rounded-lg overflow-hidden'>
                                                            <Image src={countryData[3].image} width={120} height={120} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                        </div>
                                                    </div>

                                                    <div className='flex justify-center items-center h-full'>
                                                        <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg  overflow-y-auto max-h-32 h-auto scrollable-content'>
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
                                                            <div className='flex flex-col gap-2 w-full items-start'>
                                                                <div className='mb-4'>
                                                                    <div className="service-title !text-start text-2xl">{countryData[4].name}</div>
                                                                </div>
                                                                <div className="text-[10px] font-bold flex items-start whitespace-nowrap gap-2 text-[#5D0033]"><span className='flex items-center gap-2 font-normal text-black'>College <AccountBalanceIcon className='!text-xs' /></span>{countryData[4].college}</div>
                                                                <div className="text-[10px] font-bold flex  gap-2 text-[#5D0033]"><span className='flex items-center gap-2 font-normal text-black'>Loan Amount <CurrencyRupeeIcon className='!text-xs' /></span>{countryData[4].course}</div>
                                                            </div>
                                                            <div className='max-w-[100px] max-h-[120px] w-full h-full rounded-lg overflow-hidden'>
                                                                <Image src={countryData[4].image} width={120} height={120} loading="lazy" alt="priya-sharma-image" className='w-full h-full' />
                                                            </div>
                                                        </div>

                                                        <div className='flex justify-center items-center h-full'>
                                                            <div className='bg-[rgba(255,255,255,0.90)] z-10 relative p-2 rounded-lg  overflow-y-auto max-h-32 h-auto scrollable-content'>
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