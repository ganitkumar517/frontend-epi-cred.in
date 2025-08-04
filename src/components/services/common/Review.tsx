import React from 'react'
import Review1 from '../../../../public/services/review1.webp'
import Review2 from '../../../../public/services/review2.webp'
import Image from 'next/image'
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const Review = () => {

    const cardsData = [
        {
            id: 1,
            description: "Epicred helped me find the best forex card with zero hassle. The process was smooth, and I felt secure using it while studying in the UK. Highly recommend!",
            profilePic: Review1,
            name: "Vishal Sharma",
            designation: "Studying in the UK",
        },
        {
            id: 2,
            description: "I got my forex card through Epicred, and it's been great for managing expenses abroad. The service was quick, and customer support was very helpful.",
            profilePic: Review2,
            name: "Ravi Kumar",
            designation: "Studying in Australia",
        },
        {
            id: 3,
            description: "Epicred made it easy for me to get a forex card with great benefits. The process was clear, and now I can focus on my studies without worrying about payments.",
            profilePic: Review1,
            name: "Amit Verma",
            designation: "Studying in Canada",
        },
        {
            id: 4,
            description: "Thanks to Epicred, I found the perfect forex card for my study abroad experience. The process was simple, and it helped me save money on currency exchange.",
            profilePic: Review2,
            name: "Priya Desai",
            designation: "Studying in Germany",
        },
        {
            id: 5,
            description: "I couldn't have asked for a smoother forex card experience. Epicred guided me through the entire process, making sure I got the best rates for my time in the US.",
            profilePic: Review1,
            name: "Anjali Patel",
            designation: "Studying in the USA",
        },
        {
            id: 6,
            description: "Epicred’s forex card made my stay in Australia much easier. I could access funds in multiple currencies without any issues, making my life as a student more manageable.",
            profilePic: Review2,
            name: "Neha Reddy",
            designation: "Studying in Australia",
        },
    ];
    ;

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
            <h2 className='text-3xl text-gradient py-4 font-bold text-center'>Reviews</h2>
            <p className='md:text-xl text-base text-[#3A3A3A]  text-center'>Hear from Our Satisfied Students Who Trusted EpiCred for Their  Needs</p>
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