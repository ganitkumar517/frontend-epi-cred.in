import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/step-1.svg'
import Step2 from '../../../../public/services/step-2.svg'
import Step3 from '../../../../public/services/step-3.svg'
import Step4 from '../../../../public/services/step-4.svg'
import Step5 from '../../../../public/services/step-5.svg'
import Step6 from '../../../../public/services/step-6.svg'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const NeedLoan = () => {
    const cardData = [
        {
            title: 'Affordable Interest Rates',
            imageSrc: Step1,
            description: 'Education loans in India tend to have lower interest rates compared to other loans, so they"re a great deal cheaper for students and their families.',
            backgroundColor: '#FFE7F0',
        },
        {
            title: 'Benefits in Taxes',
            imageSrc: Step2,
            description: 'Indian students who avail of education loans are entitled to tax relief under the Income Tax Act. This decreases the cost of the loan and facilitates repayment for the student. ',
            backgroundColor: '#FFD6CE',
        },
        {
            title: 'All Expenses Coverage',
            imageSrc: Step3,
            description: 'There are many loan options that not only cover the tuition fees but other expenses as well such as living, study material, and travel expenses. So, this can be very helpful for the students who can not afford these expenses themselves.',
            backgroundColor: '#E2E2FF',
        },
        {
            title: 'Helps Build Credit',
            imageSrc: Step4,
            description: 'One more advantage that not many people know is that if you pay, you repay your education loan on time, which will increase your credit score.',
            backgroundColor: '#F0FFD1',
        },
        {
            title: 'Longer Repayment Tenure',
            imageSrc: Step5,
            description: 'Education loans generally have a long repayment period so that students can build their careers and repay the loan in small amounts.',
            backgroundColor: '#EBFDFF',
        },
       
    ];

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            style={{ backgroundColor: card.backgroundColor }}
            className='flex flex-col justify-center w-full max-w-xs h border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
        >
            <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
            <h3 className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
            <p className='text-base text-[#3A3A3A] pt-3 text-center'>{card.description}</p>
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
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>Why Do You Need An <span className='text-gradient'> Education Loan?</span> </h2>
            <p className='md:text-sm text-xs py-8 px-4 md:px-12 lg:px-20  font-light'>In India, most students desire to pursue their higher studies in a prestigious college, but because of a financial crunch, they are forced to settle for something less. Here, the education loan helps students by reducing that heavy financial burden on their heads. Below you can read the benefits of taking an education loan in India:  </p>
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-10'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full md:w-[232px]  border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
                        <h3 className='md:text-sm text-xs text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
                        <p className='md:text-sm text-xs text-[#3A3A3A] pt-3 text-justify  h-[180px]'>{card.description}</p>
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
    );
}

export default NeedLoan;
