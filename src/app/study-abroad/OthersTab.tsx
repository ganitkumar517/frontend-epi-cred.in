import React, { useState } from "react";
import Image from "next/image";
import CalculatorDialogue from "./CalculatorDialogue";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

// image imports
import BookSupply from "../../../public/study-abroad/Others/bookSupply.svg";
import Insurance from "../../../public/study-abroad/Others/Insurance.svg";

// Array for options of others options
const othersOptions = [
  { label: "Books & Supplies (per semester)", image: BookSupply },
  { label: "Which health insurance you want?", image: Insurance },
];

// Array for sub options in each option
const moneyOptions = ["$", "$$", "$$$", "$$$$"];

// options for visa
const visaOptions = [
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
  { label: "500 $", price: 5000 },
];

// options for exams
const examOptions = [
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
  { label: "IELTS", price: 5000 },
];

export default function OthersTab() {
  // State management of selected option and sub options for transportations
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedMoney, setSelectedMoney] = useState<string | null>(null);

  // Function for click handlers on every sub option
  const handleMoneyClick = (optionLabel: string, frequency: string) => {
    setSelectedOption(optionLabel);
    setSelectedMoney(frequency);
  };

  return (
    <div className="font-montserrat">
      <h5 className="text-3xl font-bold mb-12">Others</h5>
      <div className="flex flex-col gap-12">
        <CalculatorDialogue />
        <div className="flex flex-col gap-6">
          <p className="font-bold text-xl">
            What will be expense ranges in these categories?
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-[1000px]">
            {/* rendering every option for book supplies and insurance here */}
            {othersOptions.map((option, index) => (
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
                  {moneyOptions.map((money, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleMoneyClick(option.label, money)}
                      className={`cursor-pointer ${
                        selectedOption === option.label &&
                        selectedMoney === money
                          ? "border-[#2B2B2B] border-2"
                          : "border-gray-400"
                      } text-center p-2 rounded-lg border border-gray-500`}
                    >
                      {money}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4 max-w-[1000px]">
            {/* rendering every option for visa and insurance amount here */}
            <div className="p-3">
              <p className="font-bold text-xl mb-4">Visa Fees</p>
              <Autocomplete
                className="rounded-10"
                disablePortal
                id="combo-box-demo"
                options={visaOptions}
                sx={{ width: 300 }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Visa Fees"
                    className="rounded-lg"
                  />
                )}
              />
            </div>
            <div className="p-3">
              <p className="font-bold text-xl mb-4">Qualification Exam</p>
              <Autocomplete
                className="rounded-10"
                disablePortal
                id="combo-box-demo"
                options={examOptions}
                sx={{ width: 300 }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Seelect your Exam"
                    className="rounded-lg"
                  />
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
