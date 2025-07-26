import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const ExpensesCover = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "Tuition Fee",
            description: "Covers full academic course fees charged by the university or institution.",
            color: '#FFF0F1'
        },
        {
            imageSrc: ExaminationFee,
            title: "Examination Fee",
            description: "Includes costs for semester exams, standardized tests, and re-exams if applicable. ",
            color: '#FAEBFF'
        },
        {
            imageSrc: Travel,
            title: "Travel Expenses",
            description: "Includes flight tickets and local commuting costs related to education and relocation. ",
            color: '#FFF4EB'
        },
        {
            imageSrc: PreAdmission,
            title: "Pre-admission Costs",
            description: "Includes flight tickets and local commuting costs related to education and relocation.",
            color: '#FFF0F1'
        },
        {
            imageSrc: LivingCost,
            title: "Living Expenses",
            description: "Includes flight tickets and local commuting costs related to education and relocation.",
            color: '#EBF3FF'
        }
    ]

    return (
        <div className='mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Expenses Covered Under   <span className='text-gradient'>  Education Loans</span>
            </h2>

            <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4 ">
                <p className='md:text-sm text-xs font-light text-justify pt-6'>Education expenses for students go far beyond tuition fees. It also includes accommodation costs, utility fees, visa fees, airfare costs and many more. With an education loan with Auxilo students do not need to worry about these extra costs. Auxilo offers 100% coverage of education costs.</p>
                <p className='md:text-sm text-xs font-light text-justify'>Here is the list of education expenses covered by Auxilo Finserv</p>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 sm:gap-10 md:gap-6 py-6 '>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-full md:w-[232px] mx-auto border border-[#E6E6E6] pb-4  rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA]  cursor-default hover:!rounded-xl '
                        >
                            <div className="flex justify-between items-center px-6 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs  text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                                <Image src={card.imageSrc} alt={card.title} width={50} height={50} />
                            </div>
                            <p className='md:text-sm text-xs text-[#505050]  text-justify px-2   '>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
                <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        At EpiCred our financial experts will guide you through the entire financial process. Before applying for an education loan, figure out your future expenses for a hassle-free experience.
                    </p>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p className='font-bold text-center text-gradient'>
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ExpensesCover;

