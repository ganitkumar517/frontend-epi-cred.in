import React, { useState } from 'react';
import travelinsuranceData from '../../../constants/travelInsurance';
import InsuranceComparisonTable from './InsuranceComparisonTable';
import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';

const Compare = () => {
    const [selectedCountry, setSelectedCountry] = useState(travelinsuranceData[0]);

    const handleCountryChange = (event: { target: { value: any } }) => {
        const selectedCountryName = event.target.value;
        const countryData = travelinsuranceData.find(country => country.countryName === selectedCountryName);
        if (countryData) {
            setSelectedCountry(countryData);
        }
    };

    return (
        <div className='flex flex-col justify-center items-center px-36'>
            <form className="py-4">
                <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Select Country</label>
                <Select
                    labelId="select-country-label"
                    id="select-country"
                    value={selectedCountry.countryName}
                    onChange={handleCountryChange}
                    className="w-[1024px] h-[50px] !rounded-lg "
                >
                    {travelinsuranceData.map(country => (
                        <MenuItem key={country.countryName} value={country.countryName}>
                            {country.countryName}
                        </MenuItem>
                    ))}
                </Select>
            </form>

            <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>
                Compare and Get the Best Insurance Plans for:
                <span className='text-gradient'> {selectedCountry.countryName}</span>
            </h1>
            <p className='text-xl text-[#3A3A3A] text-justify max-w-[1024px]'>
                {selectedCountry.about}
            </p>
            <div className="flex flex-col justify-end text-left items-end">
                <p className='text-xl text-[#3A3A3A] font-bold pt-6 pr-12'>
                    Insurance Providers – {selectedCountry.insuranceProvider}
                </p>
            </div>

            <InsuranceComparisonTable selectedCountry={selectedCountry} />
        </div>
    );
};

export default Compare;
