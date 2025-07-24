import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const MajorBenefits = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "High Loan Limits",
            description: "You can get up to ₹125 lakh for studying in India and up to ₹150 lakh for studying abroad, sufficient to cover even the most premium programs.",
            color: '#FFF0F1'
        },
        {
            imageSrc: ExaminationFee,
            title: "No Collateral for Premier Institutes",
            description: "No need to provide collateral for loans up to ₹40 lakh if you're enrolled in a recognized Premier Institution.",
            color: '#FAEBFF'
        },
        {
            imageSrc: Travel,
            title: "Feasible Interest Rates",
            description: "You are offered competitive interest rates based on BRLLR + Spread, with additional concessions for girl students and children of defense personnel.",
            color: '#FFF4EB'
        },
        {
            imageSrc: PreAdmission,
            title: "Special Schemes Available",
            description: "Tailored education loan schemes like Baroda Scholar for overseas education and Baroda Gyan for studies in India.",
            color: '#FFF0F1'
        },
    ]

    return (
        <div className=' lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Major Benefits of Taking an Education   <span className='text-gradient'>  Loan from Bank of Baroda </span>
            </h2>

            <div className="flex flex-col gap-6  ">
                <p className='md:text-sm text-xs font-light text-justify pt-6 '>Bank of Baroda offers one of the most lenient and welcoming education loan schemes for students in India. Some of the main advantages of availing an education loan from BoB are:</p>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 sm:gap-10 md:gap-12  max-w-[1100px] mx-auto '>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-full md:w-[230px] mx-auto border border-[#E6E6E6] pb-4  rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA]  cursor-default hover:!rounded-xl '
                        >
                            <div className="flex justify-between items-center px-6 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
                                <h3 className='md:text-sm text-xs  text-start py-4 pt-5 font-semibold'>
                                    {card.title}
                                </h3>
                            </div>
                            <p className='md:text-sm text-xs text-[#505050]  text-justify px-2   '>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
                {/* <div className='flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[600px] text-center md:text-left'>
                        At EpiCred our financial experts will guide you through the entire financial process. Before applying for an education loan, figure out your future expenses for a hassle-free experience.
                    </p>

                    <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                        <p className='font-bold text-center text-gradient'>
                            Talk To Our Expert
                        </p>
                    </button>
                </div> */}
            </div>
        </div>
    );
};

export default MajorBenefits;

