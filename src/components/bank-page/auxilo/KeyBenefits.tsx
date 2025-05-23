'use client'
import React from 'react';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

import Step1 from '../../../../public/services/us-bank-account/group_without_step1.webp'
import Step2 from '../../../../public/services/us-bank-account/group_without_step2.webp'
import Step3 from '../../../../public/services/us-bank-account/group_without_step3.webp'
import Step4 from '../../../../public/services/us-bank-account/group_without_step4.webp'
import Step5 from '../../../../public/services/us-bank-account/group_without_step5.webp'
import Step6 from '../../../../public/services/us-bank-account/group_without_step6.webp'


const KeyBenefits = () => {
  const cardData = [
    {
      title: '100% Financing',
      imageSrc: Step1,
      description: 'Education loan by Auxilo Finserv covers 100% of the education costs of students including tuition fees, accommodation costs and travel costs.',
      backgroundColor: '#FFE7F0',
    },
    {
      title: 'Pre-Admission Loan',
      imageSrc: Step2,
      description: 'Pre-Admission loans are approved by Auxilo to help students show “proof of funds” for specific universities for admission in their desired programs.',
      backgroundColor: '#FFD6CE',
    },
    {
      title: 'Merit Based Loans',
      imageSrc: Step3,
      description: 'With the option of Auxilo’s merit-based loans students with exceptional academic track records and scores can secure loans for a higher amount at a lower rate.',
      backgroundColor: '#E2E2FF',
    },
    {
      title: 'Floating Interest Rate',
      imageSrc: Step4,
      description: 'Auxilo sanctions education loans at floating interest rates that are determined by market conditions allowing students to take advantage of competetive market rates.',
      backgroundColor: '#F0FFD1',
    },
    {
      title: 'Customised Loans',
      imageSrc: Step5,
      description: 'Auxilio Finserv is customer-centric and offers customised loans according to student’s financial resources, needs and academic brilliance.',
      backgroundColor: '#EBFDFF',
    },
    {
      title: 'Fastest Loan Sanctions',
      imageSrc: Step6,
      description: 'After paperwork submission Auxilo takes only 7-10 days for loan approval and sanction. Students can benefit from fast tracked application process and loan disbursal.',
      backgroundColor: '#FCE5B3',
    },
  ]

  const renderCard = (card: any, index: number) => (
    <div
      key={index}
      style={{
        backgroundColor: card.backgroundColor,
      }}
      className='flex flex-col justify-center text-justify w-full h-[300px] border border-[#E6E6E6] p-4 items-center rounded-3xl'
    >
      <Image
        src={card.imageSrc}
        alt={card.title}
        width={100}
        height={100}
        className='py-3'
      />
      <div className='text-center'>
        <p className='text-base text-center md:text-lg text-[#3A3A3A] py-2 font-bold'>
          {card.title}
        </p>
        <p className='text-sm text-justify md:text-base text-[#3A3A3A] pt-3'>
          {card.description}
        </p>
      </div>
    </div>
  )
  const responsive = {
    0: { items: 1 },
    600: { items: 2 },
    1024: { items: 2 },
  };

  const items = cardData.map((ele, index) => (
    <div key={index} className='p-4'>
      {renderCard(ele, index)}
    </div>
  ));
  return (
    <div className='flex flex-col justify-center items-center pt-16 '>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        Key Benefits of  <span className='text-gradient'>  Auxilo Financial Services</span>
      </h2>
      <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10 py-16 cursor-default'>
        {cardData.map((card, index) => (
          <div
            key={index}
            style={{
              backgroundColor: card.backgroundColor,
              boxShadow: '0px 12px 32px 10px #F0F0F0',
            }}
            className='flex flex-col justify-center w-full max-w-[300px]   border border-[#E6E6E6] p-6 items-center rounded-xl'
          >
            <Image
              src={card.imageSrc}
              alt={card.title}
              width={100}
              height={100}
              className='py-3'
            />
            <div className='text-center flex flex-col gap-4'>
              <p className='md:text-sm text-xs text-[#3A3A3A] py-2 font-bold'>
                {card.title}
              </p>
              <p className='md:text-sm text-xs text-[#3A3A3A] pt-3 text-justify h-[150px]'>
                {card.description}
              </p>
            </div>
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

export default KeyBenefits;
