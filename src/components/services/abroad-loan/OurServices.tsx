'use client';

import React from 'react';
import Hidden from '../../../../public/services/hidden.webp';
import Preadmission from '../../../../public/services/pre-admission.webp';
import VisaProof from '../../../../public/services/visa-proof.webp';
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
      description: 'Insure your travel journey with Insurance with minimum charges.',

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
    <div className='flex flex-col justify-center items-center pt-12 px-4 md:px-8 pb-4 '>
      <div className='md:text-xl lg:text-2xl text-base py-4 font-bold text-center'>
        Our <span className='text-gradient'>Services</span>
      </div>
      <p className='md:text-sm text-xs  text-center px-6 sm:px-12 md:px-32 py-6'>

      </p>
      <div className="overflow-x-auto w-full py-2">
        <div className="flex flex-nowrap lg:justify-center gap-10 md:gap-20">
          {cardData.map((card, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(card.title)}
              className='cursor-pointer flex flex-col justify-center min-w-[232px] max-w-[232px] h-[271px] border border-[#E6E6E6] p-6 items-center rounded-xl border-grad-hover transition-shadow duration-300 ease-in-out shadow-[0_4px_32px_0px_#D5E3FA] hover:shadow-lg'
            >
              <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
              <p className='md:text-sm text-xs  text-center py-3 font-semibold'>
                {card.title}
              </p>
              <p className='md:text-sm text-xs text-justify text-[#505050] py-2'>
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;
