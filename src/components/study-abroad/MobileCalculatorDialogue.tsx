import React, { useState } from "react";
import { countryImage, currenciesList } from "./constant";
import { MenuItem, Select } from "@mui/material";
import Image from "next/image";
import ShareDialogueBox from "./ShareDialogue";
import shareIcon from "../../../public/coast-of-living/share-icon.svg";
import { useConvertCurrencyQuery } from "@/store/api/toolsApi";

interface MobileCalculatorDialogueProps {
  costData: any;
  step: any;
}

const MobileCalculatorDialogue: React.FC<MobileCalculatorDialogueProps> = ({
  costData,
  step = 0,
}) => {
  const [selectedCountryCode, setSelectedCountryCode] = useState<string>("INR");
  const [dialogueState, setDialogueState] = useState(false);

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
          className={`fixed bottom-0 left-0 w-full bg-white z-10
          flex flex-col items-center
          lg:hidden // Only visible on mobile and tablet`}
          style={{ maxWidth: "100%", padding: "16px", boxShadow: "0px -2px 10px rgba(0,0,0,0.1)" }}
        >
          <div className="flex">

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
                : (convertedValue?.convertedAmount || 'NaN') +
                " " +
                currenciesList.find(
                  (currency) => currency.code === selectedCountryCode
                )?.symbol}
            </span>
          </div>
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

export default MobileCalculatorDialogue;
