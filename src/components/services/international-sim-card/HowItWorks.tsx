import React from 'react'
import Image from 'next/image'
import Example1 from '../../../../public/services/example1.svg'
import Example2 from '../../../../public/services/example2.svg'
import Example3 from '../../../../public/services/example3.svg'


const HowItWorks = () => {

    const cardData = [
        {
            title: 'Explore SIM Cards',
            imageSrc: Example1,
            description: 'Explore a curated selection of SIM cards from trusted brands, offering reliability and great value options.',
            borderColor: '#E4A321',
        },
        {
            title: 'Select Your SIM Card',
            imageSrc: Example2,
            description: 'Select a plan that perfectly suits your travel needs and duration for seamless connectivity abroad.',
            borderColor: '#F87B4A',
        },
        {
            title: 'Receive and Activate',
            imageSrc: Example3,
            description: 'Get your SIM card delivered before your travel and follow the activation instructions provided by our partners.',
            borderColor: '#30C3D4',
        }]
    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4 md:px-8'>
            <h1 className='text-2xl md:text-3xl text-[#3A3A3A] py-4 font-bold'>
                How it <span className='text-gradient'>Works?</span>
            </h1>
            <p className='text-lg md:text-xl text-[#3A3A3A] text-center max-w-2xl mb-8'>
                Choose, receive, and activate your SIM card with ease.
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-10'>
                {cardData.map((card, index) => (
                    <div
                        key={index}
                        style={{ borderColor: card.borderColor }}
                        className='flex flex-col justify-center gap-6 bg-[#FFF6F6] h-[390px] w-full max-w-xs mx-auto border p-4 items-center rounded-xl transition-transform duration-300 hover:scale-105'
                    >
                        <Image src={card.imageSrc} alt={card.title} width={160} height={150} className='py-3' />
                        <p className='text-lg md:text-xl text-center font-semibold' style={{ color: card.borderColor }}>
                            {card.title}
                        </p>
                        <p className='text-sm md:text-base text-[#8D8D8D] text-center pt-3'>
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HowItWorks
