import React from 'react';
import Image, { StaticImageData } from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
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
  description1: string;
  description2?: string;
}

const StepGuide: React.FC<ChooseProps> = ({ cardData, heading, highlight, description1, description2 }) => {


  return (
    <div className='flex flex-col justify-center items-center pt-12 lg:px-20 md:px-10 px-4 '>
      <div className='lg:text-2xl md:text-xl text-base    font-bold text-center'>
        {heading}{' '}
        <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='  text-justify  md:text-sm text-xs font-light py-6'>{description1}</p>
      <div className='flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full'>
        {cardData.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: card.backgroundColor,
              boxShadow: '0px 12px 32px 10px #F0F0F0',
            }}
            className='flex flex-col justify-center overflow-hidden gap-2 items-center w-[240px] flex-shrink-0   max-w-[230px]   border border-[#E6E6E6] p-6  rounded-3xl'
          >
            <Image
              src={card.imageSrc}
              alt={card.title}
              width={100}
              height={100}
              className='py-3'
            />
            <div className='text-center'>
              <p className='md:text-sm text-xs  py-2 font-bold'>
                {card.title}
              </p>
              <p className='md:text-sm text-xs text-[#505050] pt-3 text-justify h-[150px]'>
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepGuide;