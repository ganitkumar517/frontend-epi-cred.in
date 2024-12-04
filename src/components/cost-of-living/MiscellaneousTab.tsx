import React, { useState, useEffect } from "react";
import Image from "next/image";

// image imports
const entertainmentImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863458/coast-of-living/Miscellaneous/oqnuridcwzmrpoucsegt.svg";
const clothingImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863460/coast-of-living/Miscellaneous/rhqnxu3orprxkgyo4rga.svg";
const mobInternetImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863460/coast-of-living/Miscellaneous/j0t7jcw4ov0jfy6oxjh1.svg";
const fitnessImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863467/coast-of-living/Miscellaneous/lqrxt2m76hqaj9yfdjfx.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// icons import
import entertainmentIcon from "../../../public/coast-of-living/Miscellaneous/heroicons_tv.svg";
import clothingIcon from "../../../public/coast-of-living/Miscellaneous/mdi_shopping-outline.svg";
import mobilePlanIcon from "../../../public/coast-of-living/Miscellaneous/streamline_cellular-network-5g.svg";
import fitnessIcon from "../../../public/coast-of-living/Miscellaneous/iconoir_gym.svg";
import MobileCalculatorDialogue from "./MobileCalculatorDialogue";


// Define types for transportation options and selections
interface MiscellaneousOption {
  label: string;
  image: string;
  value: string;
  icon: string
}

interface Selections {
  [key: string]: string;
}

// Array for options of miscallenios services
const categoryOptions: MiscellaneousOption[] = [
  { label: "Entertainment", image: entertainmentImage, value: "entertainment", icon: entertainmentIcon },
  { label: "Clothing", image: clothingImage, value: "clothing", icon: clothingIcon },
  {
    label: "Mobile plans / Internet",
    image: mobInternetImage,
    value: "mobileInternetPlan",
    icon: mobilePlanIcon
  },
  { label: "Fitness", image: fitnessImage, value: "fitness", icon: fitnessIcon },
];

// Array for sub options in each option
const frequencyOptions = ["never", "rarely", "sometimes", "often"];

// Function to capitalize the first letter of a frequencies in display
const capitalizeFirstLetter = (string: string) =>
  string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();

const MiscellaneousTab: React.FC<{
  setPayload: React.Dispatch<React.SetStateAction<any>>;
  costData: any;
  payload: { miscellaneous: Selections };
}> = ({ setPayload, costData, payload }) => {
  // State management of selected option and sub options for miscellaneous services
  const [selections, setSelections] = useState<Selections>(
    payload?.miscellaneous || {
      entertainment: "never",
      clothing: "never",
      mobileInternetPlan: "never",
      fitness: "never",
    });

  useEffect(() => {
    setPayload((prev: any) => ({
      ...prev,
      miscellaneous: selections,
    }));
  }, [selections]);

  // Function for click handlers on every sub option to fire payload
  const handleFrequencyClick = (value: string, frequency: string) => {
    const updatedSelections: Selections = { ...selections, [value]: frequency };
    setSelections(updatedSelections);

  };

  return (
    <div className="font-montserrat">
      <h5 className="sm:text-3xl text-xl font-bold sm:mb-12 mb-6">Miscellaneous</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />

        <div className="flex flex-col gap-6 lg:max-w-[1000px]">
          <p className="font-bold sm:text-xl space-y-6 sm:space-y-0 text-[#02347D]">
            What will be expense ranges in these categories?
          </p>
          <div className="md:grid md:grid-cols-2 gap-4">
            {categoryOptions.map((option, index) => (
              <div key={index} className="lg:p-10 rounded-lg">
                <Image
                  src={option.image}
                  alt={`image-${option.label.toLowerCase()}`}
                  height={208}
                  width={208}
                  className="w-full sm:h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-semibold leading-[30px] mb-3 align-middle flex text-[#02347D]">
                  {option.label}{" "}
                  <Image
                    className="ml-3"
                    src={option.icon}
                    alt={option.label}
                  />
                </p>
                <div className="grid grid-cols-2 gap-2 text-[#4479CE]">
                  {frequencyOptions.map((frequency, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        handleFrequencyClick(option.value, frequency)
                      }
                      className={`cursor-pointer ${selections[option.value] === frequency
                        ? "border-gradient border-2"
                        : "border-[e6e6e6] border"
                        } text-center p-2 rounded-lg`}
                    >
                      {capitalizeFirstLetter(frequency)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default MiscellaneousTab;
