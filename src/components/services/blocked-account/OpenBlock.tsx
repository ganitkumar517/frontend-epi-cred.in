import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/right.png'
import Step2 from '../../../../public/services/doc.png'
import Step3 from '../../../../public/services/required.png'
import Step4 from '../../../../public/services/forex.png'
import Step5 from '../../../../public/services/moneyload.png'
import Step6 from '../../../../public/services/activate.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const OpenBlock = () => {
    const cardData = [
        {
            title: '1. Fill Out Your Details',
            imageSrc: Step3,
            description: 'Provide your basic information to help us understand your needs.',
            backgroundColor: '#E2E2FF',
        },
        {
            title: '2. One-On-One-Consultancy.',
            imageSrc: Step2,
            description: 'Submit your request to get personalized advice from our experts.',
            backgroundColor: '#FFD6CE',
        },
        {
            title: '3. Experts Reach Out',
            imageSrc: Step1,
            description: 'Our team will contact you shortly to schedule your consultation.',
            backgroundColor: '#EBFDFF',
        },
    ];

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            style={{ backgroundColor: card.backgroundColor }}
            className='flex flex-col justify-center w-full max-w-xs h-[320px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
        >
            <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
            <h3 className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
            <p className='text-base text-[#3A3A3A] pt-3 text-center h-[100px]'>{card.description}</p>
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
        <div>
            <div className='flex flex-col justify-center items-center pt-8 px-4'>
                <h2 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center'>How To Open A <span className='text-gradient'> Blocked Account With Epicred?</span> </h2>
                <p className='lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 font-light' >The first step is to figure out if you need a blocked account. A blocked account may be necessary for the following group of people to prove German authorities that they can survive in the country for a minimum duration of 12 months </p>
                <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-10'>
                    {cardData.map((card, index) => (
                        <div
                            key={index}
                            style={{ backgroundColor: card.backgroundColor }}
                            className='flex flex-col justify-center w-full max-w-xs h-[320px] border border-[#E6E6E6] p-3 items-center rounded-xl mx-auto'
                        >
                            <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
                            <h3 className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
                            <p className='text-base text-[#3A3A3A] pt-3 text-center h-[100px]'>{card.description}</p>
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
                <p className='lg:text-xl mxs:text-base text-sm  md:px-10 px-4'>Follow these three easy steps today and open a Blocked Account hassle-free.</p>
            </div>
            <div className='px-4 mt-16'>
                <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
                    Documents Required For Opening a
                    <span className='text-gradient'> Blocked Account?</span>
                </h2>
                <div className='lg:text-xl mxs:text-base text-sm lg:px-20  md:px-10 px-4 font-light'>
                    <p >Here is a list of the documents that are commonly required for opening a blocked account in Germany :</p>
                    <ul className='list-decimal list-inside space-y-5 mt-12 font-normal lg:text-xl mxs:text-base text-sm'>
                        <li>Application Form  </li>
                        <li>Valid Passport</li>
                        <li>Letter of Admission in a recognized course/ University in Germany</li>
                        <li>Bank Statement to prove financial stability</li>
                    </ul>
                    <p className='mt-6'>Our experts will guide you through the entire process.</p>
                </div>
            </div>
            <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center mt-16'>
            What Is The Required Amount For A  
                <span className='text-gradient'> Blocked Account?</span>
            </h2>
            <p className='lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 font-light'>German authorities have established the required amount for opening a blocked account. For international students applying for a visa, the law mandates a deposit of €11,904. This amount is necessary to meet the visa requirements.
                This is changed by authorities regularly according to inflation. The calculation of the amount refers to the estimated annual cost of living for students in Germany according to the Federal Training Assistance Act (BAföG).
                The mentioned amount of €11,904 is only the minimum amount required for a Blocked Account. Students can add funds to their blocked accounts for future use.
            </p>
            <h2 className='md:text-3xl mxs:text-2xl text-xl text-[#3A3A3A] py-4 font-bold text-center mt-16'>
                How Much Time Does It Take To Open A
                <span className='text-gradient'> Blocked Account?</span>
            </h2>
            <p className='lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 font-light'>Opening a German Blocked Account is quite a swift process. Verification and opening of a Blocked Account can take anywhere between 1hour- 24 hours only. The blocked account application process may take anywhere from one to six weeks. To avoid delays, it's important to begin the application well in advance. After receiving confirmation from the bank, you can begin your German Visa Application.
            </p>
        </div>
    );
}

export default OpenBlock;
