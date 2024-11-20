import React from 'react'
import Required from '../../../../public/services/required-card.svg'
import CreditLimit from '../../../../public/services/credit-limit.svg'
import NoDeposit from '../../../../public/services/no-deposit.svg'
import NoSSN from '../../../../public/services/no-ssn.svg'
import Cashback5Brands from '../../../../public/services/cashback.svg'
import UnlimitedCashback from '../../../../public/services/unlimited.svg'
import CashbackStores from '../../../../public/services/cashback-store.svg'
import NoFees from '../../../../public/services/no-annualfees.svg'
import NoForeignFees from '../../../../public/services/no-foriegnfees.svg'
import ZeroInterest from '../../../../public/services/zero-interest.svg'
import InstantRewards from '../../../../public/services/instant-rewards.svg'
import MoneyTransfers from '../../../../public/services/money-transfer.svg'
import Image from 'next/image'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const Benefits = () => {
    const cardData = [
        {
            title: 'No U.S. Credit History Required',
            imageSrc: Required,
            description: 'Apply using your Indian credit score—no need for a U.S. credit history.',
            backgroundColor: '#DDF4FF',
        },
        {
            title: 'High Credit Limit',
            imageSrc: CreditLimit,
            description: 'Get a credit limit of up to $10,000 to cover daily expenses or big purchases.',
            backgroundColor: '#E4FAD9',
        },
        {
            title: 'No Security Deposit',
            imageSrc: NoDeposit,
            description: 'Unlike secured cards, you don’t need to pay a deposit to get started.',
            backgroundColor: '#FCF2D7',
        },
        {
            title: 'No SSN Required',
            imageSrc: NoSSN,
            description: 'Apply without a Social Security Number (SSN). Your visa and passport are enough.',
            backgroundColor: '#FFDEE2',
        },
        {
            title: '5% Cashback on 5 Brands',
            imageSrc: Cashback5Brands,
            description: 'Earn 5% cashback on 5 brands of your choice, tailored to your spending habits.',
            backgroundColor: '#FFDEE2',
        },
        {
            title: '1% Unlimited Cashback',
            imageSrc: UnlimitedCashback,
            description: 'Get 1% cashback on all other purchases, with no limits.',
            backgroundColor: '#FCF2D7',
        },
        {
            title: 'Up to 10% Cashback at 10,000+ Stores',
            imageSrc: CashbackStores,
            description: 'Enjoy up to 10% cashback at over 10,000 outlets across the U.S.',
            backgroundColor: '#E4FAD9',
        },
        {
            title: 'No Annual Fees',
            imageSrc: NoFees,
            description: 'Enjoy premium card benefits without paying annual fees.',
            backgroundColor: '#DDF4FF',
        },
        {
            title: 'No Foreign Transaction Fees',
            imageSrc: NoForeignFees,
            description: 'Use your card abroad without worrying about extra charges on foreign transactions.',
            backgroundColor: '#DDF4FF',
        },
        {
            title: '0% Introductory Interest Rates',
            imageSrc: ZeroInterest,
            description: 'Benefit from 0% interest for an introductory period, helping you manage your payments easily.',
            backgroundColor: '#E4FAD9',
        },
        {
            title: 'Instant Rewards',
            imageSrc: InstantRewards,
            description: 'Start earning rewards and benefits from Day 1.',
            backgroundColor: '#FCF2D7',
        },
        {
            title: 'Global Money Transfers',
            imageSrc: MoneyTransfers,
            description: 'Send and receive money internationally with ease, faster and cheaper.',
            backgroundColor: '#FFDEE2',
        }

    ];
    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            style={{ backgroundColor: card.backgroundColor }}
            className='flex flex-col justify-center w-full max-w-[235px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-lg mx-auto'
        >
            <p className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</p>
            <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
            <p className='text-base text-[#3A3A3A] text-center'>{card.description}</p>
        </div>
    );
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
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h1 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center'>Benefits of <span className='text-gradient'> Zolve Credit Card</span></h1>
            <p className='md:text-xl text-base text-[#3A3A3A] px-0 md:px-10 lg:px-36 text-justify'>
                The Zolve credit card through EpiCred offers ample benefits for students planning to study in the U.S. without a U.S. credit score.
            </p>

            {/* Responsive grid layout */}
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-10'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full max-w-[235px] h-auto border border-[#E6E6E6] p-6 items-center rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-lg mx-auto'
                    >
                        <p className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</p>
                        <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
                        <p className='text-base text-[#3A3A3A] text-center'>{card.description}</p>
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
    )
}

export default Benefits
