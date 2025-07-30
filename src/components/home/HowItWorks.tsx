'use client'
import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from '@studio-freight/lenis';

import Image from 'next/image';
import Card1 from '../../../public/svgs/large-right.png'
import Card2 from '../../../public/svgs/second-large-right.png'
import Card3 from '../../../public/svgs/third-large-right.png'
import Card4 from '../../../public/svgs/four-large-right.png'
import Card5 from '../../../public/svgs/five-large-right.png'


import RightBottomCard1 from '../../../public/svgs/bottom-right.svg'
import RightBottomCard2 from '../../../public/svgs/second-bottom-right.svg'
import RightBottomCard3 from '../../../public/svgs/third-bottom-right.svg'
import RightBottomCard4 from '../../../public/svgs/four-bottom-right.svg'
import RightBottomCard5 from '../../../public/svgs/five-bottom-right.svg'

import RightTopCard1 from '../../../public/svgs/top-right.svg'
import RightTopCard2 from '../../../public/svgs/second-top-right.svg'
import RightTopCard3 from '../../../public/svgs/third-top-right.svg'
import RightTopCard4 from '../../../public/svgs/four-top-right.svg'
import RightTopCard5 from '../../../public/svgs/five-top-left.svg'


import CardMobile1 from '../../../public/svgs/large-right.png'
import CardMobile2 from '../../../public/svgs/second-large-right.png'
import CardMobile3 from '../../../public/svgs/third-large-right.png'
import CardMobile4 from '../../../public/svgs/four-large-right.png'
import CardMobile5 from '../../../public/svgs/five-large-right.png'
import ClaimFormDialog from '../explore-more/ClaimFormDialog';
import CounsellingDialog from '../common/forms/counselling/CounsellingDialog';

export default function HowItWorks() {
    // const containerRef = useRef(null);
    // const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
    const [isDialogOpen, setDialogOpen] = useState(false);
    const [selectedPrize, setSelectedPrize] = useState('');


    const handleButtonClick = (prize: string) => {
        setSelectedPrize(prize);
        setDialogOpen(true);
    };

    const handleFormClose = () => {
        setDialogOpen(false);
    };
    const ref1 = useRef(null);
    const ref2 = useRef(null);
    const ref3 = useRef(null);
    const ref4 = useRef(null);
    const ref5 = useRef(null);

    const { scrollYProgress: scroll1 } = useScroll({ target: ref1, offset: ["start end", "end start"] });
    const { scrollYProgress: scroll2 } = useScroll({ target: ref2, offset: ["start end", "end start"] });
    const { scrollYProgress: scroll3 } = useScroll({ target: ref3, offset: ["start end", "end start"] });
    const { scrollYProgress: scroll4 } = useScroll({ target: ref4, offset: ["start end", "end start"] });
    const { scrollYProgress: scroll5 } = useScroll({ target: ref5, offset: ["start end", "end start"] });

    // Define scroll ranges for each project to animate sequentially
    const scale1 = useTransform(scroll1, [0, 0.4], ['scale3d(0, 0, 1)', 'scale3d(1, 1, 1)']);
    const scale2 = useTransform(scroll2, [0, 0.4], ['scale3d(0, 0, 1)', 'scale3d(1, 1, 1)']);
    const scale3 = useTransform(scroll3, [0, 0.4], ['scale3d(0, 0, 1)', 'scale3d(1, 1, 1)']);
    const scale4 = useTransform(scroll4, [0, 0.4], ['scale3d(0, 0, 1)', 'scale3d(1, 1, 1)']);
    const scale5 = useTransform(scroll5, [0, 0.4], ['scale3d(0, 0, 1)', 'scale3d(1, 1, 1)']);


    const projectsData = [
        {
            ref: ref1,
            scale: scale1,
            side: 'right',
            onClick: () => window.location.href = "/education-loan-eligibility-checker",
            rightTopImage: RightTopCard1,
            rightBottomImage: RightBottomCard1,
            bannerImage: Card1,
            bannerImageMobile: CardMobile1,
            title: 'Check Loan Eligibility',
            buttonText: 'Check Eligibility Now',
            description: 'We will start by checking your eligibility! Our short and simple eligibility check will ensure you meet the basic requirements for a loan without any hassle.',
        },
        {
            ref: ref2,
            scale: scale2,
            side: 'left',
            onClick: () => handleButtonClick("Schedule a Call"),
            rightTopImage: RightTopCard2,
            rightBottomImage: RightBottomCard2,
            bannerImage: Card2,
            bannerImageMobile: CardMobile2,
            title: 'Talk to Our Loan Experts',
            buttonText: 'Schedule a Call',
            description: 'Are you confused about your options? Don’t worry, our experienced loan advisors will guide you, answering all your queries and helping you find the best financial solution for your studies.',
        },
        {
            ref: ref3,
            scale: scale3,
            side: 'right',
            onClick: () => handleButtonClick("Upload Documents"),
            rightTopImage: RightTopCard3,
            rightBottomImage: RightBottomCard3,
            bannerImage: Card3,
            bannerImageMobile: CardMobile3,
            title: 'Get Your Documents Verified',
            buttonText: 'Upload Documents',
            description: 'No hassle of paperwork! Just put in the documents, we will verify the rest and move forward.',
        },
        {
            ref: ref4,
            scale: scale4,
            side: 'left',
            onClick: () => handleButtonClick("View Offers"),
            rightTopImage: RightTopCard4,
            rightBottomImage: RightBottomCard4,
            bannerImage: Card4,
            bannerImageMobile: CardMobile4,
            title: 'Choose from the Best Interest Rates',
            buttonText: 'View Offers',
            description: 'We will provide you with a list of loan offers and competitive rates to choose from.',
        },
        {
            ref: ref5,
            scale: scale5,
            side: 'right',
            onClick: () => handleButtonClick("Apply Now"),
            rightTopImage: RightTopCard5,
            rightBottomImage: RightBottomCard5,
            bannerImage: Card5,
            bannerImageMobile: CardMobile5,
            title: 'Get Loan Sanctioned in Just 2 Days',
            buttonText: 'Apply Now',
            description: `Say goodbye to long waits! Once everything is in place, your loan gets approved within 48 hours. We will ensure you're all set for your study abroad dream.`,
        },
    ];

    useEffect(() => {
        const lenis = new Lenis({
            lerp: 0.1, // Smoothness factor
            smoothWheel: true, // Enable smooth scrolling for wheel events
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);


    return (
        <div className='flex flex-col gap-16 py-20 md:px-12 px-4'>
            <h2 className="text-gradient lg:text-3xl md:text-2xl text-base font-bold text-center md:w-[210px] w-[120px] mx-auto">How it Works?</h2>
            <div className="flex justify-center items-center flex-col w-full gap-8">
                {projectsData.map((project, index) => (
                    <div key={index} ref={project.ref} role="listitem" className="project-item w-dyn-item max-w-[1240px] w-full">
                        <motion.div
                            className={`project-content-block ${project.side} ${index === projectsData.length - 1 ? 'last' : ''}`}
                            style={{
                                transform: project.scale,
                                transformStyle: 'preserve-3d',
                                willChange: 'transform',
                                transition: 'transform 0.1s ease-out', // Smooth transition
                            }}
                        >
                            <div className='w-full p-8 md:pl-16 lg:h-[500px] md:h-[302px] h-[600px] rounded-2xl relative bg-white flex md:flex-row flex-col justify-between items-center overflow-hidden gap-20' style={{ boxShadow: '0px 2.168px 17.342px 0px #DFE9F9' }}>
                                <div className='lg:max-w-[480px] max-w-[340px] w-full flex flex-col gap-6 mt-16 md:mt-7'>
                                    <p className='xl:text-3xl lg:text-xl text-xl font-bold text-[#5D0033]'>{project.title}</p>
                                    <p className='text-[#393397] font-bold xl:text-base lg:text-sm text-[10px]'>{project.description}</p>
                                    <button onClick={project.onClick} className={`${index % 2 === 0 ? 'border-[#02347D] text-[#02347D]' : 'border-[#660038] text-[#660038]'} font-bold lg:text-xl text-[10px] border py-2.5 rounded-lg md:mt-7`}>{project.buttonText}</button>
                                </div>
                                <div>
                                    <Image src={project.bannerImage} alt='banner-image' className='md:w-[700px] lg:w-full z-10 relative hidden md:block' />
                                    <Image src={project.bannerImageMobile} alt='banner-image' className=' w-full absolute left-0 right-0 bottom-6 md:hidden' />
                                </div>
                                <Image src={project.rightTopImage} alt='right-top-highlighter' className='w-20 h-20 absolute top-0 right-0 hidden md:block' />
                                <Image src={project.rightBottomImage} alt='right-bottom-highlighter' className='w-20 h-20 absolute bottom-0 right-0 hidden md:block' />
                                <div className={`${index % 2 === 0 ? 'bg-[#02347D]' : 'bg-[#660038]'} flex justify-end items-end lg:pb-6 lg:pr-12 pr-8 pb-4 text-white text-4xl lg:text-6xl p-4 rounded-full absolute lg:-top-24 lg:-left-24 -left-10 -top-10 lg:w-48 lg:h-48 h-28 w-28`} style={{ filter: 'drop-shadow(0px 4px 24px #546BD3)' }}>
                                    {index + 1}
                                </div>
                            </div>
                        </motion.div>

                    </div>
                ))}
                <style>{`
        .project-content-block.left {
          transform-origin: 100% 0px;
        }
        .project-content-block.right {
          transform-origin: 0px 0px;
        }
        .project-container {
          min-height: 200vh; /* Ensure there's enough scrollable space */
        }
      `}</style>
            </div>
            <CounsellingDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={selectedPrize}
                leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                onClickName={`HowItWorks - ${selectedPrize}`}
            />
            {/* <ClaimFormDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize={selectedPrize}
                leadBySource={typeof window !== "undefined" ? window.location.href : "fallback-url"}
                onClickName={`HowItWorks - ${selectedPrize}`}
            /> */}
        </div>
    );
}