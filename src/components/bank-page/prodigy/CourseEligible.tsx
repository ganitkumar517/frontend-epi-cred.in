import React from 'react'
import Tuition from '../../../../public/icons/books.webp'
import ExaminationFee from '../../../../public/icons/graduate-money.webp'
import Travel from '../../../../public/icons/travel-expenses.webp'
import PreAdmission from '../../../../public/icons/pre-admission-costs.webp'
import LivingCost from '../../../../public/icons/living-expenses.webp'
import Image from 'next/image'

const CourseEligible = () => {
    const cardData = [
        {
            imageSrc: Tuition,
            title: "Supported Courses",
            description: "Master's degrees, MBA, MS, and other postgraduate programs.",
            color: '#FFF0F1'
        },
        {
            imageSrc: ExaminationFee,
            title: "Supported Fields",
            description: "Business, Engineering, Public Policy, Information Systems, Law, Health Sciences, and other specialized fields.",
            color: '#FAEBFF'
        },
        {
            imageSrc: Travel,
            title: "Supported Schools",
            description: "Over 1,500 top universities globally, including many in the US, UK, Canada, Australia, and Europe. ",
            color: '#FFF4EB'
        },

    ]

    return (
        <div className='mt-12'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                Courses Eligible for    <span className='text-gradient'>  Prodigy Finance Education Loan</span>
            </h2>

            <div className="flex flex-col  lg:px-20 md:px-10 px-4 py-6 ">
                <p className='md:text-sm text-xs font-light text-justify'>Prodigy Finance offers funding for numerous courses, primarily for postgraduate students, such as master's, MBA, and professional courses. The courses that can be used as their education loans are offered by over 1,500 partner institutions globally in the disciplines of business, engineering, public policy, information systems, and more.</p>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-16 max-w-[950px] py-10 mx-auto'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col justify-start overflow-hidden gap-2 items-center w-full md:w-[232px] mx-auto border border-[#E6E6E6] pb-4  rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA]  cursor-default hover:!rounded-xl '
                        >
                            <div className="flex justify-between items-center px-3 h-20 py-4 w-full overflow-hidden" style={{ backgroundColor: card.color }}>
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
                <div className='mt-12 flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-[#02347D] text-white rounded-3xl py-8 md:py-10'>
                    <div>
                        <p className='md:text-base text-xs font-bold py-4'>Get Your Education Loan Without Any Struggle</p>
                        <p className='md:text-sm text-xs font-light  max-w-full md:max-w-[800px] text-center md:text-left'>
                            Applying for an education loan can be exhaustive as you need to go through multiple terms and understand everything. One single mistake and you end up paying high interest. EpiCred has already helped many students secure and find the best loans. Want to know more?
                        </p>
                    </div>
                    <a href='#form'>
                        <button className='bg-white text-black w-full text-xs md:text-sm md:w-auto py-2 px-10 rounded-lg'>
                            <p
                                className='font-bold text-center text-gradient '

                            >
                                Talk To Our Expert
                            </p>
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CourseEligible;

