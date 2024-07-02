import React, { useState } from "react";
import Image, {StaticImageData} from "next/image";

// image imports
import walkingImage from "../../../public/coast-of-living/TransportationTab/walkingImage.svg";
import bycycleImage from "../../../public/coast-of-living/TransportationTab/bycycleImage.svg";
import publicTransportImage from "../../../public/coast-of-living/TransportationTab/publicTransitImage.svg";
import uberTaxiImage from "../../../public/coast-of-living/TransportationTab/uberTaxiImage.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// Define types
interface TransportationOption {
  label: string;
  image: StaticImageData;
  value: string;
}

// Array for options of transportations
const transportationOptions: TransportationOption[] = [
  { label: "Walking", image: walkingImage, value: "walking" },
  { label: "Bicycling", image: bycycleImage, value: "bicycle" },
  {
    label: "Public Transportation",
    image: publicTransportImage,
    value: "publicTransport",
  },
  {
    label: "Uber / Taxi services",
    image: uberTaxiImage,
    value: "uberTaxiServices",
  },
];

type Frequency = "Never" | "Rarely" | "Sometimes" | "Often" | "never" | "rarely" | "sometimes" | "often";

// Array for sub options in each option
const frequencyOptions: Frequency[] = ["Never", "Rarely", "Sometimes", "Often"];

interface Selection {
  walking: Frequency;
  bicycle: Frequency;
  publicTransport: Frequency;
  uberTaxiServices: Frequency;
  [key: string]: string;
}

interface TransportationTabProps {
  setPayload: (payload: any) => void;
  costData: { data: number } | null;
}

const TransportationTab: React.FC<TransportationTabProps> = ({ setPayload, costData }) => {
  // State management of selected option and sub options for transportations
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedFrequency, setSelectedFrequency] = useState<string | null>(
    null
  );
  const [selections, setSelections] = useState<Selection>({
    walking: "never",
    bicycle: "never",
    publicTransport: "never",
    uberTaxiServices: "never",
  });

  // Function for click handlers on every sub option
  const handleFrequencyClick = (value: string, frequency: string) => {
    const updatedSelections: Selection = { ...selections, [value]: frequency };
    setSelections(updatedSelections);

    setPayload((prev: any) => ({
      ...prev,
      transportationType: updatedSelections,
    }));
  };

  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Transportation</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            What would be your regular modes of commute to your University?
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-[1000px]">
            {/* rendering every option for transportation here */}
            {transportationOptions.map((option, index) => (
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
                      className={`cursor-pointer ${selections[option.value] === frequency
                        ? "border-[#2B2B2B] border-2"
                        : "border-gray-400"
                        } text-center p-2 rounded-lg border border-gray-500`}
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

export default TransportationTab;
