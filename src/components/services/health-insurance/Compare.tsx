import React , {useState} from 'react'
import insuranceData from '../../../constants/healthInsurance'
import InsuranceComparisonTable from './InsuranceComparisonTable';

const Compare = () => {
    const [selectedCountry, setSelectedCountry] = useState(insuranceData[0]);
    
    const handleCountryChange = (event: { target: { value: any; }; }) => {
        const selectedCountryName = event.target.value;
        const countryData = insuranceData.find(country => country.countryName === selectedCountryName);
        setSelectedCountry(countryData);
      };

    return (
        <div className='flex flex-col justify-center items-center'>
            
            <form className="py-4">
                    <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Select Country</label>
                    <select onChange={handleCountryChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[1024px] h-[50px] outline-none px-3">
                    {insuranceData.map(country => (
            <option key={country.countryName} value={country.countryName}>
              {country.countryName}
            </option>
          ))}
                    </select>
                </form>
            

            <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>Compare and Get the Best Insurance Plans for :<span className='text-gradient'>  {selectedCountry.countryName}</span> </h1>
            <p className='text-xl text-[#3A3A3A] px-36'> {selectedCountry.about}</p>
            <div className=" flex flex-col justify-end text-left items-end">

                <p className='text-xl text-[#3A3A3A] font-bold pt-6 pr-12'>Insurance Providers – {selectedCountry.insuranceProvider}</p>
            </div>

            <InsuranceComparisonTable selectedCountry={selectedCountry} />
            
               

        </div>
    )
}

export default Compare
