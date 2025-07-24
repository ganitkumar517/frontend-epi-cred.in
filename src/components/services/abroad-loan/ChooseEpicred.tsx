import React from 'react';
import Image, { StaticImageData } from 'next/image';
import Approval from '../../../../public/services/approval.svg';
import Hassle from '../../../../public/services/tail.webp';
import Expert from '../../../../public/services/expert.webp';
import Simplified from '../../../../public/services/simpli.webp';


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


const ChooseEpicred = ({ }) => {
  return (
    <div className='flex flex-col justify-center items-start pt-8  md:px-8  py-10'>
      <div className='md:text-xl lg:text-2xl text-base py-4 font-bold text-start text-[#4479CE]'>
        Why Choose Epicred
      </div>

      <div className="flex flex-row gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full">
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center bg-white p-6 overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] border-grad-hover pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <p className='text-xs md:text-sm text-black text-center py-3 font-semibold'>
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
