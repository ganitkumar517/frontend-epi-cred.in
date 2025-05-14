'use client'

import React from 'react';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import Link from 'next/link';

export default function CountriesHealth() {
    interface Country {
        image: string;
        name: string;
    }

    // Country route mapping
    const countryRoutes: { [key: string]: string } = {
        'Australia': 'https://epicred.in/services/abroad-education-loan/student-loan-australia',
        'Canada': 'https://epicred.in/services/abroad-education-loan/student-loan-canada',
        'France': 'https://epicred.in/services/abroad-education-loan/student-loan-france',
        'Germany': 'https://epicred.in/services/abroad-education-loan/student-loan-germany',
        'Ireland': 'https://epicred.in/services/abroad-education-loan/education-loan-for-ireland',
        'United kingdom': 'https://epicred.in/services/abroad-education-loan/student-loan-uk',
        'United States': 'https://epicred.in/services/abroad-education-loan/us-student-loans',
        'New Zealand': 'https://epicred.in/services/abroad-education-loan/education-loan-new-zealand'
    };

    const countries = [
        {
            "name": "Australia",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410768/country-image/hbp8utu4ijevgm9qxdj4.svg"
        },
        {
            "name": "Canada",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410770/country-image/bffw36jm3uc2g7zqgewu.svg"
        },
        {
            "name": "France",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410768/country-image/jimx9jnqrv9xw7qirbee.svg"
        },
        {
            "name": "Germany",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410771/country-image/llly8scgyogl2tvdkfs9.svg"
        },
        {
            "name": "Ireland",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410769/country-image/ws4lq8qtmfeha5hpaikg.svg"
        },
        {
            "name": "New Zealand",
            "image": "/country-image/New-zealand.svg"
        },
        {
            "name": "United kingdom",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410768/country-image/spnjnw19uvqdomcmjj3x.svg"
        },
        {
            "name": "United States",
            "image": "https://res.cloudinary.com/dydvnnl6r/image/upload/v1731410769/country-image/jzm7ygh3tdmhdcjw7i7s.svg"
        }
    ]

    const renderCountryCard = (country: Country, index: number) => (
        <Link
            href={countryRoutes[country.name] || '/'}
            key={index}
            className="relative hover:scale-100 xl:hover:scale-105 lg:hover:scale-105 transition-custom lg:hover:shadow-large rounded-3xl overflow-hidden cursor-pointer"
        >
            <Image
                src={country.image}
                alt={`Education loan for ${country.name}`}
                width={500}
                height={500}
                
            />
            <span className="h-12 bg-custom-blur absolute bottom-0 w-full rounded-b-[29px] lg:rounded-b-3xl xl:rounded-b-3xl text-center text-gray-300 py-2 pb-3 animate__animated animate__fadeInUp text-2xl lg:text-lg">
                {country.name}
            </span>
        </Link>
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
            <div className=" text-center flex justify-center flex-col items-center">
                <h2 className=" font-bold lg:text-4xl xl:text-4xl md:text-4xl text-2xl relative">
                Countries Requiring Mandatory  
                    <h2 className="text-gradient ml-2 lg:inline xl:inline md:inline">Health Insurance</h2>
                </h2>
            </div>
             <p className='lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 py-16 font-light'>It is important to note that some countries mandate health insurance coverage for international students. If you want to study in any of the listed countries make sure to opt for a health insurance plan beforehand:</p>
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
            <p className='lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 py-16 font-light'>Talk to our experts at EpiCred today and let us structure a comprehensive health insurance plan for a stress-free education experience abroad.  </p>
        </div>
    );
}