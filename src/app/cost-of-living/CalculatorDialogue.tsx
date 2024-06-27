import React, { useState } from "react";
import { countryImage, currenciesList } from './constant'
import { useConvertCurrencyQuery } from "../store/Api";
import { MenuItem, Select } from "@mui/material";

interface CalculatorDialogueProps {
  customStyle?: string;
  costData: any;
}

const CalculatorDialogue: React.FC<CalculatorDialogueProps> = ({
  customStyle,
  costData,
}) => {

  // default values on the basis on country chosen on previous page
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(
    "INR"
  );

  const {
    data: convertedValue,
    isLoading: isLoadingConversion,
    isFetching
  } = useConvertCurrencyQuery(
    {
      from: costData?.currencyCode,
      to: selectedCountryCode,
      amount: costData?.totalCost,
    },
    {
      skip:
        !costData?.currencyCode || !selectedCountryCode || !costData?.totalCost,
    }
  );

  const renderMenuItem = (currency: any) => (
    <MenuItem key={currency.code} value={currency.code} className='flex'>
      <img
        src={countryImage(currency.code.substring(0, 2).toUpperCase())}
        alt={`${currency.name} flag`}
        style={{ marginRight: "10px", width: "24px", height: "24px" }}
      />
      {currency.country}
    </MenuItem>
  );
  return (
    <div
      className={`w-[240px] p-4 rounded-[12px] shadow-md border-[#E34731] border-2 font-montserrat ${customStyle} absolute right-14 top-[93%]`}
    >
      <h3 className="text-md font-light mb-4 text-[#3A3A3A]">Monthly Total</h3>

      {/* Country Name and Currency Value Field */}
      <div className="flex p-2 rounded-lg items-center mb-4 bg-[#E6E6E6] text-[#3A3A3A]">
        <img src={countryImage(costData?.currencyCode.substring(0, 2).toUpperCase())} alt="Currency Icon" width={24} height={24} />
        <span className="ml-4">{costData?.countryName}</span>
      </div>
      <div className="text-left mb-4">
        <span className="font-bold text-lg">
          {costData?.totalCost} {costData?.symbol}
        </span>
      </div>

      <hr className="my-8 mx-2 border-gray-800" />

      {/* Country Dropdown and Currency Value Field */}

      <div className='w-full text-start'>
        <Select
          id="outlined-select-currency"
          value={selectedCountryCode}
          onChange={(e) => setSelectedCountryCode(e.target.value)}
          fullWidth
          variant="outlined"
          sx={{ border: 'solid red 1px', outline: 'none', borderRadius: '10px' }}
        >
          {currenciesList.map(renderMenuItem)}
        </Select>
      </div>
      <div className="text-left mb-4 mt-4">
        <span className="font-bold text-lg">
          {isLoadingConversion || isFetching
            ? "Loading..."
            : (convertedValue?.convertedAmount || costData?.totalCost) +
            " " +
            (currenciesList.find(currency => currency.code === selectedCountryCode)?.symbol)}
        </span>
      </div>

      <footer className="text-xs text-gray-500 mt-4">
        *Currency conversions may vary
      </footer>
    </div>
  );
};

export default CalculatorDialogue;
