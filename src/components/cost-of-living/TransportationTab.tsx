import React, { useState, useEffect } from "react";
import Image from "next/image";

// image imports
const walkingImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863449/coast-of-living/TransportationTab/djkqk5dbh4nohgwamaoq.svg";
const bycycleImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863456/coast-of-living/TransportationTab/f0ixpdfexmpdadilxnda.svg";
const publicTransportImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863460/coast-of-living/TransportationTab/gjuo567nljjv0yhsghiq.svg";
const uberTaxiImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863459/coast-of-living/TransportationTab/r9sg4qm9cf84csa90f9t.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// icon imports
import walkIcon from "../../../public/coast-of-living/TransportationTab/mdi_walking.svg";
import cycleIcon from "../../../public/coast-of-living/TransportationTab/ph_bicycle-fill.svg";
import busIcon from "../../../public/coast-of-living/TransportationTab/mdi_train.svg";
import taxiIcon from "../../../public/coast-of-living/TransportationTab/mdi_hail-taxi.svg";
import MobileCalculatorDialogue from "./MobileCalculatorDialogue";

// Define types for transportation options and selections
interface TransportationOption {
  label: string;
  image: string;
  value: string;
  icon: string;
}

interface Selections {
  [key: string]: string;
}

// Array for options of transportations
const transportationOptions: TransportationOption[] = [
  { label: "Walking", image: walkingImage, value: "walking", icon: walkIcon },
  {
    label: "Bicycling",
    image: bycycleImage,
    value: "bicycle",
    icon: cycleIcon,
  },
  {
    label: "Public Transportation",
    image: publicTransportImage,
    value: "publicTransport",
    icon: busIcon,
  },
  {
    label: "Uber / Taxi services",
    image: uberTaxiImage,
    value: "uberTaxiServices",
    icon: taxiIcon,
  },
];

// Array for sub options in each option
const frequencyOptions = ["never", "rarely", "sometimes", "often"];

// Function to capitalize the first letter of a frequencies in display
const capitalizeFirstLetter = (string: string) =>
  string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();

const TransportationTab: React.FC<{
  setPayload: React.Dispatch<React.SetStateAction<any>>;
  costData: any;
  payload: { transportationType: Selections };
}> = ({ setPayload, costData, payload }) => {
  // State management of selected option and sub options for transportations
  const [selections, setSelections] = useState<Selections>(
    payload?.transportationType || {
      walking: "never",
      bicycle: "never",
      publicTransport: "never",
      uberTaxiServices: "never",
    }
  );


  // Function for click handlers on every sub option to fire payload
  useEffect(() => {
    setPayload((prev: any) => ({
      ...prev,
      transportationType: selections,
    }));
  }, [selections]);

  // Function for click handlers on every sub-option to update selections
  const handleFrequencyClick = (value: string, frequency: string) => {
    const updatedSelections: Selections = { ...selections, [value]: frequency };
    setSelections(updatedSelections);
  };

  return (
    <div className="font-montserrat">
      <h5 className="sm:text-3xl text-xl font-bold sm:mb-12 mb-6">Transportation</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />

        <div className="flex flex-col gap-6">
          <p className="font-bold sm:text-xl text-[#02347D]">
            What would be your regular modes of commute to your University?
          </p>
          <div className="md:grid md:grid-cols-2 gap-4 space-y-6 sm:space-y-0 lg:max-w-[1000px]">
            {/* rendering every option for transportation here */}
            {transportationOptions.map((option, index) => (
              <div key={index} className="lg:p-10 rounded-lg">
                <Image
                  src={option.image}
                  alt={`image-${option.label.toLowerCase()}`}
                  height={208}
                  width={208}
                  className="w-full sm:h-[208px] rounded-md mb-2"
                />
                <p className="font-montserrat text-base font-bold leading-[30px] pl-1 mb-2 text-[#02347D] flex">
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
                        : "border-[#e6e6e6] border"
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

export default TransportationTab;
