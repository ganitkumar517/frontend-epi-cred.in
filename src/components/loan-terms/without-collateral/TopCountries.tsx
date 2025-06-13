import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const TopCountries = () => {
    const foodTypes = [
        {
            type: "us",
            image: "/country-image/US.png",
            label: " United States",
        },
        {
            type: "uk",
            image: "/country-image/uK.png",
            label: " United Kingdom",
        },
        {
            type: "canada",
            image: "/country-image/canada.png",
            label: "Canada",
        },
        {
            type: "australia",
            image: "/country-image/australia.png",
            label: " Australia ",
        },
        {
            type: "germany",
            image: "/country-image/germany.png",
            label: "Germany",
        },

    ];

    const renderCard = (card: typeof foodTypes[number], index: number) => (
        <div
            key={index}
            className="w-full rounded-xl cursor-pointer shadow-[0px_4px_32px_0px_#EDEEF6]"
        >
            <Image
                src={card.image}
                width={300}
                height={110}
                className="w-full rounded-t-xl "
                alt={card.label}
            />
            <p className=" md:text-sm text-xs font-bold  text-center  text-[#07007D] py-5">
                {card.label}
            </p>
        </div>
    );

    const responsive = {
        0: { items: 1 },
        480: { items: 1 },
        640: { items: 2 },
    };

    return (
        <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4">
            <h2 className="lg:text-2xl md:text-xl text-base font-bold text-center">
                Top 5 countries easily eligible for an Education loan  <span className="text-gradient">without collateral</span>
            </h2>

            {/* Desktop Grid */}
            <div className="hidden md:grid lg:grid-cols-5 grid-cols-3 gap-16  ">
                {foodTypes.map((foodType, index) => renderCard(foodType, index))}
            </div>

            {/* Mobile Carousel */}
            <div className="block md:hidden py-10 w-full px-4">
                <AliceCarousel
                    mouseTracking
                    items={foodTypes.map((card, index) => renderCard(card, index))}
                    responsive={responsive}
                    disableDotsControls={false}
                    disableButtonsControls={true}

                />
            </div>
        </div>
    );
};

export default TopCountries;
