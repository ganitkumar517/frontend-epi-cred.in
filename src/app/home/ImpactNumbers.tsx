import React from 'react';
import RatingSection from './RatingSection';
import GlobeIcon from '../../../public/image/Globe.svg';
import StudentIcon from '../../../public/image/Students.svg';
import Image from 'next/image';
import Heading from './Heading';
import HighLighter from '../../../public/vectors/ImpactCrown.svg';

const impactData = [
    {
        number: "350+",
        numberText: "crore",
        description: "total loan amount disbursed"
    },
    {
        number: "99.9 %",
        numberText: "success rate",
        description: "to get a successful loan"
    },
    {
        number: "4.8+",
        numberText: "rating",
        description: "on Google by our students"
    },
    {
        number: "12+",
        numberText: "countries",
        description: "where our students are studying"
    }
];

export default function ImpactNumbers() {
    return (
        <div className='mt-10 bg-neutral-50 py-24 px-20'>
            <div className='text-center mb-28'>
                <Heading startText={"Impactful numbers of"} endText={"EpiCred"} HighLighterComponent={<Image src={HighLighter} className='absolute right-0 -top-20' alt='highlighter' />} />
                <p className='text-xl mt-4'>Turning your study abroad dream into reality </p>
            </div>
            <div className='flex justify-center items-center gap-16'>
                <div className='grid grid-cols-2 gap-28'>
                    {impactData.map((item, index) => (
                        <RatingSection
                            key={index}
                            number={item.number}
                            numberText={item.numberText}
                            description={item.description}
                        />
                    ))}
                </div>
                <div className='relative'>
                    <Image src={GlobeIcon} className='' alt='globIcon' />
                    <Image src={StudentIcon} className='absolute bottom-7 left-[100px]' alt='studentIcon' />
                </div>
            </div>
        </div>
    );
}
