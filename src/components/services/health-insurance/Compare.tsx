import React, { useState } from 'react';
import insuranceData from '../../../constants/healthInsurance';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import { Select, MenuItem } from '@mui/material';
import InsuranceCards from './InsuranceCards';

const Compare = () => {
    const [selectedCountry, setSelectedCountry] = useState(insuranceData[0]);

    const handleCountryChange = (event: { target: { value: any } }) => {
        const selectedCountryName = event.target.value;
        const countryData = insuranceData.find(country => country.countryName === selectedCountryName);
        if (countryData) {
            setSelectedCountry(countryData);
        }
    };

    return (
        <div className='flex flex-col justify-center items-center px-4 md:px-8 lg:px-16'>
            <div className='flex flex-col gap-6 lg:text-xl mxs:text-base text-sm lg:px-20 md:px-10 px-4 mt-16 font-light'>
            <p>Planning to move abroad to pursue your academic dream? Well then you must know about health insurance plans for international students. Health insurance for international students covers a wide range of services like in-hospital and out-hospital medical services. With a well-tailored health insurance plan, you do not need to worry about medical bills and can focus on your studies. </p>
            <p>Find out more about the details of health insurance plans for different countries. Take the first step towards a medically secured future today with EpiCred.</p>
            </div>

            <form className="py-4 w-full max-w-[1024px] mt-16">
                <label htmlFor="select-country" id="select-country-label" className="block mb-2 text-sm sm:text-base font-sarabun font-semibold text-[#02347D]">Select Country</label>
                <Select
                    labelId="select-country-label"
                    id="select-country"
                    value={selectedCountry.countryName}
                    onChange={handleCountryChange}
                    className="w-full h-[50px] !rounded-lg"
                    name="country"
                >
                    {insuranceData.map(country => (
                        <MenuItem key={country.countryName} value={country.countryName}>
                            {country.countryName}
                        </MenuItem>
                    ))}
                </Select>
            </form>

            <InsuranceCards selectedCountry={selectedCountry} />
        </div>
    );
};

export default Compare;
