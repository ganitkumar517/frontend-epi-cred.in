"use client";

import React, { useState } from "react";

const FutureGoals = ({ onPrevious, setData }: { onPrevious: () => void, setData: any }) => {
  const [selectedGoal, setSelectedGoal] = useState<string>(''); // State for the selected career goal

  // Update the selected goal when the user selects a different option
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedGoal(event.target.value);
  };

  return (
    <div className="py-16">
      <div className="flex justify-center items-center gap-24 ">
        <h1 className="text-4xl text-[#020238] font-bold">Future Goals</h1>
        <p className="text-[#DA00FF] text-base pl-12 pt-3 font-semibold">
          Step 10 <span className="text-[#E6E6E6]">of 10</span>{" "}
        </p>
      </div>
      <div
        className="py-7 rounded-2xl w-[900px] ml-12 mt-8 px-14"
        style={{ boxShadow: "0px 8px 32px 0px rgba(68, 121, 206, 0.16)" }}
      >
        <div className="py-5 ">
          <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">
            What are your career goals after completing this program?
            <span className="text-red-700">*</span>{" "}
          </label>
          <select
            value={selectedGoal} // Bind the select to the state
            onChange={handleSelectChange} // Handle changes to the select
            className="border border-gray-300 text-[#969696] text-base block w-[735px] h-[50px] outline-none px-2 rounded-2xl"
          >
            <option value="">Select an option</option> {/* Updated to make the option empty */}
            <option value="Research">Research</option>
            <option value="Industry">Industry</option>
            <option value="Academics">Academics</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div className="flex justify-between mt-8 px-32">
        <button
          className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
          onClick={onPrevious}
        >
          <div className="text-gradient">Previous</div>
        </button>
        <button
          className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
          onClick={() => {
            setData((prevData: any) => ({
              ...prevData,
              careerGoal: selectedGoal,
            }));
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default FutureGoals;
