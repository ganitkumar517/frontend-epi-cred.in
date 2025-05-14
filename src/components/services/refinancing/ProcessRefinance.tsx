import React from 'react';
import Image from 'next/image';
import Expert from '../../../../public/services/expert.svg';
import GIC from '../../../../public/services/gic.svg';
import Simplified from '../../../../public/services/simplified.svg';
import Process from '../../../../public/services/process.svg';
import Trusted from '../../../../public/services/Trusted-partner.svg';
import Seamless from '../../../../public/services/seamless-coordination.svg';
import Affordable from '../../../../public/services/affordable-options.svg';
import Indian from '../../../../public/services/indian-focused.svg';

const ProcesssRefinance = () => {
  const processData = [
    {
      title: 'One Streamlined Education Loan',
      imageSrc: Expert,
      description:
        'If you have multiple education loans from different lenders...',
    },
    {
      title: 'Extra Funds For The Future ',
      imageSrc: Indian,
      description:
        'The extra funds you save by switching to a loan with a lower interest rate...',
    },
    {
      title: 'Longer Repayment Tenure',
      imageSrc: Seamless,
      description:
        'Students who are unable to repay their study loan in the specified tenure...',
    },
    {
      title: 'Saving Money',
      imageSrc: Simplified,
      description:
        'With refinancing you can both lower your monthly payments and save on the interest...',
    },
    {
      title: 'Trusted Financial Partner',
      imageSrc: Trusted,
      description:
        'Partnering with reliable lenders ensures transparency and support during refinancing.',
    },
    {
      title: 'Affordable Options',
      imageSrc: Affordable,
      description:
        'Choose from a variety of refinancing options tailored to your financial capacity.',
    },
  ];

  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      className='flex flex-col justify-center w-full max-w-xs border p-4 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover'
    >
      <Image src={card.imageSrc} alt={card.title} width={100} height={100} />
      <h3 className='text-lg md:text-xl text-[#3A3A3A] text-center py-4 font-semibold'>
        {card.title}
      </h3>
      <p className='text-sm md:text-base text-[#3A3A3A] py-3 text-justify'>
        {card.description}
      </p>
    </div>
  );

  // Group data into chunks of 3
  const groupedCards = [];
  for (let i = 0; i < processData.length; i += 3) {
    groupedCards.push(processData.slice(i, i + 3));
  }

  // Paragraphs to inject between groups
  const paragraphTexts = [
    'EpiCred helps you identify the best lender suited to your financial situation and needs. With the detailed comprehensive and comparative analysis provided by our financial experts, you can focus on your education and career debt-free! ',
    'That’s it! After receiving the cheque your previous loan is closed, and you can start lesser EMI payments to your new lender.  ',
  ];

  return (
    <div className='flex flex-col justify-center items-center pt-16 px-4 md:px-10 lg:px-20'>
      <h2 className='md:text-3xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
        Process Of  <span className='text-gradient'>Refinancing Your Education Loan With Epicred</span>
      </h2>
      <p className='text-[#3A3A3A]  py-2 md:text-xl text-base'>
      With EpiCred you can optimise your study loan by following these simple steps:  
      </p>

      {/* Render grouped cards with paragraph in between */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5  py-10'>
        {groupedCards.map((group, groupIndex) => (
          <React.Fragment key={groupIndex}>
            {group.map((card, cardIndex) => renderCard(card, cardIndex + groupIndex * 3))}
            {groupIndex < paragraphTexts.length && (
              <div className='col-span-full'>
                <p className=' text-base md:text-lg text-[#3A3A3A] py-6'>
                  {paragraphTexts[groupIndex]}
                </p>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProcesssRefinance;
