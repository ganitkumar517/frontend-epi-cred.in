import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/tuition-fees.png'
import Step2 from '../../../../public/services/exam-fees.png'
import Step3 from '../../../../public/services/travel-expense.png'
import Step4 from '../../../../public/services/study-material.png'
import Step5 from '../../../../public/services/insurance.png'
import Step6 from '../../../../public/services/hostel-expense.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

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

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            style={{ backgroundColor: card.backgroundColor }}
            className='flex flex-col justify-center w-full max-w-xs h-[390px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
        >
            <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
            <h3 className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
            <p className='text-base text-[#3A3A3A] pt-3 text-center h-[200px]'>{card.description}</p>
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
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>Expenses Covered In A  <span className='text-gradient'> Student Loan In India</span> </h2>
            <p className='md:text-sm text-xs py-8 px-4 md:px-12 lg:px-20  font-light'>Below is a list of the major expenses that are generally financed by an education loan: </p>
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-10'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full md:w-[232px] h-[270px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
                        <p className='md:text-sm text-xs text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</p>
                        <p className='md:text-sm text-xs text-[#3A3A3A] pt-3 text-justify '>{card.description}</p>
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
            <p className='md:text-sm text-xs py-8 px-4 md:px-12 lg:px-20  font-light'>Please note that different loan options have different expenses covered. Not all education loans will cover all the expenses in one. Some cover only the tuition fees and some mix of it. It is wise to take the loan that meets your requirements. </p>
        </div>
    );
}

export default ExpensesCover;
