'use client';

import React, { useEffect, useState } from 'react';
import { Autocomplete, TextField, Chip } from '@mui/material';

type ProgramProps = {
  onNext: () => void;
  onPrevious: () => void;
  setData: React.Dispatch<React.SetStateAction<any>>;
  data: any;
};

const Program: React.FC<ProgramProps> = ({ onNext, onPrevious, setData, data }) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const availableOptions = ['Academically', 'Research', 'Leadership', 'Community Engagement', 'Industry'];

  useEffect(() => {
    setSelectedOptions(data?.program?.selectedOptions || []);
    setInputValue(data?.program?.inputValue || '');
  }, [data]);

  const handleNext = () => {
    setData((prev: any) => ({
      ...prev,
      program: { selectedOptions, inputValue },
    }));
    onNext();
  };

  const isNextButtonEnabled = selectedOptions.length > 0 && inputValue.trim().length > 0;

  return (
    <div className="py-8 lg:py-16 px-4 md:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-24 text-center lg:text-left">
        <h1 className="text-2xl lg:text-4xl text-[#020238] font-bold">Fit for the Program</h1>
        <p className="text-[#DA00FF] text-sm lg:text-base pt-2 lg:pl-12 font-semibold">
          Step 9 <span className="text-[#E6E6E6]">of 10</span>
        </p>
      </div>

      <div
        className="py-7 rounded-2xl w-full lg:w-[900px] mx-auto mt-8 px-6 lg:px-14"
        style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}
      >
        <div className="py-5">
          <label className="block mb-4 lg:mb-6 text-sm lg:text-base font-sarabun font-semibold text-[#02347D]">
            How do you plan to contribute to the university? <span className="text-red-700">*</span>
          </label>
          <Autocomplete
            multiple
            options={availableOptions}
            value={selectedOptions}
            onChange={(event, newValue) => setSelectedOptions(newValue)}
            renderTags={(value: string[], getTagProps) =>
              value.map((option, index) => (
                <Chip
                  label={option} {...getTagProps({ index })} key={index}
                  variant="outlined"
                  color='success'

                />
              ))
            }
            renderInput={(params) => (
              <TextField {...params} placeholder="Select options" variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px', // Add border radius here
                  width: '100%',
                  '@media (min-width: 1024px)': {
                    width: '750px',
                  },
                },
              }} />
            )}
          />
        </div>

        <div className="gap-3 mb-4">
          <label className="block mb-4 lg:mb-6 text-sm lg:text-base font-sarabun font-semibold text-[#02347D]">
            What skills or experiences make you a good fit for this course? <span className="text-red-700">*</span>
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Eg: Created a web app to predict traffic."
            className="p-2 w-full lg:w-[750px] h-[50px] border border-[#E6E6E6] rounded-xl"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between mt-8 px-4 lg:px-32 gap-4 lg:gap-0">
        <button
          className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
          onClick={onPrevious}
        >
          <div className="text-gradient">Back</div>
        </button>

        <button
          className={`shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom ${isNextButtonEnabled ? '' : 'opacity-50 cursor-not-allowed'
            }`}
          onClick={handleNext}
          disabled={!isNextButtonEnabled}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Program;
