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
      className="flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 p-4"
    >
      <Image
        src={card.imageSrc}
        alt="GIC step"
        width={260}
        height={240}
        className="py-3"
      />
      <p className="text-xs md:text-sm text-[#505050] pt-4 text-justify ">
        {card.description}
      </p>
    </div>
  );



  return (
    <div className="flex flex-col justify-center  px-4 md:px-10 lg:px-20 xl:px-0 pt-12">
      <h2 className="lg:text-2xl md:text-xl text-base  font-bold text-center">
        Eligibility Criteria For
        <span className="text-gradient"> Indian Student For GIC</span>
      </h2>
      <p className="  py-6 md:text-sm  text-xs font-light xl:px-20">
        To be eligible for a Canadian Guaranteed Investment Certificate, you must fulfil the following requirements:
      </p>

      {/* Carousel for small screens */}


      {/* Grid for md and up */}
      <div className="flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full  ">
        {cardData.map((card, index) => renderCard(card, index))}
      </div>
    </div>
  );
};

export default GicWorking;
