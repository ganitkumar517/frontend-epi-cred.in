import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/moneys.png'
import Step2 from '../../../../public/services/health.png'
import Step3 from '../../../../public/services/duration.png'
import Step4 from '../../../../public/services/activate.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const EssentialBlock = () => {
    const cardData = [
        {
            title: 'Money Withdrawals',
            imageSrc: Step1,
            description: 
                'Monthly withdrawal from a German Blocked Account is restricted to an amount of EUR 931 to ensure that funds are distributed in an equal manner throughout the year.'
        },
        {
            title: 'Health Insurance',
            imageSrc: Step2,
            description: 
                'Health Insurance is mandatory for visa applicants. Make sure you have health insurance coverage before arriving in the country. '
        },
        {
            title: 'Duration and Renewal',
            imageSrc: Step3,
            description: 'The Blacked Account usually covers the duration of your study for a work visa. Applicants can renew or extend their blocked account according to their needs.'
        },
        {
            title: 'Quick Activation',
            imageSrc: Step4,
            description: 
                'Recent changes allow Blocked Account users to access their funds on time after their arrival to Germany.'
        },

    ];

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            className='flex flex-col justify-center w-full max-w-xs h-[330px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
        >
              <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
              <h3 className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
              <p className='text-[#8D8D8D] text-base space-y-1 h-[100px] mt-3'>{card.description}</p>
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
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>Essential Things To Remember About Your <span className='text-gradient'> Blocked Account</span> </h2>
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-12 py-10 '>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className='flex flex-col justify-center w-full max-w-[230px]   h-[290px]  p-6 pt-0 items-center rounded-xl mx-auto border  transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover '
                    >
                        <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
                        <h3 className='md:text-sm text-xs text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</h3>
                        <p className='text-[#8D8D8D] md:text-sm text-xs space-y-1 h-[100px]'>{card.description}</p>
                    </div>
                ))}
            </div>
            <div className='block md:hidden w-full mt-10'>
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

export default EssentialBlock;
