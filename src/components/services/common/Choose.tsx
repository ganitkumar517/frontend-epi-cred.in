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

  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      className='flex flex-col justify-center w-full max-w-[300px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-gradient-hover hover:rounded-xl mx-auto'
    >
      <p className='text-xl text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</p>
      <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
      <p className='text-base text-[#3A3A3A] py-3 text-justify'>{card.description}</p>
    </div>
  )
  const responsive = {
    0: { items: 1 },
    600: { items: 2 },
    1024: { items: 2 },
  };

  const items = cardData.map((ele, index) => (
    <div key={index} className='p-4'>
      {renderCard(ele, index)}
    </div>
  ));
  return (
    <div className='flex flex-col justify-center items-center pt-16 px-4'>
      <div className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>
        {heading} <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='md:text-sm text-xs  pt-8 px-4 md:px-10 lg:px-20 font-light'>{paragraph}</p>

      {/* Adjust the grid layout based on screen size */}
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 py-10 cursor-default '>
        {cardData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full max-w-[330px] h-[270px] border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:rounded-xl mx-auto'
          >

            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <p className='md:text-sm text-xs text-[#3A3A3A] text-center pt-4 font-semibold'>{card.title}</p>
            <p className='md:text-sm text-xs text-[#3A3A3A] pt-4 text-justify h-[180px]'>{card.description}</p>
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

export default Choose;
