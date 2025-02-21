import Image from 'next/image';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const ClaimFormCountry = dynamic(() => import('../common/ClaimFormCountry'));

export default function Country() {
    const [seeMore, setSeeMore] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState('');

    const handleCountryClick = (country: React.SetStateAction<string>) => {
        setSelectedCountry(country);
        setIsDialogOpen(true);
    };

    const handleFormClose = () => {
        setIsDialogOpen(false);
    };

    const countries = [
        { name: 'USA', image: '/explore-more/country/usa.svg' },
        { name: 'Canada', image: '/explore-more/country/canada.svg' },
        { name: 'UK', image: '/explore-more/country/uk.svg' },
        { name: 'Australia', image: '/explore-more/country/australia.svg' },
        { name: 'Ireland', image: '/explore-more/country/ireland.svg' },
        { name: 'Germany', image: '/explore-more/country/germany.svg' }
    ];

    const moreCountries = [
        { name: 'France', image: '/explore-more/country/france.svg' },
        { name: 'Japan', image: '/explore-more/country/japan.svg' }
    ];

    return (
        <div className='lg:py-16 py-10 lg:px-20 px-4 flex flex-col gap-16'>
            <div className='md:text-4xl text-xl font-bold text-center'>
                Get an Education Loan for Your <span className='text-gradient'>Preferred Country</span>
            </div>
            <div className='grid grid-cols-3 xl:gap-16 gap-6 xl:grid-cols-6 items-center justify-between'>
                {countries.map((country, index) => (
                    <div key={index} className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[186px] md:px-16 px-7 gap-1 text-[10px] md:text-xl cursor-pointer' onClick={() => handleCountryClick(country.name)}>
                        <Image src={country.image} alt={`${country.name}-flag`} width={64} priority height={48} />
                        {country.name}
                    </div>
                ))}
            </div>
            {seeMore && (
                <div className='grid grid-cols-3 xl:gap-16 gap-6 xl:grid-cols-6 items-center justify-between -mt-10'>
                    {moreCountries.map((country, index) => (
                        <div key={index} className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[186px] md:px-16 px-7 gap-1 text-[10px] md:text-xl cursor-pointer' onClick={() => handleCountryClick(country.name)}>
                            <Image src={country.image} alt={`${country.name}-flag`} priority width={64} height={48} />
                            {country.name}
                        </div>
                    ))}
                </div>
            )}
            {!seeMore && (
                <p className='text-end text-sm md:text-base -mt-10 md:mr-4 lg:mr-10 mr-0 xl:mr-0 hover:text-blue-600 cursor-pointer hover:underline' onClick={() => setSeeMore(true)}>and more....</p>
            )}
            <ClaimFormCountry
                country={(selectedCountry === 'UK' ? 'United kingdom' : selectedCountry === 'USA' ? 'United States' : selectedCountry) || ''}
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Country Explore'
                leadBySource={selectedCountry}
            />
        </div>
    );
}
