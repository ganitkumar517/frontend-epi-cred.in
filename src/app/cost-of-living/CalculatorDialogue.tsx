import React from "react";
import Image from "next/image";
import currencyIcon from "../../../public/country-image/Australia.svg";
import textfieldIcon from "../../../public/country-image/Australia.svg";

interface CalculatorDialogueProps {
  customStyle?: string;
  costData: any;
}
const CalculatorDialogue: React.FC<CalculatorDialogueProps> = ({
  customStyle,
  costData
}) => {

  return (
    <div
      className={`w-[240px] p-4 rounded-[12px] shadow-md border-[#E34731] border-2 font-montserrat ${customStyle} absolute right-14 top-[93%]`}
    >
      <h3 className="text-md font-light mb-4 text-[#3A3A3A]">
        Monthly Total
      </h3>

      {/* Country Name and Currency Value Field */}
      <div className="flex p-2 rounded-lg items-center mb-4 bg-[#E6E6E6] text-[#3A3A3A]">
        <Image
          src={currencyIcon}
          alt="Currency Icon"
          width={30}
          height={20}
        />
        <span className="ml-4">Australia</span>
      </div>
      <div className="text-left mb-4">
        <span className="font-bold text-lg">{costData?.totalCost || 0.00}</span>
      </div>

      <hr className="my-8 mx-2 border-gray-800" />

      {/* Country Dropdown and Currency Value Field */}
      <div className="flex p-2 rounded-lg items-center mb-4 bg-[#E6E6E6]">
        <Image
          src={textfieldIcon}
          alt="Textfield Icon"
          width={30}
          height={20}
        />
        <select className="ml-2 border rounded-md w-full bg-[#E6E6E6] text-[#3A3A3A] cursor-pointer">
          <option>Australia</option>
          <option>USA</option>
          <option>Canada</option>
          <option>UK</option>
        </select>
      </div>
      <div className="text-left mb-4">
        <span className="font-bold text-lg">{costData?.totalCost || 0.00}</span>
      </div>

      <footer className="text-xs text-gray-500 mt-4">
        *Currency conversions may vary
      </footer>
    </div>
  );
};

export default CalculatorDialogue;
