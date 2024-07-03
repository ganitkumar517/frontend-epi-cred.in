'use client'
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import AirPlane from '../../../public/image/Airplane.svg';
import { HowItWorksCards } from './constant';
import Arrow from '../../../public/HowItWorks/rightArrow.svg';
import StopPoint from '../../../public/HowItWorks/StopPoint.svg';
import HighLighter from '../../../public/vectors/HowItWorkHighlighter.svg';

interface CardProps {
    image: string;
    title: string;
    description: string;
}

const Card: React.FC<CardProps> = ({ image, title, description }) => (
    <div className="w-52 h-52 bg-white flex flex-col items-center justify-center shadow-lg m-4 rounded-10 border border-primary-75 p-2 text-start">
        <Image src={image} alt={title} width={100} height={100} className="mb-4" />
        <div className='flex items-center justify-center w-full gap-1 mb-2'>
            <h3 className="font-bold text-xs">{title}</h3>
            <Image src={Arrow} alt='arrow' />
        </div>
        <p className="text-[8px]">{description}</p>
    </div>
);

const HowItWorks: React.FC = () => {
    const componentRef = useRef<HTMLDivElement>(null);
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        console.log("How It Works component is in view");
                        setAnimate(true);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (componentRef.current) {
            observer.observe(componentRef.current);
        }

        return () => {
            if (observer && componentRef.current) {
                observer.unobserve(componentRef.current);
            }
        };
    }, []);

    return (
        <div ref={componentRef} className='bg-white flex flex-col gap-20 py-20' style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
            <div className='text-center'>
                <span className='font-bold text-3xl text-black'>
                    {"How it"}
                    <span className='text-gradient ml-2 text-gradient'>{"works ?"}</span>
                </span>
            </div>
            <div className="flex flex-col px-24">
                <div className="flex justify-between">
                    {HowItWorksCards.slice(0, 3).map((card, index) => (
                        <div key={index} className='relative'>
                            <Card image={card.image} title={card.title} description={card.description} />
                            <Image src={StopPoint} className='absolute -bottom-10 z-50 left-24' alt='stopPoint' />
                        </div>
                    ))}
                </div>

                <div className='relative my-8'>
                    <hr className={`w-full h-2 rounded-10 bg-primary-200 ${animate ? "animated-hr" : ''}`} />
                    <Image src={AirPlane} className={`absolute z-[20000] -bottom-[72px] ${animate ? 'animate-airplane' : ''}`} alt='airPlan' />
                </div>

                <div className="flex items-center justify-evenly">
                    {HowItWorksCards.slice(3).map((card, index) => (
                        <div key={index} className='relative'>
                            <Card image={card.image} title={card.title} description={card.description} />
                            <Image src={StopPoint} className='absolute -top-[72px] z-50 left-24' alt='stopPoint' />
                        </div>
                    ))}
                </div>
            </div>
            <div className='flex justify-center w-full'>
                <button className='bg-custom-effect p-3 px-6 w-44 rounded-10 text-white font-bold'>Apply Now</button>
            </div>
        </div>
    );
};

export default HowItWorks;
