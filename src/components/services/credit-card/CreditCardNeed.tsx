import Image from 'next/image'
import React from 'react'
import ScoreCredit from '../../../../public/services/score-credit.svg'
import Spending from '../../../../public/services/spending.svg'
import Emergency from '../../../../public/services/emergency.svg'

const CreditCardNeed = () => {

    const cardData = [
        {
            title: 'Build Your U.S. Credit Score',
            imageSrc: ScoreCredit,
            description: 'A credit score is like a report card for your money habits. A good score helps you rent a house, buy a car, or even get insurance.'
        },
        {
            title: 'Easy for Daily Spending',
            imageSrc: Spending,
            description: 'You need a credit card for simple things like paying your phone bills, shopping for groceries, or buying things online.'
        },
        {
            title: 'Helpful in Emergencies',
            imageSrc: Emergency,
            description: 'If something unexpected happens, like needing to buy medicines or fix your car, a credit card can help you cover the costs.'
        }
    ];

    return (
        <div className='flex flex-col justify-center items-center pt-8 text-center px-4'>
            <h1 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold'>Why Do You Need a <span className='text-gradient'>Credit Card </span> in the U.S. ?</h1>
            <p className='md:text-xl text-base text-[#3A3A3A]'>A credit card helps you in doing multiple functions in U.S. -</p>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-10 '>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className='flex flex-col justify-center w-full max-w-[280px] h-[400px] bg-[#E2E2FF] border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <p className='text-2xl text-[#3A3A3A] text-center py-4 font-semibold'>{card.title}</p>
                        <Image src={card.imageSrc} alt="" width={160} height={160} />
                        <p className='text-base text-[#3A3A3A] py-3'>{card.description}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default CreditCardNeed
