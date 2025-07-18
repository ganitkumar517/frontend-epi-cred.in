import React from 'react';
import Image, { StaticImageData } from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
// Define the types of the props
interface ProcessData {
  title: string;
  imageSrc: StaticImageData;
  description: string;
}

interface ChooseProps {
  processData: ProcessData[];
  heading: string;
  highlight: string;
  description1: string;
}


const WhyUs: React.FC<ChooseProps> = ({ processData, heading, highlight, description1 }) => {

  return (
    <div className='flex flex-col justify-center items-center pt-12 px-4 lg:px-10'>
      <div className='md:text-xl lg:text-2xl text-base  text-[#3A3A3A] py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='text-[#3A3A3A]  text-center py-2 md:text-sm text-xs font-light'>{description1}</p>
      <div className='flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center  max-w-[230px] overflow-hidden gap-2  w-[240px] flex-shrink-0   border p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <p className='md:text-sm text-xs  text-center py-4 font-semibold'>{card.title}</p>
            <p className='md:text-sm text-xs text-[#505050]  text-justify h-[130px]'>{card.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default WhyUs;
