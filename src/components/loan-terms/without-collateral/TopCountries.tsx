import Image from 'next/image'
import React from 'react'

const TopCountries = () => {
    const foodTypes = [
        {
            type: "us",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377080/US_yuepgm.png",
            label: " United States",
        },
        {
            type: "uk",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377080/uK_kaprdf.png",
            label: " United Kingdom",
        },
        {
            type: "canada",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377079/canada_yyzhga.png",
            label: "Canada",
        },
        {
            type: "australia",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756377079/australia_spzs8p.png",
            label: " Australia",
        },
        {
            type: "germany",
            image: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1756376981/germany_gdawi6.png",
            label: "Germany",
        },
    ];

    const renderCard = (card: typeof foodTypes[number], index: number) => (
        <div
            key={index}
            className="w-[220px] flex-shrink-0 rounded-xl cursor-pointer shadow-[0px_4px_32px_0px_#EDEEF6]"
        >
            <Image
                src={card.image}
                width={280}
                height={110}
                className="w-full rounded-t-xl"
                alt={card.label}
            />
            <p className="md:text-sm text-xs font-bold text-center text-[#07007D] py-5">
                {card.label}
            </p>
        </div>
    );

    return (
        <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4">
            <h2 className="lg:text-2xl md:text-xl text-base font-bold text-center">
                Top 5 countries easily eligible for an Education loan <span className="text-gradient">without collateral</span>
            </h2>

            {/* Desktop Grid */}
            <div className="hidden md:grid lg:grid-cols-3 xl:grid-cols-5 grid-cols-3 gap-16">
                {foodTypes.map((foodType, index) => renderCard(foodType, index))}
            </div>

            {/* Mobile Horizontal Scroll */}
            <div className="block md:hidden py-10 w-full px-4">
                <div className="flex flex-row gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
                    {foodTypes.map((card, index) => renderCard(card, index))}
                </div>
            </div>
        </div>
    );
};

export default TopCountries;