import React from 'react';
import Image from 'next/image';
import Example1 from '../../../../public/services/example1.svg';
import Example2 from '../../../../public/services/example2.svg';
import Example3 from '../../../../public/services/example3.svg';
import Example4 from '../../../../public/services/example4.svg';

const GicWorking = () => {
    const cardData = [
        {
            imageSrc: Example1,
            description: 'You transfer $20,635 CA to your GIC account.',
        },
        {
            imageSrc: Example2,
            description: 'CIBC deposits $6,190.50 CA into your CIBC chequing account.',
        },
        {
            imageSrc: Example3,
            description: 'The remaining $14,444.50 CA is invested in your GIC Program Account.',
        },
        {
            imageSrc: Example4,
            description: 'Youll get the full amount invested back in 11 equal payments over 1 year, plus interest.',
        }
    ];

    return (
        <div className='flex flex-col justify-center items-center px-4 md:px-8 lg:px-12'>
            <h1 className='text-2xl md:text-3xl text-[#3A3A3A] py-4 font-bold text-center'>
                Here’s an example of how the GIC program
                <span className='text-gradient'> works</span>
            </h1>
            <p className='text-[#3A3A3A]  text-center py-2 md:text-xl text-base'> Understand GIC with a Simple and Clear Illustration</p>

            <div className='grid grid-cols-1 items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-10'>
                {cardData.map((card, index) => (
                    <div key={index} className='flex flex-col justify-center items-center w-full max-w-[235px] mx-auto'>
                        <Image
                            src={card.imageSrc}
                            alt=""
                            width={260}
                            height={240}
                            className='py-3'
                        />
                        <p className='text-sm md:text-base text-[#777474] pt-4 text-center'>
                            {card.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GicWorking;
