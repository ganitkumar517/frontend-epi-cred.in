import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/tuition-fees.png'
import Step2 from '../../../../public/services/exam-fees.png'
import Step3 from '../../../../public/services/travel-expense.png'
import Step4 from '../../../../public/services/study-material.png'
import Step5 from '../../../../public/services/insurance.png'
import Step6 from '../../../../public/services/hostel-expense.png'


const ExpensesCover = () => {
    const cardData = [
        {
            title: 'Tuition Fee',
            imageSrc: Step1,
            description: 'This covers the tuition fees charged by the educational institution for the chosen course or program.',
            backgroundColor: '#CBE8FF',
        },
        {
            title: 'Examination Fee',
            imageSrc: Step2,
            description: 'This cover any fees charged by the educational institution for exams, projects, or assignments.',
            backgroundColor: '#DEFFD3',
        },
        {
            title: 'Travel Expenses',
            imageSrc: Step3,
            description: 'This covers all travel expenses to and from the educational institution, including airfare, train fares, and bus tickets.',
            backgroundColor: '#F0F5CC',
        },
        {
            title: 'Study Materials',
            imageSrc: Step4,
            description: 'This covers the cost of books and other essential materials needed for the course or program.',
            backgroundColor: '#CBE8FF',
        },
        {
            title: 'Insurance',
            imageSrc: Step5,
            description: "This cover any insurance premiums mandated by the educational institution, such as health or accident insurance.",
            backgroundColor: '#DEFFD3',
        },
        {
            title: 'Accommodation ',
            imageSrc: Step6,
            description: 'This covers any accommodation fees charged by the education institution for a hostel or dormitory. ',
            backgroundColor: '#F0F5CC',
        }
    ];


    return (
        <div className='flex flex-col justify-center  pt-12 px-4 md:px-10 lg:px-20 '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>Expenses Covered In A  <span className='text-gradient'> Student Loan In India</span> </h2>
            <p className='md:text-sm text-xs py-6   font-light'>Below is a list of the major expenses that are generally financed by an education loan: </p>
            <div className='hidden lg:grid  lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 max-w-[950px] mx-auto py-6'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full md:w-[232px] h-[270px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
                        <p className='md:text-sm text-xs  text-center py-2 font-semibold'>{card.title}</p>
                        <p className='md:text-sm text-xs text-[#505050]  pt-3 text-justify '>{card.description}</p>
                    </div>
                ))}
            </div>
            <div className='lg:hidden flex flex-row  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 p-4  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
                    >
                        <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
                        <p className='md:text-sm text-xs  text-center py-2 font-semibold'>{card.title}</p>
                        <p className='md:text-sm text-xs text-[#505050]  pt-3 text-justify '>{card.description}</p>
                    </div>
                ))}
            </div>
            <p className='md:text-sm text-xs py-8   font-light'>Please note that different loan options have different expenses covered. Not all education loans will cover all the expenses in one. Some cover only the tuition fees and some mix of it. It is wise to take the loan that meets your requirements. </p>
        </div>
    );
}

export default ExpensesCover;
