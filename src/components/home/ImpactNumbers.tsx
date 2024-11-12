'use client'
import React, { useRef } from 'react';
import RatingSection from './RatingSection';
const VectorImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/w_1000,c_scale,q_auto:best,f_auto/v1/HomePage/allxpofmz4tiuxmwirfj";
import Image from 'next/image';
import Heading from './Heading';
import HighLighter from '../../../public/vectors/ImpactCrown.svg';

const impactData = [
    {
        number: "100+",
        numberText: "crore",
        description: "total loan amount disbursed"
    },
    {
        number: "600+",
        numberText: "success stories",
        description: "to get a successful loan"
    },
    {
        number: "5★",
        numberText: "rating",
        description: "on Google by our students"
    },
    {
        number: "35+",
        numberText: "countries",
        description: "where our students are studying"
    }
];

export default function ImpactNumbers() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const sectionRefMobile = useRef<HTMLDivElement>(null);

    return (
        <div className='py-20 lg:px-20 xl:px-20 px-2 flex flex-col justify-center items-center'>
            <div className='text-center mb-28'>
                <Heading startText={"Impactful Numbers of"} endText={"EpiCred"} HighLighterComponent={<Image src={HighLighter} className='absolute lg:-right-6 -right-2 -top-14 lg:-top-20 h-24 w-24 lg:h-auto lg:w-auto' alt='highlighter' />} />
                <p className='text-base lg:text-xl mt-4 wow animate__animated animate__fadeInUp'>Turning your study abroad dream into reality </p>
            </div>
            <div className='hidden xl:flex lg:flex justify-center flex-col items-center text-center' ref={sectionRef}>
                <div className='flex w-full justify-evenly items-center -ml-[60px] wow animate__animated animate__fadeInUp'>
                    <RatingSection
                        number={impactData[0].number}
                        numberText={impactData[0].numberText}
                        description={impactData[0].description}
                        sectionRef={sectionRef}
                    />
                    <RatingSection
                        number={impactData[1].number}
                        numberText={impactData[1].numberText}
                        description={impactData[1].description}
                        sectionRef={sectionRef}
                    />
                </div>
                <div className='flex justify-evenly w-full gap-6 items-center wow animate__animated animate__fadeInUp'>
                    <RatingSection
                        number={impactData[2].number}
                        numberText={impactData[2].numberText}
                        description={impactData[2].description}
                        sectionRef={sectionRef}
                    />
                    <div>
                        <Image src={VectorImage} alt='globIcon' width={300} height={320} />
                    </div>
                    <RatingSection
                        number={impactData[3].number}
                        numberText={impactData[3].numberText}
                        description={impactData[3].description}
                        sectionRef={sectionRef}
                    />
                </div>
            </div>
            <div className='flex justify-center w-full gap-6 flex-col items-center text-center xl:hidden lg:hidden px-4' ref={sectionRefMobile}>
                <div className='flex w-full justify-between items-center wow animate__animated animate__fadeInUp'>
                    <RatingSection
                        number={impactData[0].number}
                        numberText={impactData[0].numberText}
                        description={impactData[0].description}
                        sectionRef={sectionRefMobile}
                    />
                    <RatingSection
                        number={impactData[1].number}
                        numberText={impactData[1].numberText}
                        description={impactData[1].description}
                        sectionRef={sectionRefMobile}
                    />
                </div>
                <div>
                    <Image src={VectorImage} alt='globIcon' width={300} height={320} className='w-[300px] h-[320px]' />
                </div>
                <div className='flex justify-between w-full items-center wow animate__animated animate__fadeInUp'>
                    <RatingSection
                        number={impactData[2].number}
                        numberText={impactData[2].numberText}
                        description={impactData[2].description}
                        sectionRef={sectionRefMobile}
                    />

                    <RatingSection
                        number={impactData[3].number}
                        numberText={impactData[3].numberText}
                        description={impactData[3].description}
                        sectionRef={sectionRefMobile}
                    />
                </div>
            </div>
        </div>
    );
}
