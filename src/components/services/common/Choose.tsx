import React from 'react';
import Image, { StaticImageData } from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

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

const Choose: React.FC<ChooseProps> = ({ cardData, heading, paragraph, highlight }) => {

  return (
    <div className='flex flex-col justify-center items-center pt-12 px-4 md:px-10 lg:px-20'>
      <div className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='md:text-sm text-xs  pt-8  font-light py-6'>{paragraph}</p>

      {/* Adjust the grid layout based on screen size */}
      <div className='flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6'>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center overflow-hidden gap-2  w-[240px] flex-shrink-0 h-[270px] border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:rounded-xl mx-auto'
          >

            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <p className='md:text-sm text-xs  text-center pt-4 font-semibold'>{card.title}</p>
            <p className='md:text-sm text-xs text-[#505050] pt-4 text-justify h-[180px]'>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Choose;
