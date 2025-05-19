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

const StepGuide: React.FC<ChooseProps> = ({ cardData, heading, highlight , description1, description2}) => {
  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      style={{
        backgroundColor: card.backgroundColor,
      }}
      className='flex flex-col justify-center text-justify w-full h-[300px] border border-[#E6E6E6] p-4 items-center rounded-3xl'
    >
      <Image
        src={card.imageSrc}
        alt={card.title}
        width={100}
        height={100}
        className='py-3'
      />
      <div className='text-center'>
        <p className='text-base text-justify md:text-lg text-[#3A3A3A] py-2 font-bold'>
          {card.title}
        </p>
        <p className='text-sm text-justify md:text-base text-[#3A3A3A] pt-3'>
          {card.description}
        </p>
      </div>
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
    <div className='flex flex-col justify-center items-center pt-8 px-4'>
      <div className='md:text-3xl  text-[#3A3A3A] py-4 font-bold text-center'>
        {heading}{' '}
        <span className='text-gradient'>{highlight}</span>
      </div>
      <p className='text-[#3A3A3A]  text-justify text-center py-2 md:text-xl text-base'>{description1}</p>
      <p className='text-[#3A3A3A]  text-justify items-start text-center py-2 md:text-xl text-base'>{description2}</p>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-20 py-10 cursor-default'>
        {cardData.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: card.backgroundColor,
              boxShadow: '0px 12px 32px 10px #F0F0F0',
            }}
            className='flex flex-col justify-center w-full max-w-[332px] h-[352px] border border-[#E6E6E6] p-4 items-center rounded-3xl'
          >
            <Image
              src={card.imageSrc}
              alt={card.title}
              width={100}
              height={100}
              className='py-3'
            />
            <div className='justify-center items-center'>
              <p className='text-base text-center md:text-lg text-[#3A3A3A] py-2 font-bold'>
                {card.title}
              </p>
              <p className='text-sm text-center text-justify md:text-base text-[#3A3A3A] pt-3'>
                {card.description}
              </p>
            </div>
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

export default StepGuide;
