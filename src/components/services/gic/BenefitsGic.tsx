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


  return (
    <div className='flex flex-col justify-center items-center pt-12 px-4 md:px-10 '>
      <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>
        Benefits of <span className='text-gradient'>GIC</span>
      </h2>
      <p className='  text-center py-2 md:text-sm text-xs'></p>
      <div className='hidden lg:grid  lg:grid-cols-3 xl:grid-cols-4 gap-10 lg:gap-14 py-6 cursor-default'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full max-w-[230px]   border p-4 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs  text-center py-4 font-semibold'>{card.title}</h3>
            <p className='md:text-sm text-xs  py-3  text-justify h-[130px]'>{card.description}</p>
          </div>
        ))}
      </div>
      <div className='lg:hidden flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center overflow-hidden gap-2 w-[240px] flex-shrink-0   border p-4 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs  text-center py-4 font-semibold'>{card.title}</h3>
            <p className='md:text-sm text-xs  py-3  text-justify h-[130px]'>{card.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default BenefitsGIC;
