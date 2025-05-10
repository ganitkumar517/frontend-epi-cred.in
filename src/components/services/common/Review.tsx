'use client';
import React from 'react';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

type Card = {
  id: number;
  description: string;
  profilePic: any;
  name: string;
  designation: string;
};

type ReviewProps = {
  cardsData: Card[];
  heading?: string;
  subheading?: string;
};

const Review: React.FC<ReviewProps> = ({ cardsData, heading = 'Reviews', subheading = 'Hear from Our Satisfied Students Who Trusted EpiCred for Their Needs' }) => {

  const renderCard = (card: Card) => (
    <div
      key={card.id}
      className={`w-full bg-[#EAECFF] rounded-lg p-4 flex flex-col justify-between`}
    >
      <p className="text-[#3A3A3A] text-base pt-5">{card.description}</p>
      <div className="flex items-center pt-4">
        <Image src={card.profilePic} alt={card.name} width={64} height={64} className='mr-3 rounded-full' />
        <div>
          <p className="text-[#3A3A3A] font-semibold">{card.name}</p>
          <p className="text-[#6c6969]">{card.designation}</p>
        </div>
      </div>
    </div>
  );

  const responsive = {
    0: { items: 1 },
    600: { items: 2 },
    1024: { items: 2 },
  };

  const items = cardsData.map((card) => (
    <div key={card.id} className='p-4'>
      {renderCard(card)}
    </div>
  ));

  return (
    <div className='flex flex-col justify-center items-center pt-8 px-4'>
      <h2 className='text-3xl text-gradient py-4 font-bold text-center'>{heading}</h2>
      <p className='md:text-xl text-base text-[#3A3A3A] text-center'>{subheading}</p>
      <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
        {cardsData.map((card, index) => (
          <div
            key={card.id}
            className={`w-full max-w-sm bg-[#EAECFF] rounded-lg p-4 flex flex-col justify-between cursor-default
            ${(index + 1) % 3 === 2 ? 'lg:transform lg:translate-y-4' : ''}`}
          >
            <p className="text-[#3A3A3A] text-base pt-5">{card.description}</p>
            <div className="flex items-center pt-4">
              <Image src={card.profilePic} alt={card.name} width={64} height={64} className='mr-3 rounded-full' />
              <div>
                <p className="text-[#3A3A3A] font-semibold">{card.name}</p>
                <p className="text-[#6c6969]">{card.designation}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className='block md:hidden w-screen mt-10'>
        <AliceCarousel
          items={items}
          responsive={responsive}
          autoPlay
          autoPlayInterval={3000}
          infinite
          disableDotsControls={false}
          disableButtonsControls
          mouseTracking
        />
      </div>
    </div>
  );
};

export default Review;
