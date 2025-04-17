import Image from 'next/image';
import React, { useState } from 'react';
import ClaimFormCountry from '../common/ClaimFormCountry';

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
        { name: 'USA', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217850/explore-more/country-flags/ufbtabq9kjivi6netgjd.svg' },
        { name: 'Canada', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217848/explore-more/country-flags/hoywbte0a0hqnaybml2m.svg' },
        { name: 'UK', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217850/explore-more/country-flags/zzvr2rrpddripw5sbte6.svg' },
        { name: 'Australia', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217848/explore-more/country-flags/h70wjdkkaijrrqypywtt.svg' },
        { name: 'Ireland', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217848/explore-more/country-flags/lgdcsa5tvr2lv8vm5mfe.svg' },
        { name: 'Germany', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217848/explore-more/country-flags/xh2yr6hasjhgvol3folp.svg' }
    ];

    const moreCountries = [
        { name: 'France', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217848/explore-more/country-flags/pmmqu7arw5khmeshzzis.svg' },
        { name: 'Japan', image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1740217848/explore-more/country-flags/kojgwabms8sd56bxopnu.svg' }
    ];
    return (
        <div className='lg:py-16 py-10 lg:px-20 px-4 flex flex-col gap-16'>
            <div className='md:text-4xl text-xl font-bold text-center'>
                Compare <span className='text-gradient'>15+ Lenders</span>
            </div>
            <div className='grid grid-cols-3 xl:gap-16 gap-6 xl:grid-cols-6 items-center justify-between'>
                {countries.map((country, index) => (
                    <div key={index} className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[186px] md:px-16 px-7 gap-1 text-[10px] md:text-xl cursor-pointer' onClick={() => handleCountryClick(country.name)}>
                        <Image src={country.image} alt={`${country.name}-flag`} width={64} height={48} />
                        {country.name}
                    </div>
                ))}
            </div>
            {seeMore && (
                <div className='grid grid-cols-3 xl:gap-16 gap-6 xl:grid-cols-6 items-center justify-between -mt-10'>
                    {moreCountries.map((country, index) => (
                        <div key={index} className='text-center md:mx-auto border border-[#3A3A3A] rounded-lg flex flex-col justify-center items-center md:py-6 py-3 w-auto md:w-[186px] md:px-16 px-7 gap-1 text-[10px] md:text-xl cursor-pointer' onClick={() => handleCountryClick(country.name)}>
                            <Image src={country.image} alt={`${country.name}-flag`} width={64} height={48} />
                            {country.name}
                        </div>
                    ))}
                </div>
            )}
            <p
                className='text-end text-sm md:text-base -mt-10 md:mr-4 lg:mr-10 mr-0 xl:mr-0 hover:text-blue-600 cursor-pointer hover:underline'
                onClick={() => setSeeMore(!seeMore)}
            >
                {seeMore ? 'See Less' : 'and more....'}
            </p>
            <ClaimFormCountry
                country={(selectedCountry === 'UK' ? 'United Kingdom' : selectedCountry === 'USA' ? 'United States' : selectedCountry) || ''}
                isShow={isDialogOpen}
                onClose={handleFormClose}
                prize='Country Explore'
                leadBySource={typeof window !== "undefined" ? window.location.href : selectedCountry}
                onClickName={`Education-loan-page-${selectedCountry}` || ''}
            />
        </div>
    );
}
