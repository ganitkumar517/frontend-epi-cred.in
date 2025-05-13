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


const WhyUs: React.FC<ChooseProps> = ({ processData, heading, highlight ,  description1 }) => {

  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      className='flex flex-col justify-center w-full h-[300px] border border-[#E6E6E6] p-4 items-center rounded-xl  border-gradient-hover hover:!rounded-xl'
    >
      <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
      <p className='text-lg md:text-xl text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</p>
      <p className='text-sm md:text-base text-[#3A3A3A] py-3 text-justify'>{card.description}</p>
    </div>
  )
  const responsive = {
    0: { items: 1 },
    600: { items: 2 },
    1024: { items: 2 },
  };

  const items = processData.map((ele, index) => (
    <div key={index} className='p-4'>
      {renderCard(ele, index)}
    </div>
  ));
  return (
    <div className='flex flex-col justify-center items-center pt-8 px-4 lg:px-10'>
      <div className='md:text-3xl mxs:text-2xl text-xl  text-[#3A3A3A] py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='text-[#3A3A3A]  text-center py-2 md:text-xl text-base font-light'>{description1}</p>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-20 py-10 cursor-default'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full max-w-xs   border p-4 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
            <p className='text-lg md:text-xl text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</p>
            <p className='text-sm md:text-base text-[#3A3A3A] py-3 text-justify'>{card.description}</p>
          </div>
        ))}
      </div>
      <div className='block md:hidden w-screen mt-10'>
        <AliceCarousel
          items={items}
          responsive={responsive}
          autoPlay={true}
          autoPlayInterval={3000}
          infinite={true}
          disableDotsControls={false}
          disableButtonsControls={true}
          mouseTracking={true}
        />
      </div>
    </div>
  );
};

export default WhyUs;
