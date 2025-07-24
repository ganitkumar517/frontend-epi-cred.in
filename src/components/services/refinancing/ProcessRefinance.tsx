import React from 'react';
import Image from 'next/image';
import Expert from '../../../../public/country-page/submitapp.png';
import GIC from '../../../../public/services/gic.svg';
import Simplified from '../../../../public/country-page/apply.png';
import Process from '../../../../public/services/process.svg';
import Trusted from '../../../../public/country-page/submitapp.png';
import Seamless from '../../../../public/country-page/expert-sup.png';
import Affordable from '../../../../public/country-page/new.png';
import Indian from '../../../../public/country-page/one.png';

const ProcesssRefinance = () => {
  const processData = [
    {
      title: 'Submit Quick Application',
      imageSrc: Expert,
      description:
        'Fill in basic details about your course, country/university(if abroad), and funding need through our easy form.',
    },
    {
      title: 'One To One Consultant ',
      imageSrc: Indian,
      description:
        'Our education loan expert will personally reach out to understand your goals, financial background, and preferences , so we can guide your better.',
    },
    {
      title: 'Expert Support',
      imageSrc: Seamless,
      description:
        'No more confusion, we’ll help you prepare and organize all necessary documents for your application, including co-applicant and collateral details(if needed).',
    },
    {
      title: 'Apply For Loan Foreclosure ',
      imageSrc: Simplified,
      description:
        'Apply for loan foreclosure with your current lender.  ',
    },
    {
      title: 'Hassel Free Document',
      imageSrc: Trusted,
      description:
        'Hassle-free document submission via our experts.',
    },
    {
      title: 'New Lender Approval',
      imageSrc: Affordable,
      description:
        'After approval, the new lender will issue a check of the outstanding amount to your previous lender.  ',
    },
  ];

  const renderCard = (card: { title: any; imageSrc: any; description: any; }, index: React.Key | null | undefined) => (
    <div
      key={index}
      className='flex flex-col justify-center w-full max-w-[230px] border p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] snap-center flex-shrink-0 '
    >
      <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
      <h3 className='md:text-sm text-xs text-center py-4 font-semibold text-[#02347d]'>
        {card.title}
      </h3>
      <p className='md:text-sm text-xs text-[#505050] py-3 text-justify md:h-[140px]'>
        {card.description}
      </p>
    </div>
  );

  // Group data into chunks of 3 for lg and above
  const groupedCards = [];
  for (let i = 0; i < processData.length; i += 3) {
    groupedCards.push(processData.slice(i, i + 3));
  }

  // Paragraphs to inject between groups
  const paragraphTexts = [
    'EpiCred helps you identify the best lender suited to your financial situation and needs. With the detailed comprehensive and comparative analysis provided by our financial experts, you can focus on your education and career debt-free! ',
    'Once you have chosen a new lender: ',
    'That’s it! After receiving the cheque your previous loan is closed, and you can start lesser EMI payments to your new lender.  ',
  ];

  return (
    <div className='flex flex-col justify-center pt-16 px-4 md:px-10 lg:px-20'>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        Process Of <span className='text-gradient'>Refinancing Your Education Loan With Epicred</span>
      </h2>
      <p className='py-6 md:text-sm text-xs font-light'>
        With EpiCred you can optimise your study loan by following these simple steps:
      </p>

      {/* Render grouped cards with paragraph in between */}
      <div className='flex flex-col justify-center items-center gap-6 py-10 flex-wrap'>
        {groupedCards.map((group, groupIndex) => (
          <React.Fragment key={groupIndex}>
            {/* Horizontal scroll for below lg, grid for lg and above */}
            <div className='md:max-w-[950px] max-w-full md:mx-auto lg:grid lg:grid-cols-3 md:grid-cols-2 gap-16 flex overflow-x-auto snap-x snap-mandatory scrollbar-hidden py-3'>
              {group.map((card, cardIndex) => renderCard(card, cardIndex + groupIndex * 3))}
            </div>
            {groupIndex < paragraphTexts.length && (
              <div className='col-span-full w-full text-left'>
                <p className='md:text-sm text-xs py-6 font-light'>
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