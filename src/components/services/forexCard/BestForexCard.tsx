import React from 'react'
import Image from 'next/image'
import Step1 from '../../../../public/services/icici.png'
import Step2 from '../../../../public/services/axis.png'
import Step3 from '../../../../public/services/hdfc.png'
import Step4 from '../../../../public/services/nio.png'
import Step5 from '../../../../public/services/kotak.png'
import Step6 from '../../../../public/services/activate.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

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

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            className='flex flex-col justify-center w-full max-w-xs h-[390px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
        >
            <Image src={card.imageSrc} alt="" width={200} height={100} className='py-3' />
            <h3 className='md:text-sm text-xs  text-center py-2 font-semibold'>{card.title}</h3>
            <ul className="list-disc list-outside pl-5 text-left text-[#505050] md:text-sm text-xs  space-y-1 h-[200px] overflow-auto w-full">
                {card.description.map((item: string | number | bigint | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<React.AwaitedReactNode> | null | undefined, idx: React.Key | null | undefined) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>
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
        <div className='flex flex-col justify-center  pt-12 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl  text-base text-[#3A3A3A]  font-bold text-center'>Best<span className='text-gradient'> Forex Card For Students</span> </h2>
            <p className='   py-6  md:text-sm text-xs  font-light'>You are very well aware of the fact that there are a variety of student Forex cards, but we have chosen some of the best ones for you. View the list of the 5 best Forex cards for students. </p>
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6     py-6 '>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        className='flex flex-col justify-center w-full max-w-xs h-[390px] border-gradient p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={200} height={100} className='py-3' />
                        <h3 className='md:text-sm text-xs  text-center py-2 font-semibold'>{card.title}</h3>
                        <ul className="list-disc list-outside pl-5 text-left text-[#505050] md:text-sm text-xs space-y-1 h-[200px] overflow-auto w-full">
                            {card.description.map((item, idx) => (
                                <li key={idx}>{item}</li>
                            ))}
                        </ul>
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

export default BestForexCard;
