import React from 'react';
import Image from 'next/image';
import Heading from './Heading';
import { countries } from './constant';
import HighlighterPlan from '../../../public/vectors/destinationPlane.svg'
export default function DreamDestination() {
    return (
        <div className='mt-16 py-16 bg-custom-gradient flex flex-col justify-center items-center'>
            <div className='mb-28 text-center'>
                <Heading startText={"Loan for your dream"} endText={"destination"} HighLighterComponent={<Image src={HighlighterPlan} className='absolute right-0 -top-16' alt='highlighter' />} />
                <p className='text-xl mt-6'>You can choose from top countries for your dream</p>
            </div>
            <div className='grid grid-cols-4 gap-6 p-4 justify-center px-20'>
                {countries.map((country, index) => (
                    <Image
                        key={index}
                        src={country.image}
                        alt={country.name}
                        width={293}
                        height={293}
                    />
                ))}
            </div>
        </div>
    );
}
