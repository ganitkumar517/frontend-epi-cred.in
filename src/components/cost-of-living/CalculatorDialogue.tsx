import React, { useState } from "react";
import { countryImage, currenciesList } from "./constant";
import { MenuItem, Select } from "@mui/material";
import Image from "next/image";
import ShareDialogueBox from "./ShareDialogue";

import shareIcon from "../../../public/coast-of-living/share-icon.svg";
import { useConvertCurrencyQuery } from "@/store/api/toolsApi";

interface CalculatorDialogueProps {
  customStyle?: string;
  costData: any;
  step: any;
}

const CalculatorDialogue: React.FC<CalculatorDialogueProps> = ({
  customStyle,
  costData,
  step = 0,
}) => {
  // default values on the basis on country chosen on previous page
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>("INR");
  const [dialogueState, setDialogueState] = useState<Boolean>(false);

  const {
    data: convertedValue,
    isLoading: isLoadingConversion,
    isFetching,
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
    <MenuItem key={currency.code} value={currency.code} className="flex">
      <img
        src={countryImage(currency.code.substring(0, 2).toUpperCase())}
        alt={`${currency.name} flag`}
        style={{ marginRight: "10px", width: "24px", height: "24px" }}
      />
      {currency.country}
    </MenuItem>
  );

  const shareClickHandler = () => {
    setDialogueState(true);
  };

  return (
    <>
      {dialogueState ? (
        <ShareDialogueBox open={dialogueState} onClose={setDialogueState} />
      ) : (
        <div
          className={`lg:w-[240px] p-4 rounded-[12px] shadow-md border-gradient border-2  font-montserrat ${customStyle} lg:absolute  xl:right-7  lg:right-3 lg:top-[100%] hidden lg:block`}
        >
          <h3 className="text-md font-semibold mb-4 text-[#3A3A3A]">
            Monthly Total
          </h3>
          {/* Country Name and Currency Value Field */}
          <div className="flex p-4 rounded-lg items-center mb-4 bg-[#E6E6E6] text-[#3A3A3A]">
            <img
              src={costData?.flagURL}
              alt="Currency Icon"
              width={24}
              height={24}
            />
            <span className="ml-4">{costData?.countryName}</span>
          </div>
          <div className="text-left mb-4">
            <span className="font-bold text-lg">
              {costData?.totalCost} {costData?.symbol}
            </span>
          </div>

          <hr className="my-8 mx-2 border-gray-800" />

          {/* Country Dropdown and Currency Value Field */}

          <div className="w-full text-start bg-[#E6E6E6] rounded-10">
            <Select
              id="outlined-select-currency"
              value={selectedCountryCode}
              onChange={(e) => setSelectedCountryCode(e.target.value)}
              fullWidth
              variant="outlined"
              sx={{
                outline: "none",
                borderRadius: "10px",
              }}
            >
              {currenciesList.map(renderMenuItem)}
            </Select>
          </div>
          <div className="text-left mb-4 mt-4">
            <span className="font-bold text-lg">
              {isLoadingConversion || isFetching
                ? "Loading..."
                : (convertedValue?.convertedAmount || costData?.totalCost) +
                "0 " +
                currenciesList.find(
                  (currency) => currency.code === selectedCountryCode
                )?.symbol}
            </span>
          </div>

          <footer className="text-xs text-gray-500 mt-4">
            *Currency conversions may vary
          </footer>
          {step == 6 ? (
            <div className="p-5 flex justify-center">
              <button
                className="flex align-center justify-center p-3 pr-8 rounded-lg btn-grad text-white"
                onClick={shareClickHandler}
              >
                {" "}
                <Image src={shareIcon} alt="share icon" className="mx-3" />
                Share
              </button>
            </div>
          ) : (
            ""
          )}
        </div>
      )}
    </>
  );
};

export default CalculatorDialogue;
