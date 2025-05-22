import React from 'react'
import Consultation from '../../../../public/country-page/public.png'
import Application from '../../../../public/country-page/private.png'
import Documentation from '../../../../public/country-page/nbfc.png'
import Image, { StaticImageData } from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const TypeProvider = () => {

    const cardData = [
        {
            title: 'Public Sector Bank',
            imageSrc: Consultation, 
            description: 'Public Sector Bank are government- owned institution that provide education loans at relatively lower interest rates compared to private banks.',
            backgroundColor: '#CBE8FF',
        },
        {
            title: 'Private Sector Bank',
            imageSrc: Documentation, 
            description: 'Private Banks in India are commercial banks that operate for profit and offer a variety of financial services, including education loans.',
            backgroundColor: '#DEFFD3',
        },
        {
            title: 'NBFC',
            imageSrc: Application, 
            description: 'NBFCs are financial entities that offer lending services without being classified as banks. They provide more flexible terms than traditional banks, making education loans accessible to a broader range of students. ',
            backgroundColor: '#F0F5CC',
        },
        ]
 


  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      style={{
        backgroundColor: card.backgroundColor,
      }}
      className='flex flex-col justify-center w-full h-[300px] border border-[#E6E6E6] p-4 items-center rounded-3xl'
    >
      <Image
        src={card.imageSrc}
        alt={card.title}
        width={100}
        height={100}
        className='py-3'
      />
      <div className='text-center'>
        <h3 className='text-base md:text-lg text-[#3A3A3A] py-2 font-bold'>
          {card.title}
        </h3>
        <p className='text-sm md:text-base text-[#3A3A3A] pt-3'>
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
    <div className='flex flex-col justify-center items-center pt-8 '>
      <h2 className='md:text-xl lg:text-2xl text-base  text-[#3A3A3A] py-4 font-bold text-center'>
        Types of 
        <span className='text-gradient'> Education Loan Providers</span>
      </h2>
      <p className='text-[#3A3A3A]  text-justify py-2 lg:px-20 md:px-10 md:text-sm text-xs px-4'>You will have three primary options to fund your education, whether abroad or in India. All three types of institutions provide education loans with different terms and conditions. Below is a visual introduction to the loan providers, which you may select from: </p>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-20 py-10 cursor-default'>
        {cardData.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: card.backgroundColor,
              boxShadow: '0px 12px 32px 10px #F0F0F0',
            }}
            className='flex flex-col justify-center w-full max-w-[280px]  border border-[#E6E6E6] p-4 items-center rounded-3xl'
          >
            <Image
              src={card.imageSrc}
              alt={card.title}
              width={50}
              height={50}
              className='py-3'
            />
            <div className='text-center'>
              <h3 className='md:text-sm text-xs text-[#3A3A3A] py-2 font-bold'>
                {card.title}
              </h3>
              <p className='md:text-sm text-xs text-[#3A3A3A] pt-3 text-justify h-[150px]'>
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

export default TypeProvider;


