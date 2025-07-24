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


    return (
        <div className='flex flex-col justify-center items-center pt-12 px-4 md:px-10 lg:px-20'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>Essential Things To Remember About Your <span className='text-gradient'> Blocked Account</span> </h2>
            <div className=' flex flex-row  xl:justify-center gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6 mt-6 '>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className=' overflow-hidden gap-2  w-[240px] flex-shrink-0   max-w-[230px]   flex flex-col justify-center    h-[290px]  p-6 pt-0 items-center rounded-xl mx-auto border  transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] border-grad-hover '
                    >
                        <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <p className='text-[#8D8D8D] md:text-sm text-xs space-y-1 h-[100px]'>{card.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default EssentialBlock;
