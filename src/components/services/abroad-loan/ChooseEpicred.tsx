import React from 'react';
import Image, { StaticImageData } from 'next/image';
import Approval from '../../../../public/services/approval.svg';
import Hassle from '../../../../public/services/hassle.svg';
import Expert from '../../../../public/services/expert.svg';
import Simplified from '../../../../public/services/simplified.svg';


const cardData = [
    {
      title: 'Multiple Lender',
      imageSrc: Simplified,
      description: 'No need to visit multiple websites. Get access to banks, NBFCs, and private lenders in one click.',
    },
    {
      title: 'Tailored Loan Options',
      imageSrc: Hassle,
      description: 'Compare and select loans based on your course, country, and financial preferences.',
    },
    {
      title: 'Expert Guidance',
      imageSrc: Expert,
      description: 'Our loan experts assist you in understanding the nuances of each offer.',
    },
  ];

// Define the types of the props


const ChooseEpicred = ({  }) => {
  return (
    <div className='flex flex-col justify-start items-start pt-8 px-4 md:px-8  py-10'>
      <div className='md:text-xl lg:text-4xl text-base py-4 font-bold text-center text-[#4479CE]'>
        Why Choose Epicred
      </div>
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-10 md:gap-20 py-8 md:py-10 '>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center bg-white w-full md:w-[232px] h-[271px] border border-[#E6E6E6] p-6 items-center border-grad-hover rounded-xl transition-shadow duration-300 ease-in-out shadow-[0_4px_32px_0px_#D5E3FA] hover:shadow-lg'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <p className='text-xs md:text-sm text-[#0d00a1] text-center py-3 font-semibold'>
              {card.title}
            </p>
            <p className='text-xs md:text-sm text-justify text-[#757575] py-2 h-[100px]'>
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseEpicred;
