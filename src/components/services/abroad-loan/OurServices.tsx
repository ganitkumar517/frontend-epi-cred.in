'use client';

import React from 'react';
import Hidden from '../../../../public/services/hidden.svg';
import Preadmission from '../../../../public/services/pre-admission.svg';
import VisaProof from '../../../../public/services/visa-proof.svg';
import ChooseLoan from './ChooseLoan';
import Image, { StaticImageData } from 'next/image';
import { useRouter } from 'next/navigation';

type CustomCard = {
  title: string;
  description: string;
  imageSrc: StaticImageData;
};

interface OurServicesProps {
  customCard?: CustomCard;
}

const OurServices: React.FC<OurServicesProps> = ({ customCard }) => {
  const router = useRouter();

  const defaultCards = [
    {
      title: 'Travel Insurance',
      imageSrc: Hidden,
      description: 'Insure your travel journey with Insurance with minimum charges',
      
    },
    {
      title: 'Health Insurance',
      imageSrc: VisaProof,
      description: 'Use your education loan sanction letter as proof of funds for visa applications.',
    }

  ];

  // Insert the custom card at the beginning if provided
  const cardData = customCard ? [customCard, ...defaultCards] : [
    {
      title: 'Abroad Education Loan',
      imageSrc: Preadmission,
      description: 'Need a loan before getting an admission letter? We will get you the best deals.',
    },
    ...defaultCards,
  ];

  const handleCardClick = (title: string) => {
    router.push(`/${title.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <div className='flex flex-col justify-center items-center pt-16 px-4 md:px-8 py-10'>
      <div className='md:text-3xl text-2xl py-4 font-bold text-center'>
        Our <span className='text-gradient'>Services</span>
      </div>
      <p className='text-base sm:text-lg md:text-xl text-[#3A3A3A] text-center px-6 sm:px-12 md:px-32'>
        Exclusive Perks for Your International Journey
      </p>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-10 md:gap-20 py-8 md:py-10'>
        {cardData.map((card, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(card.title)}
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

export default OurServices;
