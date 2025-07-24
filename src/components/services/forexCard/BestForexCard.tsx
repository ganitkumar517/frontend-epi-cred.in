import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/icici.png'
import Step2 from '../../../../public/services/axis.png'
import Step3 from '../../../../public/services/hdfc.png'
import Step4 from '../../../../public/services/nio.png'
import Step5 from '../../../../public/services/kotak.png'


const BestForexCard = () => {
    const cardData = [
        {
            title: 'ICICI Bank Forex Card',
            imageSrc: Step1,
            description: [
                'Complimentary International Student Identity Card (ISIC) membership worth INR 999',
                'Joining benefits worth INR 5,000, including complimentary Indian International lounge access, free',
                'Lost Card/Counterfeit Card liability coverage up to ₹5,00,000'
            ]
        },
        {
            title: 'Axis Bank Forex Card',
            imageSrc: Step2,
            description: [
                ' Up to 10% cashback on transactions',
                '24x7 global emergency assistance',
                'Complimentary insurance coverage'
            ],
        },
        {
            title: 'HDFC Bank Forex Card',
            imageSrc: Step3,
            description: ['Exclusive offers on ISIC Student ID card, including discounts on educational courses, software licenses, public transport, and more',
                'Complimentary insurance cover, including protection against misuse due to counterfeiting/skimming up to INR 500,000, loss of checked-in baggage up to INR 20,000, and loss of personal documents (passport reconstruction) up to INR 50,000 Emergency cash delivery assistance worldwide']
        },
        {
            title: 'Niyo Global Forex Card',
            imageSrc: Step4,
            description: [
                ' Free airport lounge access',
                'TCS-free spends up to INR 7 lakh',
                'Up to 1% cashback on domestic transactions',
                'Earn Global Coins',
                '24x7 in-app chat support'
            ],
        },
        {
            title: 'Kotak Mahindra Forex Card',
            imageSrc: Step5,
            description: [
                'Reward points on purchases',
                'Fuel surcharge waiver',
                'Discounts on dining and travel'
            ],
        }

    ];

    return (
        <div className='flex flex-col justify-center  pt-12 lg:px-20 md:px-10 xl:px-16 px-4'>
            <h2 className='md:text-xl lg:text-2xl  text-base text-[#3A3A3A]  font-bold text-center'>Best<span className='text-gradient'> Forex Card For Students</span> </h2>
            <p className='   py-6  md:text-sm text-xs xl:px-4  font-light'>You are very well aware of the fact that there are a variety of student Forex cards, but we have chosen some of the best ones for you. View the list of the 5 best Forex cards for students. </p>
            <div className='hidden lg:grid  lg:grid-cols-3 gap-6     py-6 '>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className='flex flex-col justify-center w-full max-w-xs h-[390px] border-gradient p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={200} height={100} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <ul className="list-disc list-outside pl-5 text-left text-[#505050] md:text-sm text-xs space-y-1 h-[200px] overflow-auto w-full">
                            {card.description.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className='lg:hidden flex flex-row xl:justify-center  gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 min-w-0 w-full py-6'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className='flex flex-col justify-start overflow-hidden gap-2  w-[240px] flex-shrink-0   border border-[#E6E6E6] pb-4  transition-shadow duration-300 ease-in-out hover:shadow-[0_4px_32px_0px_#D5E3FA] cursor-default hover:!rounded-xl  max-w-xs h-[390px] border-gradient p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={200} height={100} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold text-[#02347d]'>{card.title}</h3>
                        <ul className="list-disc list-outside pl-5 text-left text-[#505050] md:text-sm text-xs space-y-1 h-[200px] overflow-auto w-full">
                            {card.description.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default BestForexCard;
