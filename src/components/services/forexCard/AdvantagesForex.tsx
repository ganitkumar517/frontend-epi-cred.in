import React from 'react';
import Image from 'next/image';

import Example1 from '../../../../public/services/protection.png';
import Example2 from '../../../../public/services/accepted.png';
import Example3 from '../../../../public/services/shopping.png';
import Example4 from '../../../../public/services/minimal.png';
import Example5 from '../../../../public/services/Text.png';

const AdvantagesForex = () => {
  const cardData = [
    {
      imageSrc: Example1,
      description: 'Forex cards maintain the fixed exchange rates when you top them up, saving you from monetary losses in case the currency value falls or fluctuates while you are overseas. ',
    },
    {
      imageSrc: Example2,
      description: 'Forex cards are widely accepted at ATMs, shops, and online for various transactions and thus, it is a versatile payment option.',
    },
    {
      imageSrc: Example3,
      description: 'The majority of student Forex cards, including the ISIC Student ForexPlus Card, offer discounts on accommodation, dining, books, and traveling in over 130 countries.',
    },
    {
      imageSrc: Example5,
      description: 'Forex cards are safer than carrying cash. They come with PIN protection and can be blocked or reloaded if lost or stolen, providing peace of mind to students.',
    },
    {
      imageSrc: Example4,
      description: 'Forex card transactions are free from the high foreign transaction fees that are usually levied on debit and credit cards, allowing one to save a significant amount on foreign payments.',
    }
  ];

  const renderCard = (card: typeof cardData[number], index: number) => (
    <div
      key={index}
      className="flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 p-4 "
    >
      <Image
        src={card.imageSrc}
        alt="GIC step"
        width={260}
        height={240}
        className="py-3"
      />
      <p className="md:text-sm text-xs text-[#505050] pt-4 text-justify h-[150px]">
        {card.description}
      </p>
    </div>
  );



  return (
    <div className='flex flex-col justify-center  px-4 md:px-10 lg:px-20 xl:px-0 mt-12'>
      <h2 className='lg:text-2xl md:text-xl text-base  py-4 font-bold text-center'>
        Advantages Of
        <span className='text-gradient'> Forex Card For Students</span>
      </h2>
      <p className='  py-6 lg:text-sm text-xs  font-light xl:px-20 '>A Forex card will help you a lot while you are studying abroad as this brings convenience and removes that extra effort. These are some of the major benefits of having a Forex card while studying abroad: </p>


      {/* Grid for md and up */}
      <div className="flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full ">
        {cardData.map((card, index) => renderCard(card, index))}
      </div>
    </div>
  );
};

export default AdvantagesForex;
