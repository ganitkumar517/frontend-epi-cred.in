import React from 'react'
import Review1 from '../../../../public/services/review1.svg'
import Review2 from '../../../../public/services/review2.svg'
import Image from 'next/image'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const Review = () => {

    const cardsData = [
        {
            id: 1,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review1,
            name: "John Doe",
            designation: "Software Engineer",
        },
        {
            id: 2,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review2,
            name: "Jane Smith",
            designation: "Product Manager",
        },
        {
            id: 3,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review1,
            name: "Alice Brown",
            designation: "UX Designer",
        },
        {
            id: 4,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review2,
            name: "Bob Martin",
            designation: "Data Scientist",
        },
        {
            id: 5,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review1,
            name: "Charlie Adams",
            designation: "DevOps Engineer",
        },
        {
            id: 6,
            description: "The SIM card worked flawlessly during my semester abroad. The loan process was straightforward, though interest rates were a bit high. Overall, a reliable service for students.",
            profilePic: Review2,
            name: "Eve Turner",
            designation: "Marketing Manager",
        },
    ];

    const renderCard = (card: any, index: number) => (
        <div
            key={card.id}
            className={`w-full bg-[#EAECFF] rounded-lg p-4 flex flex-col justify-between `}
        >
            <p className="text-[#3A3A3A] text-base pt-5">{card.description}</p>
            <div className="flex items-center pt-4">
                <Image src={card.profilePic} alt="" width={64} height={64} className='mr-3 rounded-full' />
                <div>
                    <p className="text-[#3A3A3A] font-semibold">{card.name}</p>
                    <p className="text-[#6c6969]">{card.designation}</p>
                </div>
            </div>
        </div>
    )

    const responsive = {
        0: { items: 1 },
        600: { items: 2 },
        1024: { items: 2 },
    };

    const items = cardsData.map((ele, index) => (
        <div key={index} className='p-4'>
            {renderCard(ele, index)}
        </div>
    ));

    return (
        <div className='flex flex-col justify-center items-center pt-8 px-4'>
            <h1 className='text-3xl text-gradient py-4 font-bold text-center'>Review</h1>
            <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
                {cardsData.map((card, index) => (
                    <div
                        key={card.id}
                        className={`w-full max-w-sm bg-[#EAECFF] rounded-lg p-4 flex flex-col justify-between cursor-default
                    ${(index + 1) % 3 === 2 ? 'lg:transform lg:translate-y-4' : ''}`}
                    >
                        <p className="text-[#3A3A3A] text-base pt-5">{card.description}</p>
                        <div className="flex items-center pt-4">
                            <Image src={card.profilePic} alt="" width={64} height={64} className='mr-3 rounded-full' />
                            <div>
                                <p className="text-[#3A3A3A] font-semibold">{card.name}</p>
                                <p className="text-[#6c6969]">{card.designation}</p>
                            </div>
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
    )
}

export default Review
