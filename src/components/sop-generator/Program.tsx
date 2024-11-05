'use client'

import React, { useEffect, useState } from 'react';

const Program = ({ onNext, onPrevious, setData, data }: { onNext: () => void, onPrevious: () => void, setData: any, data: any }) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  useEffect(() => {
    setSelectedOption(data?.program?.selectedOption || '')
    setInputValue(data?.program?.inputValue || '')

  }, [])
  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
  };

  const handleNext = () => {
    setData((prev: any) => ({
      ...prev,
      program: { selectedOption, inputValue }
    }))
    onNext()
  }
  return (
    <div className='py-16'>
      <div className='flex justify-center items-center gap-24 '>
        <h1 className='text-4xl text-[#020238] font-bold'>Fit for the Program</h1>
        <p className='text-[#DA00FF] text-base pl-12 pt-3 font-semibold'>Step 9 <span className='text-[#E6E6E6]'>of 10</span> </p>
      </div>
      <div className="py-7 rounded-2xl w-[900px] ml-12 mt-8 px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
        <div className='py-5 '>
          <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">
            How do you plan to contribute to the university?<span className='text-red-700'>*</span>
          </label>
          <select
            value={selectedOption} // Bind the select to the state
            onChange={handleSelectChange} // Handle changes to the select
            className="border border-gray-300 text-[#969696] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl"
          >
            <option value="">Select an option</option>
            <option value="Academically">Academically</option>
            <option value="Research">Research</option>
            <option value="Leadership">Leadership</option>
            <option value="Community Engagement">Community Engagement</option>
          </select>
        </div>
        <div className="gap-3 mb-4">
          <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">
            What skills or experiences make you a good fit for this course?<span className='text-red-700'>*</span>
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Eg: Created a web app to predict traffic."
            className="p-2 w-[750px] h-[50px] border border-[#E6E6E6] rounded-xl "
          />
        </div>
      </div>
      <div className="flex justify-between mt-8 px-32">
        <button className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom" onClick={onPrevious}>
          <div className="text-gradient">Previous</div>
        </button>
        <button className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Program;
