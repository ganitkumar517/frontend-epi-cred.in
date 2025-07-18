import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/step-1.svg'
import Step2 from '../../../../public/services/step-2.svg'
import Step3 from '../../../../public/services/step-3.svg'
import Step4 from '../../../../public/services/step-4.svg'
import Step5 from '../../../../public/services/step-5.svg'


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



    return (
        <div className='flex flex-col justify-center items-center pt-12 px-4 md:px-10 lg:px-20 xl:px-0  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center'>Why Do You Need An <span className='text-gradient'> Education Loan?</span> </h2>
            <p className='md:text-sm text-xs py-6   font-light xl:px-20'>In India, most students desire to pursue their higher studies in a prestigious college, but because of a financial crunch, they are forced to settle for something less. Here, the education loan helps students by reducing that heavy financial burden on their heads. Below you can read the benefits of taking an education loan in India:  </p>
            <div className='hidden  lg:grid grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-6'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full md:w-[232px]  border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <p className='md:text-sm text-xs text-[#505050]  pt-3 text-justify  h-[180px]'>{card.description}</p>
                    </div>
                ))}
            </div>
            <div className='lg:hidden flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-start overflow-hidden gap-2 items-center w-[240px] flex-shrink-0 p-4  border border-[#E6E6E6] pb-4 rounded-xl transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl'
                    >
                        <Image src={card.imageSrc} alt="" width={160} height={150} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <p className='md:text-sm text-xs text-[#505050]  pt-3 text-justify  h-[180px]'>{card.description}</p>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default NeedLoan;
