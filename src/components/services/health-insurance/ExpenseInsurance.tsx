'use client';

import React from 'react';
import Hidden from '../../../../public/services/medical.png';
import Preadmission from '../../../../public/services/repat.png';
import VisaProof from '../../../../public/services/visa-proof.svg';
import Image, { StaticImageData } from 'next/image';
import { useRouter } from 'next/navigation';
import CustomIcon from '../../../../public/services/emergency.png'
import Mental from '../../../../public/services/mental.png'
import Personal from '../../../../public/services/personal.png'
import Prescription from '../../../../public/services/prescription.png'





const ExpenseInsurance = () => {
  const router = useRouter();

  const cardData = [
    {
      title: 'Medical Evacuation',
      imageSrc: Hidden,
      description: 'Cost of emergency transport to the nearest qualified medical facility or home country. ',
      
    },
    {
        title: 'Repatriation of Remains ',
        imageSrc: Preadmission,
        description: 'Covers expenses to return mortal remains to home country in case of death. ',
      },
    {
        title: 'Emergency Dental Treatment ',
        description: 'For pain relief or accidental injury to sound, natural teeth.',
        imageSrc: CustomIcon,
      },
      {
        title: 'Mental Health Support ',
        description: 'Covers psychiatric care, therapy sessions, and mental wellness support (depending on policy). ',
        imageSrc: Mental,
      },
      {
        title: 'Personal Accident Coverage ',
        description: 'Financial coverage for accidental death or permanent disability. .',
        imageSrc: Personal,
      },
      {
        title: 'Prescription Medications ',
        description: 'Coverage for drugs recommended by physicians for illness or chronic disease control.',
        imageSrc: Prescription,
      }

  ];

  // Insert the custom card at the beginning if provided

  const handleCardClick = (title: string) => {
    router.push(`/${title.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <div className='flex flex-col justify-center items-center pt-16 px-4 md:px-8 py-10'>
      <div className='md:text-3xl text-2xl py-4 font-bold text-center'>
      What Expenses Does Student  <span className='text-gradient'>Healthcare Insurance Cover?</span>
      </div>
      <p className='text-base sm:text-lg md:text-xl text-[#3A3A3A] text-justify px-6 sm:px-12 md:px-20 py-8'>
      Assess your needs and pre-existing medical conditions carefully and choose a plan that provides extensive coverage against unforeseen medical and health conditions. Depending on your lender and plan you will get coverage of certain services in a health insurance plan.  
      </p>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-10 md:gap-20 py-8 md:py-10'>
        {cardData.map((card, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(card.title)}
            className='cursor-pointer flex flex-col justify-center w-full sm:w-[260px] md:w-[330px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out shadow-[0_4px_32px_0px_#D5E3FA] hover:shadow-lg'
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

export default ExpenseInsurance;
