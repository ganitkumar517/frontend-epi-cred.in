import React from 'react'
import Consultation from '../../../../public/services/step-1.svg'
import Application from '../../../../public/services/step-2.svg'
import Documentation from '../../../../public/services/step-3.svg'
import Funding from '../../../../public/services/step-4.svg'
import Tracking from '../../../../public/services/step-5.svg'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import Image from 'next/image'

const EducationLoan = () => {

    const cardData = [
        {
            title: 'All Expenses Coverage',
            imageSrc: Consultation, 
            description: 'There are many loan options that cover not only the tuition fees but other expenses as well, such as living, study materials, and travel expenses. So, this can be very helpful for the students who cannot afford these expenses themselves.',
            backgroundColor: '#E2E2FF',
        },
        {
            title: 'Benefits in Taxes',
            imageSrc: Documentation, 
            description: 'Students who avail of education loans are entitled to tax relief under the Income Tax Act. This decreases the cost of the loan and facilitates repayment for the student.',
            backgroundColor: '#FFD6CE',
        },
        {
            title: 'Longer Repayment Tenure',
            imageSrc: Application, 
            description: 'Education loans generally have a long repayment period so that students can build their careers and repay the loan in small amounts.',
            backgroundColor: '#EBFDFF',
        },
        {
            title: 'Helps Built Credit',
            imageSrc: Funding, 
            description: 'One more advantage that not many people know is that if you pay, you repay your education loan on time, which will increase your credit score.',
            backgroundColor: '#FFFBD8',
        },
        {
            title: 'Affordable Interest Rates',
            imageSrc: Tracking, 
            description: "Education loans in India tend to have lower interest rates compared to other loans, so they're a great deal cheaper for students and their families.",
            backgroundColor: '#FFE7F0',
        }]
 
         const renderCard = (card: any, index: number) => (
                <div
                    key={index}
                    style={{ backgroundColor: card.backgroundColor }}
                    className='flex flex-col justify-center w-full max-w-xs h-[390px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                >
                    <Image src={card.imageSrc} alt="" width={160} height={140} className='py-3' />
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
                <div className='flex flex-col justify-center items-center pt-16 px-4'>
                    <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>Benefits of  <span className='text-gradient'> Education Loans</span> </h2>
                    <p  className='lg:px-20 md:px-10 md:text-sm text-xs px-4' >College is expensive, and generally, it's not possible to pay for it in advance. Student loans are convenient in that they cover tuition, rent, and other fees so that a student can take classes without ever having to concern themselves with payments. Student loans not only cover the expense of study but also provide many benefits that make it worthwhile to apply for them. Let's examine the principal advantages.</p>
                    <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-10'>
                        {cardData.map((card, index) => (
                            <div
                                key={index}
                                style={{ backgroundColor: card.backgroundColor }}
                                className='flex flex-col justify-center w-full max-w-xs  border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                            >
                                <Image src={card.imageSrc} alt="" width={160} height={140} className='py-3' />
                                <h3 className='text-sm text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
                                <p className='text-sm text-[#3A3A3A] pt-3 text-justify h-[150px] '>{card.description}</p>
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
        
        export default EducationLoan;
