import React from 'react'
import Image from 'next/image';
import Expert from '../../../../public/services/expert.svg'
import GIC from '../../../../public/services/gic.svg'
import Simplified from '../../../../public/services/simplified.svg'
import Process from '../../../../public/services/process.svg'
import Trusted from '../../../../public/services/Trusted-partner.svg'
import Seamless from '../../../../public/services/seamless-coordination.svg'
import Affordable from '../../../../public/services/affordable-options.svg'
import Indian from '../../../../public/services/indian-focused.svg'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';



const BenefitsGIC = () => {
  const processData = [
    {
      title: 'Interest Payment Options',
      imageSrc: Expert,
      description: 'You can choose to receive interest payments monthly, quarterly, or annually, or at the end of the term.'
    },
    {
      title: 'Visa Application Requirement',
      imageSrc: Indian,
      description: 'For students going to Canada, a GIC is often a mandatory requirement for obtaining a study visa. It acts as proof of financial security.'
    },
    {
      title: 'Guaranteed Returns',
      imageSrc: Seamless,
      description: "GICs offer fixed, predictable returns, so you'll know exactly how much you'll earn by the end of the term."
    },
    {
      title: 'Flexible Terms',
      imageSrc: Simplified,
      description: 'GICs come with different term lengths (ranging from 1 month to 5 years), allowing you to choose one based on your needs.'
    },
    {
      title: 'Support for Part-Time Work',
      imageSrc: Process,
      description: 'While students may work part-time during their studies, having a GIC ensures that you have enough funds to cover expenses even if part-time earnings are insufficient.'
    },
    {
      title: 'Accessible Funds',
      imageSrc: Affordable,
      description: 'Some GICs allow partial withdrawals, giving you access to your funds if needed, although penalties may apply for early withdrawal.'
    },
    {
      title: 'No Market Risk',
      imageSrc: Trusted,
      description: 'Unlike stocks or mutual funds, GICs are not affected by market fluctuations, making them a stable investment option.'
    },
    {
      title: 'Safe Investment',
      imageSrc: Trusted,
      description: 'GICs are low-risk investments, as they are backed by the Canadian government or financial institutions. Your principal amount is guaranteed.'
    }
  ];
  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      className='flex flex-col justify-center w-full h-[300px] border border-[#E6E6E6] p-4 items-center rounded-xl  border-gradient-hover hover:!rounded-xl'
    >
      <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
      <h3 className='text-lg md:text-xl text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</h3>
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
      <h2 className='md:text-3xl mxs:text-2xl text-xl  text-[#3A3A3A] py-4 font-bold text-center'>
Benefits of <span className='text-gradient'>GIC</span>
      </h2>
      <p className='text-[#3A3A3A]  text-center py-2 md:text-xl text-base'></p>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-20 py-10 cursor-default'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full max-w-xs   border p-4 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
            <h3 className='text-lg md:text-xl text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</h3>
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

export default BenefitsGIC;
