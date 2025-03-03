import React, { useEffect, useState } from "react";
import Image from "next/image";

// image imports for this section
const budgetFood = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863456/coast-of-living/FoodTab/rqj7zglbxsuvcyktierg.svg";
const moderateFood = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863457/coast-of-living/FoodTab/zd7tzjyrvvdd34wksnlf.svg";
const premiumFood = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863476/coast-of-living/FoodTab/euaqo5guadaxpx6isrcz.svg";
const luxuryFoodImage = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732863492/coast-of-living/FoodTab/taeuhdk4ch6b7p3nkvsp.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// Interface for FoodTab component
interface FoodTabProps {
  setPayload: (payload: any) => void;
  costData: { data: number } | null;
  payload: any;
}

const FoodTab: React.FC<FoodTabProps> = ({ setPayload, costData, payload }) => {
  // State for selected days and selected food outlet, pulling from the payload if available
  const [selectedDays, setSelectedDays] = useState<string[]>(payload?.selectedDays || ["Mon"]);
  const [selectedFoodType, setSelectedFoodType] = useState<string | null>(payload?.selectedFoodType || "Budget");

  useEffect(() => {
    // Update payload whenever selectedDays or selectedFoodType changes
    setPayload((prev: any) => ({
      ...prev,
      selectedDays, // Persist selected days in payload
      selectedFoodType, // Persist selected food type in payload
      numOfDaysEat: selectedDays.length,
      foodOutletType: selectedFoodType,
    }));
  }, [selectedDays, selectedFoodType, setPayload]);

  // Handle day click
  const handleDayClick = (day: string) => {
    setSelectedDays((prevSelected) =>
      prevSelected.includes(day)
        ? prevSelected.filter((d) => d !== day)
        : [...prevSelected, day]
    );
  };

  // Handle food type click
  const handleFoodTypeClick = (foodType: string) => {
    setSelectedFoodType(foodType === selectedFoodType ? null : foodType);
  };

  // Function to check if a day is selected
  const isDaySelected = (day: string) => selectedDays.includes(day);

  return (
    <div className="font-montserrat">
      <h5 className="sm:text-3xl text-xl font-bold sm:mb-12 mb-6">Food</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue step={0} costData={costData?.data} />
        <div className="flex flex-col gap-6">
          <p className="font-bold sm:text-xl text-[#02347D]">
            How often do you eat out each week?
          </p>
          {/* Rendering all days as clickable buttons */}
          <div className="flex xl:flex-nowrap sm:flex-wrap xl:gap-10 gap-5 py-3 sm:w-full  xs:w-[310px] overflow-x-scroll no-scrollbar xl:justify-evenly xl:max-w-[1000px] text-[#4479CE]">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
              <div
                key={index}
                onClick={() => handleDayClick(day)}
                className={`border-2 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer ${isDaySelected(day)
                  ? "border-gradient border-2"
                  : "border-[#E6E6E6]"
                  }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold sm:text-xl text-[#02347D]">
            What type of restaurants do you usually visit?
          </p>
          {/* Rendering food outlet types as selectable cards */}
          <div className="flex lg:flex-nowrap flex-wrap gap-10  py-3 overflow-x-scroll no-scrollbar">
            {[
              { type: "Budget", image: budgetFood, label: "Budget-$" },
              { type: "Moderate", image: moderateFood, label: "Moderate-$$" },
              { type: "Premium", image: premiumFood, label: "Premium-$$$" },
              { type: "Luxury", image: luxuryFoodImage, label: "Luxury-$$$$" },
            ].map((foodType, index) => (
              <div
                key={index}
                onClick={() => handleFoodTypeClick(foodType.type)}
                className={`p-2.5 border-[1px] w-full sm:w-auto rounded-xl cursor-pointer ${selectedFoodType === foodType.type
                  ? "border-gradient border-2"
                  : ""
                  }`}
              >
                <Image
                  src={foodType.image}
                  alt={`${foodType.label.toLowerCase()}-food-image`}
                  width={202}
                  height={140}
                  className="sm:h-[140px]  sm:w-[202px] w-full rounded-md"
                />
                <p className="font-montserrat text-base font-normal leading-7 text-center mt-1.5 text-[#4479CE]">
                  {foodType.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodTab;
