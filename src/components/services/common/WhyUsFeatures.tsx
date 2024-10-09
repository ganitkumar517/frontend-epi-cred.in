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

const WhyUsFeatures: React.FC<ChooseProps> = ({ cardData, heading, paragraph , highlight}) => {
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
      <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </h1>
      <p className='text-xl text-[#3A3A3A] px-36'>{paragraph}</p>
      <div className='grid grid-cols-4 gap-16 py-10'>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-[300px] h-[300px] border border-[#E6E6E6] p-1 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA]  custom-hover-border'
          >
            <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
            <p className='text-base text-[#02347D] text-center py-4 font-semibold'>{card.title}</p>
            <p className='text-sm text-[#DA00FF]  pl-4'>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyUsFeatures;
