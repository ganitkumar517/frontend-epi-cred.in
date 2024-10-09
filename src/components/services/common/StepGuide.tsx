import React from 'react';
import Image, { StaticImageData } from 'next/image';


interface CardData {
  title: string;
  imageSrc: StaticImageData;
  description: string;
  backgroundColor: string; 
}

interface ChooseProps {
  cardData: CardData[];
  heading: string;
  highlight: string;
}

const StepGuide: React.FC<ChooseProps> = ({ cardData, heading, highlight }) => {
  return (
    <div className='flex flex-col justify-center items-center pt-8'>
      <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>
        {heading}{' '}
        <span className='text-gradient'>{highlight}</span>
      </h1>
      <div className='grid grid-cols-3 gap-20 py-10'>
        {cardData.map((card, index) => (
          <div
            key={index}
            style={{ backgroundColor: card.backgroundColor , boxShadow:'0px 12px 32px 10px #F0F0F0'}} 
            className='flex flex-col justify-center w-[200px] h-[290px] border border-[#E6E6E6] p-2 items-center  rounded-3xl'
          >
            <Image
              src={card.imageSrc}
              alt={card.title}
              width={100}
              height={100}
              className='py-3 '
            />
            <div className='pl-4'>

            <p className='text-base  text-[#3A3A3A] py-2 font-bold'>
              {card.title}
            </p>
            <p className='text-sm text-[#3A3A3A] pt-3 '>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepGuide;
