import React, { useState, useEffect } from "react";
import Image from "next/image";
import currencyIcon from "../../../public/country-image/Australia.svg";
import textfieldIcon from "../../../public/country-image/Australia.svg";

import { useGetCountryQuery, useConvertCurrencyQuery } from "../store/Api";

interface CalculatorDialogueProps {
  customStyle?: string;
  costData: any;
}

const CalculatorDialogue: React.FC<CalculatorDialogueProps> = ({
  customStyle,
  costData,
}) => {
  const { data: countries = [], isLoading: isLoadingCountries } =
    useGetCountryQuery({});

  // default values on the basis on country chosen on previous page
  const [selectedCountry, setSelectedCountry] = useState<string>(
    costData?.countryName
  );
  const [selectedCountrySymbol, setSelectedCountrySymbol] = useState<string>(
    costData?.symbol
  );
  const [selectedCountryImage, setSelectedCountryImage] = useState<string>(
    costData?.flagURL
  );
  const [convertedCost, setConvertedCost] = useState<number>(
    costData?.totalCost
  );
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>(
    costData?.currencyCode
  );

  const {
    data: convertedValue,
    isLoading: isLoadingConversion,
    refetch,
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

  useEffect(() => {
    if (convertedValue !== undefined) {
      setConvertedCost(convertedValue);
    }
  }, [convertedValue]);

  const handleCountryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newSelectedCountry = event.target.value;
    setSelectedCountry(newSelectedCountry);
    const selectedCountryData = countries.find(
      (country) => country.name === newSelectedCountry
    );
    if (selectedCountryData) {
      setSelectedCountrySymbol(selectedCountryData.currencySymbol);
      setSelectedCountryImage(selectedCountryData.flag);
      setSelectedCountryCode(selectedCountryData.code);
      setConvertedCost(costData?.totalCost || 0);
      refetch();
    }
  };

  return (
    <div
      className={`w-[240px] p-4 rounded-[12px] shadow-md border-[#E34731] border-2 font-montserrat ${customStyle} absolute right-14 top-[93%]`}
    >
      <h3 className="text-md font-light mb-4 text-[#3A3A3A]">Monthly Total</h3>

      {/* Country Name and Currency Value Field */}
      <div className="flex p-2 rounded-lg items-center mb-4 bg-[#E6E6E6] text-[#3A3A3A]">
        <Image src={textfieldIcon} alt="Currency Icon" width={30} height={20} />
        <span className="ml-4">{costData?.countryName}</span>
      </div>
      <div className="text-left mb-4">
        <span className="font-bold text-lg">
          {costData?.totalCost} {costData?.symbol}
        </span>
      </div>

      <hr className="my-8 mx-2 border-gray-800" />

      {/* Country Dropdown and Currency Value Field */}
      <div className="flex p-2 rounded-lg items-center mb-4 bg-[#E6E6E6]">
        <Image
          src={textfieldIcon}
          alt="Textfield Icon"
          width={30}
          height={20}
        />
        <select
          className="ml-2 border rounded-md w-full bg-[#E6E6E6] text-[#3A3A3A] cursor-pointer outline-none"
          onChange={handleCountryChange}
        >
          <option value={costData?.currencyCode} selected>
            {costData?.countryName}
          </option>
          {isLoadingCountries ? (
            <option>Loading...</option>
          ) : (
            countries?.map((country) => (
              <option key={country.name} value={country.code}>
                {country.name}
              </option>
            ))
          )}
        </select>
      </div>
      <div className="text-left mb-4">
        <span className="font-bold text-lg">
          {isLoadingConversion
            ? "Loading..."
            : (convertedCost || costData?.totalCost) +
              " " +
              (selectedCountrySymbol || costData?.symbol)}
        </span>
      </div>

      <footer className="text-xs text-gray-500 mt-4">
        *Currency conversions may vary
      </footer>
    </div>
  );
};

export default CalculatorDialogue;
