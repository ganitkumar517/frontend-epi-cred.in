import React from "react";
import Image from "../../../node_modules/next/image";

// image imports for this section 
import budgetFood from "../../../public/coast-of-living/FoodTab/budgetFoodImage.png";
import moderateFood from "../../../public/coast-of-living/FoodTab/moderateFoodImage.jpg";
import premiumFood from "../../../public/coast-of-living/FoodTab/premiumFoodImage.png";
import luxuryFoodImage from "../../../public/coast-of-living/FoodTab/luxuryFoodImage.png";

export default function FoodTab() {
  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Food</h5>
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            How often do you eat out each week?
          </p>
          <div className="flex flex-nowrap gap-10 overflow-x-scroll no-scrollbar justify-evenly">
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Mon
            </div>
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Tue
            </div>
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Wed
            </div>
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Thu
            </div>
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Fri
            </div>
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Sat
            </div>
            <div className="border-2 border-gray-400 rounded-lg px-6 py-2 text-base max-w-[100px] max-h-[50px] cursor-pointer">
              Sun
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            What type of restaurants do you usually visit?
          </p>
          <div className="flex flex-nowrap gap-10 overflow-x-scroll no-scrollbar">
            <div className="p-2.5 border-[1px] border-gray-500 rounded-xl">
              <Image
                src={budgetFood}
                alt="budget-food-image"
                className="h-[140px] w-[202px] rounded-md"
              />
              <p className="font-montserrat text-base font-normal leading-7 text-center mt-1.5">
                Budget-$
              </p>
            </div>
            <div className="p-2.5 border-[1px] border-gray-500 rounded-xl">
              <Image
                src={moderateFood}
                alt="moderate-food-image"
                className="h-[140px] w-[202px] rounded-md"
              />
              <p className="font-montserrat text-base font-normal leading-7 text-center mt-1.5">
                Moderate-$$
              </p>
            </div>
            <div className="p-2.5 border-[1px] border-gray-500 rounded-xl">
              <Image
                src={premiumFood}
                alt="premium-food-image"
                className="h-[140px] w-[202px] rounded-md"
              />
              <p className="font-montserrat text-base font-normal leading-7 text-center mt-1.5">
                Premium-$$$
              </p>
            </div>
            <div className="p-2.5 border-[1px] border-gray-500 rounded-xl">
              <Image
                src={luxuryFoodImage}
                alt="luxury-food-image"
                className="h-[140px] w-[202px] rounded-md"
              />
              <p className="font-montserrat text-base font-normal leading-7 text-center mt-1.5">
                Luxury-$$$$
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
