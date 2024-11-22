'use client';

import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg';
import Image from 'next/image';

const Motivation = ({ onNext, onPrevious, setData, data }: { onNext: () => void, onPrevious: () => void, setData: any, data: any }) => {
  const [programOption, setProgramOption] = useState<string>('');
  const [universityOption, setUniversityOption] = useState<string>('');
  const [programInput, setProgramInput] = useState<string>('');
  const [universityInput, setUniversityInput] = useState<string>('');
  const [errors, setErrors] = useState<{ programOption?: string; universityOption?: string }>({});

  useEffect(() => {
    setProgramOption(data?.Motivation?.programOption || '');
    setUniversityOption(data?.Motivation?.universityOption || '');
    setProgramInput(data?.Motivation?.programInput || '');
    setUniversityInput(data?.Motivation?.universityInput || '');
  }, [data]);

  const validate = () => {
    const newErrors: any = {};
    if (!programOption) {
      newErrors.programOption = 'This field is required';
    }
    if (!universityOption) {
      newErrors.universityOption = 'This field is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      setData((prev: any) => ({
        ...prev,
        Motivation: { programOption, universityOption, programInput, universityInput },
      }));
      onNext();
    }
  };

  return (
    <div className="py-8 sm:py-12 md:py-16 px-4 sm:px-8">
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-24">
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-[#020238] font-bold text-center md:text-left">Motivation for the Program</h1>
        <p className="text-[#DA00FF] text-sm sm:text-base pl-0 md:pl-12 pt-1 sm:pt-3 font-semibold text-center md:text-left">
          Step 8 <span className="text-[#E6E6E6]">of 10</span>
        </p>
      </div>

      <div className="py-5 sm:py-7 rounded-2xl w-full max-w-[900px] mx-auto mt-8 px-6 sm:px-10 md:px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
        <div className="py-4">
          <label className="block mb-4 sm:mb-6 text-sm sm:text-base font-sarabun font-semibold text-[#02347D]">
            Why did you choose this program?<span className="text-red-700">*</span>
          </label>
          <select
            value={programOption}
            onChange={(e) => setProgramOption(e.target.value)}
            className="border border-gray-300 text-[#969696] text-sm sm:text-base block w-full h-[50px] outline-none px-2 rounded-2xl"
          >
            <option value="">Select an option</option>
            <option value="Career">Career opportunities</option>
            <option value="Passion">Passion for the subject</option>
            <option value="Research">Research interests</option>
            <option value="Other">Other (explain below)</option>
          </select>
          {errors.programOption && <p className="text-red-700 text-xs">{errors.programOption}</p>}
        </div>

        {programOption === 'Other' && (
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={programInput}
              onChange={(e) => setProgramInput(e.target.value)}
              placeholder="Explain your reason for choosing this program."
              className="p-2 w-full h-[50px] border border-[#E6E6E6] rounded-xl"
            />
          </div>
        )}

        <div className="py-4">
          <label className="block mb-4 sm:mb-6 text-sm sm:text-base font-sarabun font-semibold text-[#02347D]">
            Why This University?<span className="text-red-700">*</span>
          </label>
          <select
            value={universityOption}
            onChange={(e) => setUniversityOption(e.target.value)}
            className="border border-gray-300 text-[#969696] text-sm sm:text-base block w-full h-[50px] outline-none px-2 rounded-2xl"
          >
            <option value="">Select an option</option>
            <option value="Faculty">Faculty</option>
            <option value="Reputation">Reputation</option>
            <option value="Location">Location</option>
            <option value="Research Opportunities">Research Opportunities</option>
            <option value="Other">Other (explain below)</option>
          </select>
          {errors.universityOption && <p className="text-red-700 text-xs">{errors.universityOption}</p>}
        </div>

        {universityOption === 'Other' && (
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={universityInput}
              onChange={(e) => setUniversityInput(e.target.value)}
              placeholder="Explain your motivation for choosing this university."
              className="p-2 w-full h-[50px] border border-[#E6E6E6] rounded-xl"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-between mt-8 px-4 sm:px-12 md:px-32">
        <button
          className="shin bg-white border-gradient p-2 w-full sm:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
          onClick={onPrevious}
        >
          <div className="text-gradient">Back</div>
        </button>
        <button
          className="shin bg-custom-effect p-2 w-full sm:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Motivation;
