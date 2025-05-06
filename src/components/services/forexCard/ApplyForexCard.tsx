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

const ApplyForexCard = () => {
    const cardData = [
        {
            title: '1. Choose Right Forex Card',
            imageSrc: Step1,
            description: 'Compare different Forex Card based on Features, Fees, exchanges rates and security. Decide whether you need a single-currency or multi-currency card.',
            backgroundColor: '#E2E2FF',
        },
        {
            title: '2. Check Eligibility',
            imageSrc: Step2,
            description: [
                'Most banks have basic eligibility criteria like:',
                'You should be an Indian resident',
                'You must have a valid passport',
                'You must be travelling abroad for education, tourism, or business'
            ],
            backgroundColor: '#FFD6CE',
        },
        {
            title: '3. Required Documents',
            imageSrc: Step3,
            description: 'You will need a list of specific documents to apply for a Forex Card.',
            backgroundColor: '#EBFDFF',
        },
        {
            title: '4. Apply For The Forex Card',
            imageSrc: Step4,
            description: 'Pick the card that suits your needs, with benefits like high credit limits and cashback rewards.',
            backgroundColor: '#FFFBD8',
        },
        {
            title: '5. Load Money Into the Card',
            imageSrc: Step5,
            description: [
                'You can apply in two ways:',

                'Online Application or Offline(Bank Branch)'

            ],
            backgroundColor: '#FFE7F0',
        },
        {
            title: '6. Activate & Set PIN ',
            imageSrc: Step6,
            description: 'Once you receive the card, you must activate it by following the instructions provided. Set a secure PIN through net  banking, mobile banking, or an ATM.',
            backgroundColor: '#F8FFE6',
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
            <h2 className='md:text-3xl text-2xl text-[#3A3A3A] py-4 font-bold text-center'>How to Apply For<span className='text-gradient'> Forex Card</span> </h2>
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-10'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center w-full max-w-xs h-[390px] border border-[#E6E6E6] p-6 items-center rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={100} height={100} className='py-3' />
                        <p className='text-xl text-[#3A3A3A] text-center py-2 font-semibold'>{card.title}</p>
                        <p className='text-base text-[#3A3A3A] pt-3 text-center h-[200px]'>{card.description}</p>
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

export default ApplyForexCard;
