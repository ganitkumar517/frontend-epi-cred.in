import React from 'react';
import Image from 'next/image';
import Example1 from '../../../../public/services/protection.png';
import Example2 from '../../../../public/services/accepted.png';
import Example3 from '../../../../public/services/shopping.png';
import Example4 from '../../../../public/services/minimal.png';

const AdvantagesForex = () => {
    const cardData = [
        {
            imageSrc: Example1,
            description: 'Forex cards maintain the fixed exchange rates when you top them up, saving you from monetary losses in case the currency value falls or fluctuates while you are overseas. ',
        },
        {
            imageSrc: Example2,
            description: 'Forex cards are widely accepted at ATMs, shops, and online for various transactions and thus, it is a versatile payment option.',
        },
        {
            imageSrc: Example3,
            description: 'The majority of student Forex cards, including the ISIC Student ForexPlus Card, offer discounts on accommodation, dining, books, and traveling in over 130 countries.',
        },
        {
            imageSrc: Example4,
            description: 'Forex cards are safer than carrying cash. They come with PIN protection and can be blocked or reloaded if lost or stolen, providing peace of mind to students.',
        },
        {
            imageSrc: Example4,
            description: 'Forex card transactions are free from the high foreign transaction fees that are usually levied on debit and credit cards, allowing one to save a significant amount on foreign payments.',
        }
    ];

    return (
        <div className='flex flex-col justify-center items-center px-4 md:px-8 lg:px-12 mt-10'>
            <h1 className='mxs:text-2xl md:text-3xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
            Advantages Of 
                <span className='text-gradient'> Forex Card For Students</span>
            </h1>
            <p className='text-[#3A3A3A]   py-2 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 '>A Forex card will help you a lot while you are studying abroad as this brings convenience and removes that extra effort. These are some of the major benefits of having a Forex card while studying abroad: </p>

            <div className='grid grid-cols-1 items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-10'>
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

export default AdvantagesForex;
