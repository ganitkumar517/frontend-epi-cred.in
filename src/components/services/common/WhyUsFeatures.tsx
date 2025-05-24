import Image, { StaticImageData } from 'next/image';
import React from 'react';

// Define the types of the props
interface CardData {
  title: string;
  imageSrc: string | StaticImageData;
  description: string;
}

interface ChooseProps {
  cardData: CardData[];
  heading: string;
  paragraph: string;
  highlight: string;
}

const WhyUsFeatures: React.FC<ChooseProps> = ({ cardData, heading, paragraph, highlight }) => {
  return (
    <div className='flex flex-col justify-center items-center pt-8 px-4  py-6'>
      <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </h2>
      <p className='md:text-sm text-xs text-[#3A3A3A] text-center px-4 md:px-36'>
        {paragraph}
      </p>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 sm:gap-10 md:gap-20 py-10 '>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center items-center w-full md:w-[232px] border border-[#E6E6E6] p-6 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover cursor-default hover:!rounded-xl '
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs text-[#02347D] text-center py-4 pt-5 font-semibold'>
              {card.title}
            </h3>
            <p className='md:text-sm text-xs text-gray-500  text-justify px-2   '>
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyUsFeatures;
