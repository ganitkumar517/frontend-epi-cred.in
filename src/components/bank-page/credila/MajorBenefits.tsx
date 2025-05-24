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


const MajorBenefits = () => {
    const cardData = [
        {
            title: 'Broad Coverage',
            imageSrc: Step1,
            description: 'Credila can help the applicants get up to 100% of educational expenses. This will include all from tuition fees to living and even travel expenses. So, if you want to fund all your studies through a loan, Credila would be a good option.',
            backgroundColor: '#FFE7F0',
        },
        {
            title: 'Pre-Admission Loan Approval',
            imageSrc: Step2,
            description: 'With Credila’s pre-admission feature, you can get your loan approved even before admission. This will help in securing a visa as it will show that you are financially ready to pursue your education abroad.',
            backgroundColor: '#FFD6CE',
        },
        {
            title: 'Easy Going Repayment Tenure',
            imageSrc: Step3,
            description: 'Education loan can be repaid over a period of up to 15 years, including a moratorium period during the course duration plus one year after completion',
            backgroundColor: '#E2E2FF',
        },
        {
            title: 'No Upper Limit on Loan Amount',
            imageSrc: Step4,
            description: 'There is no cap on the maximum loan amount for secured loans, and unsecured loans can go up to 75 lakhs. This would be feasible if you are going for high-cost programs abroad.',
            backgroundColor: '#F0FFD1',
        },
        {
            title: 'Customized Loan Solutions',
            imageSrc: Step5,
            description: 'Credila also offers tailored loan options based on an applicant’s financial history, country of study, course and the university.',
            backgroundColor: '#EBFDFF',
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
                Major Benefits of Taking and  <span className='text-gradient'>  Auxilo Financial Services</span>
            </h2>
            <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 mt-10'>
                Credila offers several benefits to students seeking education loans for higher studies in India or abroad. Below are the major advantages of taking an education loan from Credila:
            </p>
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

export default MajorBenefits;
