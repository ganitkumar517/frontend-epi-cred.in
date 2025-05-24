import React from 'react'
import Image from 'next/image';
import Expert from '../../../../public/country-page/streamline.png'
import GIC from '../../../../public/services/gic.svg'
import Simplified from '../../../../public/country-page/saving.png'
import Process from '../../../../public/services/process.svg'
import Trusted from '../../../../public/services/Trusted-partner.svg'
import Seamless from '../../../../public/country-page/longer.png'
import Affordable from '../../../../public/services/affordable-options.svg'
import Indian from '../../../../public/country-page/extra.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';



const BenefitsRefinance = () => {
  const processData = [
    {
      title: 'One Streamlined Education Loan',
      imageSrc: Expert,
      description: 'If you have multiple education loans from different lenders and are making multiple EMI repayments to them refinancing might be the way to go for you. With one streamlined education loan, it is easier for students to keep track of their financials.'
    },
    {
      title: 'Extra Funds For The Future ',
      imageSrc: Indian,
      description: 'The extra funds you save by switching to a loan with a lower interest rate can be saved to make lump-sum payments to pay off your entire debt or you can invest it in other places.'
    },
    {
      title: 'Longer Repayment Tenure',
      imageSrc: Seamless,
      description: "Students who are unable to repay their study loan in the specified repayment tenure of their loan can benefit by refinancing. Students who have other bills to pay can restructure their repayment tenure and pay off their debt in longer tenure. "
    },
    {
      title: 'Saving Money',
      imageSrc: Simplified,
      description: 'With refinancing you can both lower your monthly payments and save on the interest. Over the years you can end up saving thousands.'
    },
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
    <div className='flex flex-col justify-center items-center pt-16 px-4 lg:px-10'>
      <h2 className='md:text-xl lg:text-2xl text-base  text-[#3A3A3A] py-4 font-bold text-center'>
Benefits of <span className='text-gradient'>Education Loan Refinancing</span>
      </h2>
      <p className='text-[#3A3A3A]  text-center py-2 md:text-sm text-xs'>If you are struggling with the huge financial burden of a study loan here are a couple of listed benefits you can avail of by refinancing your education loan:</p>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 lg:gap-12 py-10 cursor-default'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-center w-full max-w-xs h-auto   border p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs text-[#3A3A3A] text-center py-4 font-semibold  mt-5'>{card.title}</h3>
            <p className='md:text-sm text-xs text-[#3A3A3A] py-3 text-justify lg:h-[100px]  '>{card.description}</p>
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

export default BenefitsRefinance;
