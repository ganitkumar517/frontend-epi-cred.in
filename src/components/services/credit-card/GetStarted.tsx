import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/step-1.svg'
import Step2 from '../../../../public/services/step-2.svg'
import Step3 from '../../../../public/services/step-3.svg'
import Step4 from '../../../../public/services/step-4.svg'
import Step5 from '../../../../public/services/step-5.svg'
import Step6 from '../../../../public/services/step-6.svg'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const GetStarted = () => {
    const cardData = [
        {
            title: 'Reached Out to EpiCred',
            imageSrc: Step1,
            description: 'For an international student, the criteria for getting a credit card can vary and completely depend on the issuer. Our experts at EpiCred will help you understand what you exactly need to so that you can get a Credit card for the USA.',
            backgroundColor: '#E2E2FF',
        },
        {
            title: 'Submit Your Documents',
            imageSrc: Step2,
            description: '1. After checking eligibility, gather all the documents required. Required documents include:\n• Passport\n• Student visa (F-1 or J-1)\n• Proof of U.S. address (such as a utility bill or lease agreement)\n• SSN or ITIN (if applicable)',
            backgroundColor: '#FFD6CE',
        },
        {
            title: 'Choose the type of Card',
            imageSrc: Step3,
            description: 'On the basis of your requirements, we will guide help you decide the best card for you. Accordingly, choose from student credit cards, secured credit cards, or no annual fee ones.',
            backgroundColor: '#EBFDFF',
        },
        {
            title: 'Show Income Proof',
            imageSrc: Step4,
            description: 'If you are working part-time, many banks will accept this as your income proof. In some cases, they may not validate it. In such a situation, you can make someone your co-signer, such as your parents. So, basically, the card will be in your name, and you will be using it. But, your co-signer will also be legally liable to repay if you are not able to.',
            backgroundColor: '#FFFBD8',
        },
        {
            title: 'Review Terms & Conditions',
            imageSrc: Step5,
            description: 'Before signing for anything, go through all the terms and conditions. Do not forget to check for any charges or fees, limits, etc.',
            backgroundColor: '#FFE7F0',
        },

    ];

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            style={{ backgroundColor: card.backgroundColor }}
            className='flex flex-col justify-center w-full max-w-xs h border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
        >
            <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
            <h3 className='text-xl  text-center py-2 font-semibold'>{card.title}</h3>
            <p className='text-base text-[#505050] pt-3 text-center whitespace-pre-line'>{card.description}</p>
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
        <div className='flex flex-col justify-center items-center pt-12 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4  font-bold text-center'>How To Apply For A  <span className='text-gradient'> USA Credit Card As An International Students</span> </h2>
            <div className='hidden lg:grid  lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-6'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full md:w-[230px]  border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <p className='md:text-sm text-xs text-[#505050] pt-3 text-justify whitespace-pre-line h-[250px]'>{card.description}</p>
                    </div>
                ))}
            </div>
            <div className='lg:hidden flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 p-4  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
                    >
                        <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <p className='md:text-sm text-xs text-[#505050] pt-3 text-justify whitespace-pre-line h-[250px]'>{card.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default GetStarted;
