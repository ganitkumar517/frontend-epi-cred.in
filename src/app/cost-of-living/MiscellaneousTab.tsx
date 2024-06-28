import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";

// image imports
import entertainmentImage from "../../../public/coast-of-living/Miscellaneous/entertainmentImage.svg";
import clothingImage from "../../../public/coast-of-living/Miscellaneous/clothingImage.svg";
import mobInternetImage from "../../../public/coast-of-living/Miscellaneous/mobInternetImage.svg";
import fitnessImage from "../../../public/coast-of-living/Miscellaneous/fitnessImage.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// Define types for transportation options and selections
interface MiscellaneousOption {
  label: string;
  image: StaticImageData;
  value: string;
}

interface Selections {
  [key: string]: string;
}

// Array for options of miscallenios services
const categoryOptions : MiscellaneousOption[] = [
  { label: "Entertainment", image: entertainmentImage, value: "entertainment" },
  { label: "Clothing", image: clothingImage, value: "clothing" },
  {
    label: "Mobile plans / Internet",
    image: mobInternetImage,
    value: "mobileInternetPlan",
  },
  { label: "Fitness", image: fitnessImage, value: "fitness" },
];

// Array for sub options in each option
const frequencyOptions = ["never", "rarely", "sometimes", "often"];

// Function to capitalize the first letter of a frequencies in display
const capitalizeFirstLetter = (string: string) =>
  string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();

const MiscellaneousTab: React.FC<{
  setPayload: React.Dispatch<React.SetStateAction<any>>;
  costData: any;
}> = ({ setPayload, costData }) => {
  // State management of selected option and sub options for miscellaneous services
  const [selections, setSelections] = useState<Selections>({
    entertainment: "never",
    clothing: "never",
    mobileInternetPlan: "never",
    fitness: "never",
  });

  // Function for click handlers on every sub option to fire payload
  const handleFrequencyClick = (value: string, frequency: string) => {
    const updatedSelections: Selections = { ...selections, [value]: frequency };
    setSelections(updatedSelections);

    setPayload((prev: any) => ({
      ...prev,
      miscellaneous: updatedSelections,
    }));
  };

  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Miscellaneous</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />
        <div className="flex flex-col gap-6 max-w-[1000px]">
          <p className="font-bold text-xl">
            What will be expense ranges in these categories?
          </p>
          <div className="grid grid-cols-2 gap-4">
            {categoryOptions.map((option, index) => (
              <div key={index} className="p-4 rounded-lg">
                <Image
                  src={option.image}
                  alt={`image-${option.label.toLowerCase()}`}
                  className="w-full h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-normal leading-[30px] text-center mb-2">
                  {option.label}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {frequencyOptions.map((frequency, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        handleFrequencyClick(option.value, frequency)
                      }
                      className={`cursor-pointer ${
                        selections[option.value] === frequency
                          ? "border-[#2B2B2B] border-2"
                          : "border-gray-400 border"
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
