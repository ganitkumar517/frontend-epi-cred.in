import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const FinancialInstitute = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "Banks",
            description: "Both government and private banks in India, like SBI, HDFC Bank, and ICICI Bank, offer education loans. These loans are also eligible for tax benefits under Section 80E, which means you can save money on the interest you pay.",
            color: '#FFF0F1'
        },
        {
            imageSrc: ExaminationFee,
            title: "NBFCs",
            description: "Only those NBFCs that are notified by the central government as 'Financial Institutions' in the official Gazette are eligible. Not all NBFCs qualify; examples of eligible NBFCs include Credila and Leap Finance. ",
            color: '#FAEBFF'
        },
        {
            imageSrc: Travel,
            title: "Charitable Organizations",
            description: "If you take an education loan from an approved charitable or recognized trust, you can also get tax benefits under Section 80E. This helps you save money on the interest you repay.",
            color: '#FFF4EB'
        },

    ]

    return (
        <div className='flex flex-col gap-6 justify-center lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Financial Institutions Providing     <span className='text-gradient'>  Tax Benefits on Education Loans</span>
            </h2>

            <div className="flex flex-col  ">
                <div className="flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100  ">
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className="flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl"
                        >
                            <div className="flex justify-between items-center px-3 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className="md:text-sm text-xs text-start py-4 pt-5 font-semibold">
                                    {card.title}
                                </h3>
                                <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                            </div>
                            <p className="md:text-sm text-xs text-[#505050] text-justify p-4">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FinancialInstitute;

