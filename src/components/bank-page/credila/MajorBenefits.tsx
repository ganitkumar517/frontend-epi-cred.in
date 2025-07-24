'use client'
import React from 'react';
import Image from 'next/image';

import Step1 from '../../../../public/services/step-1.svg'
import Step2 from '../../../../public/services/step-2.svg'
import Step3 from '../../../../public/services/step-3.svg'
import Step4 from '../../../../public/services/step-4.svg'
import Step5 from '../../../../public/services/step-5.svg'
import Step6 from '../../../../public/services/step-6.svg'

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
            description: 'With Credilas pre- admission feature, you can get your loan approved even before admission.This will help in securing a visa as it will show that you are financially ready to pursue your education abroad.',
            backgroundColor: '#FFD6CE',
        },
        {
            title: 'Easy Going Repayment Tenure',
            imageSrc: Step3,
            description: 'Education loan can be repaid over a period of up to 15 years, including a moratorium period during the course duration plus one year after completion.',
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
            description: 'Credila also offers tailored loan options based on an applicants financial history, country of study, course and the university.',
            backgroundColor: '#EBFDFF',
        },
    ];

    return (
        <div className='flex flex-col justify-center pt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Major Benefits of Taking and   <span className='text-gradient'>  Education Loan from Credila</span>
            </h2>
            <p className='md:text-sm text-xs font-light lg:px-20 md:px-10 px-4 py-6'>
                Credila offers several benefits to students seeking education loans for higher studies in India or abroad. Below are the major advantages of taking an education loan from Credila:
            </p>

            {/* Desktop Grid Layout */}
            <div className='hidden lg:grid grid-cols-3 gap-10 py-6 cursor-default lg:px-20 md:px-10 px-4 mx-auto'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{
                            backgroundColor: card.backgroundColor,
                            boxShadow: '0px 12px 32px 10px #F0F0F0',
                        }}
                        className='flex flex-col justify-center w-full max-w-[300px] border border-[#E6E6E6] p-6 items-center rounded-xl'
                    >
                        <Image
                            src={card.imageSrc}
                            alt={card.title}
                            width={100}
                            height={100}
                            className='py-3'
                        />
                        <div className='text-center flex flex-col gap-4'>
                            <p className='md:text-sm text-xs py-2 font-bold'>
                                {card.title}
                            </p>
                            <p className='md:text-sm text-xs text-[#505050] pt-3 text-justify h-[150px]'>
                                {card.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile/Tablet Horizontal Scroll Layout */}
            <div className='lg:hidden overflow-x-auto py-6 px-4'>
                <div className='flex gap-6 min-w-max'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            style={{
                                backgroundColor: card.backgroundColor,
                                boxShadow: '0px 12px 32px 10px #F0F0F0',
                            }}
                            className='flex flex-col justify-center w-[280px] flex-shrink-0 border border-[#E6E6E6] p-6 items-center rounded-xl'
                        >
                            <Image
                                src={card.imageSrc}
                                alt={card.title}
                                width={100}
                                height={100}
                                className='py-3'
                            />
                            <div className='text-center flex flex-col gap-4'>
                                <p className='md:text-sm text-xs py-2 font-bold'>
                                    {card.title}
                                </p>
                                <p className='md:text-sm text-xs text-[#505050] pt-3 text-justify h-[150px]'>
                                    {card.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MajorBenefits;
