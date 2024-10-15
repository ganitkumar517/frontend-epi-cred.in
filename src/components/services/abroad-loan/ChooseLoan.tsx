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
    <div className='flex flex-col justify-center items-center pt-8 px-4 md:px-8 py-10'>
      <h1 className='text-2xl sm:text-3xl md:text-4xl text-[#3A3A3A] py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </h1>
      <p className='text-base sm:text-lg md:text-xl text-[#3A3A3A] text-center px-6 sm:px-12 md:px-36'>
        {paragraph}
      </p>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 md:gap-20 py-8 md:py-10'>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full sm:w-[260px] md:w-[300px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out shadow-[0_4px_32px_0px_#D5E3FA] hover:shadow-lg'
          >
            <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
            <p className='text-lg sm:text-xl text-[#E4A321] text-center py-3 font-semibold'>
              {card.title}
            </p>
            <p className='text-sm sm:text-base text-[#8D8D8D] text-center py-2'>
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseLoan;
