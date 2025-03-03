import React, { useState } from "react";
import { countryImage, currenciesList } from "./constant";
import { MenuItem, Select, Button } from "@mui/material";
import Image from "next/image";
import ShareDialogueBox from "./ShareDialogue";
import shareIcon from "../../../public/coast-of-living/share-icon.svg";
import { useConvertCurrencyQuery } from "@/store/api/toolsApi";
import ArrowRightIcon from "@mui/icons-material/ArrowForward";
import ArrowLeftIcon from "@mui/icons-material/ArrowBack";


interface MobileCalculatorDialogueProps {
  costData: any;
  step: any;
  handleBack: any;
  handleNext: any;
  steps: any;
  activeStep: any;
  isDisabled: boolean;

}

const MobileCalculatorDialogue: React.FC<MobileCalculatorDialogueProps> = ({
  isDisabled,
  costData,
  step = 0,
  handleBack,
  handleNext,
  steps,
  activeStep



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
          className={`fixed bottom-0 left-0 w-full  z-10 bg-blue-50
          flex flex-col items-center
          lg:hidden `}
          style={{ maxWidth: "100%", padding: "16px", boxShadow: "0px 4px 32px 0px #4479CE40", }}
        >
          <div className="flex sm:gap-9 gap-3">

            <div className="flex xs:p-2 p-6 rounded-lg items-center h-[55px]  text-start  sm:gap-4 gap-2 bg-[#E6E6E6] text-[#3A3A3A]">
              <img
                src={costData?.flagURL || "https://flagsapi.com/IN/flat/24.png"}
                alt=" Icon"
                width={28}
                height={28}

              />
              {/* <span className="sm:text-lg text-sm">{costData?.countryName}</span> */}
              <div className="  sm:pt-1 pr-2">
                <span className="font-bold sm:text-lg text-sm whitespace-nowrap">
                  {costData?.symbol || "$"}  {costData?.totalCost || "0"}
                </span>
              </div>
            </div>



            <div className="flex sm:p-2  p-1 h-[55px] text-start bg-[#E6E6E6] rounded-10">
              <label id="country-code-label" className='hidden'>Country Code</label>
              <Select
                labelId="country-code-label"
                id="outlined-select-currency"
                value={selectedCountryCode}
                onChange={(e) => setSelectedCountryCode(e.target.value)}
                className="text-sm sm:text-xs"
                variant="outlined"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: "10px",
                  // Add padding for better alignment
                  "@media (max-width: 640px)": {
                    fontSize: "12px", // Smaller text for mobile
                  },
                  "@media (min-width: 641px)": {
                    fontSize: "14px", // Larger text for tablet
                  },
                }}
                renderValue={(value) => {
                  const selectedCurrency = currenciesList.find(currency => currency.code === value);
                  return (
                    <div className="flex items-center">
                      {selectedCurrency && (
                        <img
                          src={countryImage(selectedCurrency.code.substring(0, 2).toUpperCase())}
                          alt={`${selectedCurrency.name} flag`}
                          style={{ marginRight: "10px", width: "24px", height: "24px" }}
                        />
                      )}
                    </div>
                  );
                }}
              >
                {currenciesList.map(renderMenuItem)}
              </Select>

              <div className=" px-3   whitespace-nowrap pt-2">
                <span className="font-bold sm:text-lg text-sm">
                  {isLoadingConversion || isFetching
                    ? "Loading..."
                    : (convertedValue?.convertedAmount || '0') +
                    " " +
                    currenciesList.find(
                      (currency) => currency.code === selectedCountryCode
                    )?.symbol}
                </span>
              </div>
            </div>
          </div>

          <footer className="text-xs text-gray-600 sm:mt-2">
            *Currency conversions may vary
          </footer>

          <div className="flex justify-between gap-5 py-1">
            <button
              color="inherit"
              onClick={handleBack}

              className={`border border-gradient py-1 px-5 rounded-10  ${activeStep === 0 ? "hidden" : ""}`}
            >
              <div ><ArrowLeftIcon className="text-gradient text-gradient" /></div>
            </button>
            <Button
              disabled={isDisabled}
              variant="contained"
              color="primary"
              onClick={handleNext}
              className={`${isDisabled ? "bg-slate-300 cursor-not-allowed" : 'shin bg-custom-effect cursor-pointer'}  rounded-10 flex items-center gap-2 py-2 px-5`}
            >
              {activeStep === (steps && steps.length ? steps.length - 1 : 0)
                ? "Apply For Loan "
                : "Next"}
              <ArrowRightIcon />
            </Button>
          </div>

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
