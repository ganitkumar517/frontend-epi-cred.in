'use client';

import React, { useEffect, useState } from 'react';
import { Autocomplete, TextField, Chip } from '@mui/material';
import Delete from '../../../public/tools/delete.svg';
import Image from 'next/image';

const Motivation = ({ onNext, onPrevious, setData, data }: { onNext: () => void, onPrevious: () => void, setData: any, data: any }) => {
  const [programOptions, setProgramOptions] = useState<string[]>([]);
  const [universityOptions, setUniversityOptions] = useState<string[]>([]);
  const [programInput, setProgramInput] = useState<string>('');
  const [universityInput, setUniversityInput] = useState<string>('');
  const [errors, setErrors] = useState<{ programOptions?: string; universityOptions?: string }>({});

  const programChoices = ['Career opportunities', 'Passion for the subject', 'Research interests', 'Other'];
  const universityChoices = ['Faculty', 'Reputation', 'Location', 'Research Opportunities', 'Other'];

  useEffect(() => {
    setProgramOptions(data?.Motivation?.programOptions || []);
    setUniversityOptions(data?.Motivation?.universityOptions || []);
    setProgramInput(data?.Motivation?.programInput || '');
    setUniversityInput(data?.Motivation?.universityInput || '');
  }, [data]);

  const validate = () => {
    const newErrors: any = {};
    if (programOptions.length === 0) {
      newErrors.programOptions = 'At least one selection is required';
    }
    if (universityOptions.length === 0) {
      newErrors.universityOptions = 'At least one selection is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      setData((prev: any) => ({
        ...prev,
        Motivation: { programOptions, universityOptions, programInput, universityInput },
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
        {/* Program Motivation */}
        <div className="py-4">
          <label className="block mb-4 sm:mb-6 text-sm sm:text-base font-sarabun font-semibold text-[#02347D]">
            Why did you choose this program?<span className="text-red-700">*</span>
          </label>
          <Autocomplete
            multiple
            options={programChoices}
            value={programOptions}
            onChange={(event, newValue) => setProgramOptions(newValue)}
            renderTags={(value: string[], getTagProps) =>
              value.map((option, index) => (
                <Chip variant="outlined"
                  color='success' label={option} {...getTagProps({ index })} key={index} />
              ))
            }
            renderInput={(params) => (
              <TextField {...params} placeholder="You can choose multiple options.." variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  width: '100%',
                  '@media (min-width: 1024px)': {
                    width: '750px',
                  },
                },
              }} />
            )}
          />
          {errors.programOptions && <p className="text-red-700 text-xs">{errors.programOptions}</p>}
        </div>

        {/* Program Other Input */}
        {programOptions.includes('Other') && (
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={programInput}
              onChange={(e) => setProgramInput(e.target.value)}
              placeholder="Explain your reason for choosing this program."
              className="p-2 w-full lg:w-[750px] h-[50px] border border-[#E6E6E6] rounded-xl"
            />
          </div>
        )}

        {/* University Motivation */}
        <div className="py-4">
          <label className="block mb-4 sm:mb-6 text-sm sm:text-base font-sarabun font-semibold text-[#02347D]">
            Why This University?<span className="text-red-700">*</span>
          </label>
          <Autocomplete
            multiple
            options={universityChoices}
            value={universityOptions}
            onChange={(event, newValue) => setUniversityOptions(newValue)}
            renderTags={(value: string[], getTagProps) =>
              value.map((option, index) => (
                <Chip variant="outlined"
                  color='success' label={option} {...getTagProps({ index })} key={index} />
              ))
            }
            renderInput={(params) => (
              <TextField {...params} placeholder="You can choose multiple options.." variant="outlined" sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  width: '100%',
                  '@media (min-width: 1024px)': {
                    width: '750px',
                  },
                },
              }} />
            )}
          />
          {errors.universityOptions && <p className="text-red-700 text-xs">{errors.universityOptions}</p>}
        </div>

        {/* University Other Input */}
        {universityOptions.includes('Other') && (
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={universityInput}
              onChange={(e) => setUniversityInput(e.target.value)}
              placeholder="Explain your motivation for choosing this university."
              className="p-2 w-full lg:w-[750px] h-[50px] border border-[#E6E6E6] rounded-xl"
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
