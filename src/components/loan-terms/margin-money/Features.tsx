import React from 'react'
import Tuition from '../../../../public/icons/finance.png'
import ExaminationFee from '../../../../public/icons/loan.png'
import Travel from '../../../../public/icons/better.png'
import PreAdmission from '../../../../public/icons/eligibility.png'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const Features = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "Financial Responsibility",
            description: "Contributing margin money proves your commitment and financial responsibility towards your education",
            color: '#FFF0F1'
        },
        {
            imageSrc: ExaminationFee,
            title: "Lower Loan Amount",
            description: "The higher the margin, the lower the loan amount. This will reduce the total interest burden over time ",
            color: '#FAEBFF'
        },
        {
            imageSrc: Travel,
            title: "Better Loan Terms",
            description: "In some cases, a higher margin can lead to more favorable loan terms, including a lower interest rate",
            color: '#FFF4EB'
        },
        {
            imageSrc: PreAdmission,
            title: "Eligibility for Government Schemes",
            description: "Some government-backed education loan schemes may reduce or eliminate margin money ",
            color: '#FFF0F1'
        },

    ]

    return (
        <div className='flex flex-col gap-6 justify-center lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Features and Benefits of     <span className='text-gradient'>  Margin Money in Education Loan </span>
            </h2>
            <p className='md:text-sm text-xs font-light '>Below are some major features and benefits of margin money in education loans:</p>
            <div className="flex flex-col    ">
                <div className='flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 border border-[#E6E6E6] pb-4  rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA]  cursor-default hover:!rounded-xl  '
                        >
                            <div className="flex justify-between items-center px-3 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs  text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                                <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                            </div>
                            <p className='md:text-sm text-xs text-[#505050]  text-justify p-4   '>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Features;

