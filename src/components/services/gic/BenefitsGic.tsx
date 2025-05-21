import React from 'react'
import Image from 'next/image';
import Expert from '../../../../public/services/interest.png'
import GIC from '../../../../public/services/gic.svg'
import Simplified from '../../../../public/country-page/terms.png'
import Process from '../../../../public/country-page/support.png'
import Trusted from '../../../../public/country-page/market-risk.png'
import Seamless from '../../../../public/country-page/gurante-terms.png'
import Affordable from '../../../../public/country-page/accessible.png'
import Indian from '../../../../public/country-page/Clip path group.png'
import Safe from '../../../../public/country-page/invest.png'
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
      imageSrc: Safe,
      description: 'GICs are low-risk investments, as they are backed by the Canadian government or financial institutions. Your principal amount is guaranteed.'
    }
  ];
  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      className='flex flex-col justify-center w-full h-[300px] border border-[#E6E6E6] p-4 items-center rounded-xl  border-gradient-hover hover:!rounded-xl'
    >
      <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
      <h3 className='md:text-sm text-xs text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</h3>
      <p className='md:text-sm text-xs text-[#3A3A3A] py-3 text-justify'>{card.description}</p>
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
      <h2 className='md:text-xl lg:text-2xl text-base  text-[#3A3A3A] py-4 font-bold text-center'>
Benefits of <span className='text-gradient'>GIC</span>
      </h2>
      <p className='text-[#3A3A3A]  text-center py-2 md:text-sm text-xs'></p>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 lg:gap-14 py-10 cursor-default'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full max-w-[230px]   border p-4 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</h3>
            <p className='md:text-sm text-xs text-[#3A3A3A] py-3  text-justify h-[130px]'>{card.description}</p>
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
