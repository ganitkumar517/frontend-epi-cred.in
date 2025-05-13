'use client';
import React from 'react';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

import Example1 from '../../../../public/services/citizenship.png';
import Example2 from '../../../../public/services/valid.png';
import Example3 from '../../../../public/services/acceptance.png';
import Example4 from '../../../../public/services/minimum.png';
import Example5 from '../../../../public/services/english.png';

const GicWorking = () => {
  const cardData = [
    {
      imageSrc: Example1,
      description:
        'Must be a citizen of India or other specified countries (e.g., China, Morocco, Pakistan, Philippines, etc.) participating in the Student Direct Stream (SDS) program.',
    },
    {
      imageSrc: Example2,
      description:
        'A valid passport and possibly additional identification documents like a PAN card may be required during the application process.',
    },
    {
      imageSrc: Example3,
      description:
        'Must have an acceptance letter from a Designated Learning Institution in Canada. This confirms enrolment in a recognized educational program.',
    },
    {
      imageSrc: Example5,
      description:
        'You must submit proof of your proficiency in English through tests like IELTS, TOEFL, PTE, or Duolingo.',
    },
    {
      imageSrc: Example4,
      description:
        'And yes, you must deposit a minimum amount (currently CAD 20,635) into the GIC account to cover living expenses for one year.',
    },
  ];

  const renderCard = (card: typeof cardData[number], index: number) => (
    <div
      key={index}
      className="flex flex-col justify-center items-center w-full max-w-[250px] mx-auto px-2"
    >
      <Image
        src={card.imageSrc}
        alt="GIC step"
        width={260}
        height={240}
        className="py-3"
      />
      <p className="text-sm md:text-base text-[#777474] pt-4 text-center h-[200px]">
        {card.description}
      </p>
    </div>
  );

  const responsive = {
    0: { items: 1 },
    480: { items: 1 },
    640: { items: 2 },
  };

  return (
    <div className="flex flex-col justify-center items-center px-4 md:px-8 lg:px-12">
      <h2 className="mxs:text-2xl md:text-3xl text-xl text-[#3A3A3A] py-4 font-bold text-center">
        Here’s an example of how the GIC program
        <span className="text-gradient"> works</span>
      </h2>
      <p className="text-[#3A3A3A] text-center py-2 md:text-xl mxs:text-base text-sm">
        To be eligible for a Canadian Guaranteed Investment Certificate, you
        must fulfil the following requirements:
      </p>

      {/* Carousel for small screens */}
      <div className="block md:hidden py-10 w-full">
        <AliceCarousel
          mouseTracking
          items={cardData.map((card, index) => renderCard(card, index))}
          responsive={responsive}
          disableDotsControls={false}
          disableButtonsControls={true}
          autoHeight
        />
      </div>

      {/* Grid for md and up */}
      <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-10">
        {cardData.map((card, index) => renderCard(card, index))}
      </div>
    </div>
  );
};

export default GicWorking;
