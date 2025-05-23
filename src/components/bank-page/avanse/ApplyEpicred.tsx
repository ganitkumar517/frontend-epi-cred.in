'use client';

import React from 'react';
import Hidden from '../../../../public/services/hidden.svg';
import Preadmission from '../../../../public/services/pre-admission.svg';
import VisaProof from '../../../../public/services/visa-proof.svg';
import Image from 'next/image';




const ApplyEpicred = () => {


    const defaultCards = [
        {
            title: 'Submit Quick Application',
            imageSrc: Hidden,
            description: 'Fill out your personal details', 

        },
        {
            title: 'One To One Consultant',
            imageSrc: VisaProof,
            description: 'Request a free one-on-one consultation with our financial experts.',
        },
        {
            title: 'Expert Support',
            imageSrc: Preadmission,
            description: 'Our experts will get back to you in time',
        },

    ];

    return (
        <div className='flex flex-col justify-center items-center pt-16 px-4  py-10'>
            <div className='md:text-xl lg:text-2xl text-base py-4 font-bold text-center'>
                How to apply for an  <span className='text-gradient'> Avanse education loan via EpiCred</span></div>
            <div>
                <div className='px-4 md:px-10 text-start'>
                <p className='md:text-sm text-xs text-[#3A3A3A] text-justify  py-7'>
                    If you are looking for an education loan via Avanse you can apply online through EpiCred for a hassle-free experience.              </p>

                <p className='md:text-sm text-xs text-[#3A3A3A] text-justify '>Follow these three easy steps today to secure your academic future with an abroad education loan with Avanse:</p>
           
                </div>
 </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-10 md:gap-20 py-8 md:py-10'>
                {defaultCards.map((card, index) => (
                    <div
                        key={index}
                        className='cursor-pointer flex flex-col justify-center w-full sm:w-[260px] md:w-[300px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out shadow-[0_4px_32px_0px_#D5E3FA] hover:shadow-lg'
                    >
                        <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
                        <p className='text-lg sm:text-xl text-[#0d00a1] text-center py-3 font-semibold'>
                            {card.title}
                        </p>
                        <p className='text-sm text-justify text-gray-600 py-2'>
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ApplyEpicred;
