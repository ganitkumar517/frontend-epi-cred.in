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
    <div className='flex flex-col justify-center  pt-12  px-4 md:px-10  '>
      <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </h2>
      <p className='md:text-sm text-xs text-[#3A3A3A]  px-4 md:px-10 lg:px-20 py-6'>
        {paragraph}
      </p>
      <div className='flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full'>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center bg-white p-6 overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] border-grad-hover pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs  text-center py-4 pt-5 font-semibold'>
              {card.title}
            </h3>
            <p className='md:text-sm text-xs text-[#505050]   px-2   '>
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyUsFeatures;
