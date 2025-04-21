import React from 'react';
import Image from 'next/image';
import Example1 from '../../../../public/services/citizenship.png';
import Example2 from '../../../../public/services/valid.png';
import Example3 from '../../../../public/services/acceptance.png';
import Example4 from '../../../../public/services/minimum.png';

const GicWorking = () => {
    const cardData = [
        {
            imageSrc: Example1,
            description: 'Must be a citizen of India or other specified countries (e.g., China, Morocco, Pakistan, Philippines, etc.) participating in the Student Direct Stream (SDS) program.',
        },
        {
            imageSrc: Example2,
            description: 'A valid passport and possibly additional identification documents like a PAN card may be required during the application process.',
        },
        {
            imageSrc: Example3,
            description: 'Must have an acceptance letter from a Designated Learning Institution in Canada. This confirms enrolment in a recognized educational program.',
        },
        {
            imageSrc: Example4,
            description: 'You must submit poof of your proficiency in English through tests like IELTS, TOEFL, PTE, or Duolingo.',
        },
        {
            imageSrc: Example4,
            description: 'And yes, you must deposit a minimum amount (currently CAD 20,635) into the GIC account to cover living expenses for one year.',
        }
    ];

    return (
        <div className='flex flex-col justify-center items-center px-4 md:px-8 lg:px-12'>
            <h1 className='mxs:text-2xl md:text-3xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
                Here’s an example of how the GIC program
                <span className='text-gradient'> works</span>
            </h1>
            <p className='text-[#3A3A3A]  text-center py-2 md:text-xl mxs:text-base text-sm'>To be eligible for a Canadian Guaranteed Investment Certificate, you must fulfil the following requirements: </p>

            <div className='grid grid-cols-1 items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-10'>
                {cardData.map((card, index) => (
                    <div key={index} className='flex flex-col justify-center items-center w-full max-w-[235px] mx-auto'>
                        <Image
                            src={card.imageSrc}
                            alt=""
                            width={260}
                            height={240}
                            className='py-3'
                        />
                        <p className='text-sm md:text-base text-[#777474] pt-4 text-center'>
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GicWorking;
