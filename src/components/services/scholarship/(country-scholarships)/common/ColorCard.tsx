import React from 'react'
import Image from 'next/image'
import Step1 from '@/../../public/services/university-icon.png'
import Step2 from '@/../../public/services/ngo-icon.png'
import Step3 from '@/../../public/services/book-with-money.png'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const ColorCard = ({ data }: { data: any }) => {
    const cardData = [
        {
            imageSrc: Step1,
            backgroundColor: '#EBF3FF',
            title: data[0].title,
            description: data[0].description
        },
        {
            imageSrc: Step2,
            backgroundColor: '#FFF4EB',
            title: data[1].title,
            description: data[1].description
        },
        {
            imageSrc: Step3,
            backgroundColor: '#FAEBFF',
            title: data[2].title,
            description: data[2].description
        },
    ];

    const renderCard = (card: any, index: number) => (
        <div
            key={index}
            style={{ backgroundColor: card.backgroundColor }}
            className='flex flex-col justify-center items-start w-full max-w-xs h-[270px] border border-[#E6E6E6] p-6  rounded-xl mx-auto'
        >
            <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
            <p className='md:text-sm text-xs text-[#3A3A3A] text-start py-2 font-semibold'>{card.title}</p>
            <div className='md:text-sm text-xs text-[#505050] pt-3 text-justify h-[150px]'>
                {Array.isArray(card.description) ? (
                    card.description.map((item: any, i: number) => (
                        <p key={i} className="mb-2">{item}</p>
                    ))
                ) : (
                    <p>{card.description}</p>
                )}
            </div>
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
        <div className='flex flex-col justify-center items-center pt-12 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center'>How to Apply For<span className='text-gradient'> Forex Card</span> </h2>
            <div className='hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 py-6'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ backgroundColor: card.backgroundColor }}
                        className='flex flex-col justify-center items-start w-full max-w-xs h-[270px] border border-[#E6E6E6] p-6  rounded-xl mx-auto'
                    >
                        <Image src={card.imageSrc} alt="" width={50} height={50} className='py-3' />
                        <p className='md:text-sm text-xs text-[#3A3A3A] text-start py-2 font-semibold'>{card.title}</p>
                        <div className='md:text-sm text-xs text-[#505050] pt-3 text-justify h-[150px]'>
                            {Array.isArray(card.description) ? (
                                card.description.map((item: any, i: number) => (
                                    <p key={i} className="mb-1">{item}</p>
                                ))
                            ) : (
                                <p>{card.description}</p>
                            )}
                        </div>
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

export default ColorCard;
