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

  return (
    <div className='flex flex-col justify-center  pt-16 px-4 lg:px-20 md:px-10'>
      <h2 className='md:text-xl lg:text-2xl text-base    font-bold text-center'>
        Benefits of <span className='text-gradient'>Education Loan Refinancing</span>
      </h2>
      <p className='   py-6 md:text-sm text-xs font-light'>If you are struggling with the huge financial burden of a study loan here are a couple of listed benefits you can avail of by refinancing your education loan:</p>
      <div className='flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6'>
        {processData.map((card, index) => (
          <div
            key={index}
            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 p-4  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
          >
            <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
            <h3 className='md:text-sm text-xs  text-center py-4 font-semibold  mt-5 text-[#02347d]'>{card.title}</h3>
            <p className='md:text-sm text-xs  py-3 text-[#505050] text-justify lg:h-[170px]  '>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BenefitsRefinance;
