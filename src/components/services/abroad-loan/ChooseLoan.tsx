import React from 'react';
import Image, { StaticImageData } from 'next/image';

// Define the types of the props
interface CardData {
  title: string;
  imageSrc: StaticImageData;
  description: string;
}

interface ChooseProps {
  cardData: CardData[];
  heading: string;
  paragraph: string;
  highlight: string;
}

const ChooseLoan: React.FC<ChooseProps> = ({ cardData, heading, paragraph, highlight }) => {
  return (
    <div className='flex flex-col justify-center items-center pt-12 px-4 md:px-8'>
      <div className='md:text-xl lg:text-2xl text-base py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='md:text-sm text-xs text-[#3A3A3A] text-center px-6 sm:px-12 md:px-32 py-6'>
        {paragraph}
      </p>
      <div className='flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full '>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center bg-white p-6 overflow-hidden gap-2 items-center w-[240px] flex-shrink-0  border border-[#E6E6E6] border-grad-hover pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <p className='text-xs md:text-sm  text-center py-3 font-semibold'>
              {card.title}
            </p>
            <p className='text-xs md:text-sm text-justify text-[#505050] py-2 h-[100px]'>
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseLoan;
