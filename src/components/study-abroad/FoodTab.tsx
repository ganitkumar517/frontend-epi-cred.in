import React, { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";

// image imports for this section
import budgetFood from "../../../public/coast-of-living/FoodTab/budgetFoodImage.svg";
import moderateFood from "../../../public/coast-of-living/FoodTab/moderateFoodImage.svg";
import premiumFood from "../../../public/coast-of-living/FoodTab/premiumFoodImage.svg";
import luxuryFoodImage from "../../../public/coast-of-living/FoodTab/luxuryFoodImage.svg";
import CalculatorDialogue from "./CalculatorDialogue";

// Interface for Foodtab component
interface FoodTabProps {
  setPayload: (payload: any) => void;
  costData: { data: number } | null;
  payload:(any)
}

const FoodTab: React.FC<FoodTabProps> = ({ setPayload, costData , payload }) => {
  // State for selected days and selected food outlet
  const [selectedDays, setSelectedDays] = useState<string[]>(payload?.selectedDays || [ "Mon"]);
  const [selectedFoodType, setSelectedFoodType] = useState<string | null>(payload?.selectedFoodType || "Budget");

  useEffect(() => {
    
    setPayload((prev: any) => ({
      ...prev,
      numOfDaysEat: selectedDays.length,
      foodOutletType: selectedFoodType,
    }))
  }, [selectedDays, selectedFoodType])
  // Function to handle click on a day
  const handleDayClick = (day: string) => {
    setSelectedDays((prevSelected) =>
      prevSelected.includes(day)
        ? prevSelected.filter((d) => d !== day)
        : [...prevSelected, day]
    );
    
  };
  // Function to handle click on food outlet types
  const handleFoodTypeClick = (foodType: string) => {
    setSelectedFoodType((prevType) =>
      prevType === foodType ? null : foodType
    );
  };
    console.log(payload , "data of payload")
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
          {/* rendering all days in form of clickable buttons */}
          <div className="flex xl:flex-nowrap sm:flex-wrap xl:gap-10 gap-5 py-3 sm:w-full  w-[310px] overflow-x-scroll no-scrollbar xl:justify-evenly xl:max-w-[1000px] text-[#4479CE]">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, index) => (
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
              )
            )}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold sm:text-xl text-[#02347D]">
            What type of restaurants do you usually visit?
          </p>
          {/* rendering all food outlets as selectable cards */}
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
