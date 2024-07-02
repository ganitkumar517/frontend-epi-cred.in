import React, { useState } from "react";
import Image from "../../../node_modules/next/image";

// image imports
import entertainmentImage from "../../../public/coast-of-living/Miscellaneous/entertainmentImage.svg";
import clothingImage from "../../../public/coast-of-living/Miscellaneous/clothingImage.svg";
import mobInternetImage from "../../../public/coast-of-living/Miscellaneous/mobInternetImage.svg";
import fitnessImage from "../../../public/coast-of-living/Miscellaneous/fitnessImage.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// Array for options of miscallenios services
const categoryOptions = [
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
const frequencyOptions = ["Never", "Rarely", "Sometimes", "Often"];

// Interface for Miscellaneoustab component
interface MiscellaneousTabProps {
  setPayload: (payload: any) => void;
  costData: { data: number } | null;
}

// Type for the selections state
interface Selection {
  entertainment: string;
  clothing: string;
  mobileInternetPlan: string;
  fitness: string;
  [key: string]: string;
}

const MiscellaneousTab: React.FC<MiscellaneousTabProps> = ({ setPayload, costData }) => {
  // State management of selected option and sub options for miscellaneous services
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedFrequency, setSelectedFrequency] = useState<string | null>(
    null
  );
  const [selections, setSelections] = useState<Selection>({
    entertainment: "never",
    clothing: "never",
    mobileInternetPlan: "never",
    fitness: "never",
  });
  // Function for click handlers on every sub option
  const handleFrequencyClick = (value: string, frequency: string) => {
    const updatedSelections: Selection = { ...selections, [value]: frequency };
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
            What would be your regular modes of commute to your University?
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
                      className={`cursor-pointer text-center p-2 rounded-lg border ${selections[option.value] === frequency
                        ? "border-[#2B2B2B] border-2"
                        : "border-gray-400"
                        }`}
                    >
                      {frequency}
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
