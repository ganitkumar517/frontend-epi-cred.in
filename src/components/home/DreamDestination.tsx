'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import { countries } from '../../constants/homeConstant';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import ClaimFormCountry from '../common/ClaimFormCountry';

export default function DreamDestination() {
    interface Country {
        image: string;
        name: string;
    }

    // State to manage dialog visibility and selected country
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

    // Function to handle image click
    const handleImageClick = (countryName: string) => {
        setSelectedCountry(countryName);
        setIsDialogOpen(true);
    };

    // Function to close dialog
    const handleFormClose = () => {
        setIsDialogOpen(false);
        setSelectedCountry(null);
    };

    const renderCountryCard = (country: Country, index: number) => (
        <div
            key={index}
            className="relative hover:scale-100 xl:hover:scale-105 lg:hover:scale-105 transition-custom lg:hover:shadow-large rounded-3xl overflow-hidden cursor-pointer"
            onClick={() => handleImageClick(country.name)}
        >
            <Image
                src={country.image}
                alt={`Scenic view of ${country.name}`}
                width={500}
                height={500}
                layout="responsive"
            />
            <span className="h-12 bg-custom-blur absolute bottom-0 w-full rounded-b-[29px] lg:rounded-b-3xl xl:rounded-b-3xl text-center text-gray-300 py-2 pb-3 animate__animated animate__fadeInUp text-2xl lg:text-lg">
                {country.name}
            </span>
        </div>
    );

    const items = countries.map((country, index) => (
        <div key={index} className="p-2">
            {renderCountryCard(country, index)}
        </div>
    ));

    const responsive = {
        0: { items: 1 },
        600: { items: 3 },
        1024: { items: 3 },
    };

    return (
        <div className="py-20 flex flex-col justify-center items-center">
            <div className="lg:mb-28 xl:mb-28 mb-10 text-center flex justify-center flex-col items-center">
                <div className="text-[#3A3A3A] font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                    Loan for your
                    <div className="text-gradient ml-2 lg:inline xl:inline md:inline">Dream Destination</div>
                </div>
                <p className="lg:text-xl mt-6 text-base">
                    You can choose from top countries for your dream
                </p>
            </div>
            <div className="block lg:hidden w-full px-4">
                <AliceCarousel
                    items={items}
                    responsive={responsive}
                    autoPlay={true}
                    autoPlayInterval={2000}
                    infinite={true}
                    disableDotsControls={false}
                    disableButtonsControls={true}
                />
            </div>

            <div className="hidden lg:grid grid-cols-4 gap-6 px-6 md:px-10 lg:px-20">
                {countries.map((country, index) => renderCountryCard(country, index))}
            </div>

            {/* Claim Form Dialog */}
            <ClaimFormCountry
                country={selectedCountry || ''}
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize="Country Explore"
                leadBySource={selectedCountry || ''}
                onClickName={`Home page-${selectedCountry}` || ''}
            />
        </div>
    );
}
