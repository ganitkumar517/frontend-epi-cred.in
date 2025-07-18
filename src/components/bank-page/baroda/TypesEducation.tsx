import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const TypesEducation = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "Baroda Vidya",
            description: "Designed for school education from Nursery to Class XII, offering loans up to ₹4 lakh.",
            color: '#FAEBFF'
        },
        {
            imageSrc: ExaminationFee,
            title: "Baroda Gyan",
            description: "For higher education within India, covering graduation, post-graduation, and professional courses the maximum loan offered is ₹125 lakhs. ",
            color: '#FFF0F1'
        },
        {
            imageSrc: Travel,
            title: "Baroda Scholar",
            description: "Tailored for students pursuing studies abroad, including MBA, MCA, MS, and other approved courses. This scheme has a maximum limit of ₹ 150 lakhs.",
            color: '#FFF4EB'
        },
        {
            imageSrc: PreAdmission,
            title: "Baroda Education Loan for Premier Institutions",
            description: "Offers preferential terms for students admitted to top-tier institutions like IITs and IIMs in India. The maximum loan amount here is ₹ 80 lakhs.",
            color: '#FFF0F1'
        },
        {
            imageSrc: LivingCost,
            title: "Baroda Digital Education Loan",
            description: "An online application process for education loans, providing convenience and quick processing for eligible courses. Bank of Baroda.",
            color: '#FAEBFF'
        }
    ]

    return (
        <div className=' lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Types of Education Loans Offered by    <span className='text-gradient'>  Bank of Baroda</span>
            </h2>

            <div className="flex flex-col gap-6">
                <p className='md:text-sm text-xs font-light text-justify pt-6'>Bank of Baroda offers a variety of education loan schemes to cater to students' diverse academic needs, both in India and abroad:</p>
                <div className='overflow-x-auto'>
                    <div className='flex gap-8  w-[1280px] py-6 xl:w-full'>
                        {cardData.map((card, index) => (
                            <div
                                key={index}
                                className='flex flex-col justify-start overflow-hidden gap-2 items-center max-w-[230px] border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
                            >
                                <div
                                    className='flex justify-between items-center px-6 h-20 py-4 w-full'
                                    style={{ backgroundColor: card.color }}
                                >
                                    <h3 className='md:text-sm text-xs text-start py-4 pt-5 font-semibold'>
                                        {card.title}
                                    </h3>
                                </div>
                                <p className='md:text-sm text-xs text-[#505050] text-justify px-2'>
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TypesEducation;

