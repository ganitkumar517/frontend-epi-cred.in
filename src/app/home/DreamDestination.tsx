import React from 'react';
import Image from 'next/image';
import Heading from './Heading';
import { countries } from './constant';
import HighlighterPlan from '../../../public/vectors/destinationPlane.svg'
export default function DreamDestination() {
    return (
        <div className='py-20 flex flex-col justify-center items-center'>
            <div className='mb-28 text-center'>
                <Heading startText={"Loan for your dream"} endText={"destination"} HighLighterComponent={<Image src={HighlighterPlan} className='absolute -right-36 -top-14' alt='highlighter' />} />
                <p className='text-xl mt-6 wow animate__animated animate__fadeInUp'>You can choose from top countries for your dream</p>
            </div>
            <div className='grid grid-cols-4 gap-6 p-4 justify-center px-20 wow animate__animated animate__fadeInUp'>
                {countries.map((country, index) => (
                    <div className='relative hover:scale-105 transition-custom hover:shadow-large rounded-3xl'>
                        <Image
                            key={index}
                            src={country.image}
                            alt={country.name}
                            width={293}
                            height={293}
                        />
                        <span className='h-10 bg-custom-blur absolute bottom-0 w-full rounded-b-3xl text-center text-white py-2 wow animate__animated animate__fadeInUp'>{country.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
