'use client'

import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg'
import Image from 'next/image';

const CommunityService = ({ onNext, onPrevious, setData, data }: { onNext: () => void, onPrevious: () => void, setData: any, data: any }) => {
  const [skills, setSkills] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [participated, setParticipated] = useState<string | null>(data?.CommunityService?.participated ? 'Yes' : 'No');

  const [isNextDisabled, setIsNextDisabled] = useState<boolean>(true);

  useEffect(() => {
    setSkills(data?.CommunityService?.skills || []);
  }, [data]);

  useEffect(() => {
    setIsNextDisabled(!(skills.length > 0 || participated === 'No' || !inputValue.trim()));
  }, [skills, participated, inputValue]);

  const addSkill = () => {
    if (inputValue.trim()) {
      setSkills([...skills, inputValue.trim()]);
      setInputValue('');
    }
  };

  const deleteSkill = (index: number) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  const handleNext = () => {
    if (skills.length > 0 || participated === 'Yes') {
      if (inputValue.trim()) {
        setData((prev: any) => ({
          ...prev,
          CommunityService: {
            skills: [...skills, inputValue.trim()],
            participated,
          }
        }));
      } else {
        setData((prev: any) => ({
          ...prev,
          CommunityService: {
            skills: [...skills],
            participated,
          }
        }));
      }
    }
    onNext();
  };

  return (
    <div className='py-16 px-4 sm:px-8 lg:px-16'>
      <div className='flex flex-col lg:flex-row justify-center items-center gap-6 lg:gap-24'>
        <h1 className='text-2xl sm:text-3xl lg:text-4xl text-[#020238] font-bold'>Community Service</h1>
        <p className='text-[#DA00FF] text-sm sm:text-base pt-2 lg:pt-3 font-semibold'>Step 7 <span className='text-[#E6E6E6]'>of 10</span></p>
      </div>

      <div className="py-7 rounded-2xl max-w-full mx-auto mt-8 px-4 sm:px-10 lg:px-14 w-full lg:w-[900px]" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
        <div className='py-5'>
          <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">
            Have you participated in community service?<span className='text-red-700'>*</span>
          </label>
          <select
            value={participated ?? ''}
            onChange={(e) => setParticipated(e.target.value)}
            className="border border-gray-300 text-[#969696] text-base block w-full lg:w-[735px] h-[50px] outline-none px-2 rounded-xl"
          >
            <option value="" disabled>Select Yes/No</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {participated === 'Yes' && (
          <>
            <div className='pt-3'>
              {skills.length > 0 && (
                <ul className="list-disc list-inside">
                  {skills.map((skill, index) => (
                    <li key={index} className="flex items-center mb-2 ">
                      <span className="flex-grow border border-[#E6E6E6] py-3 px-2 mr-3 rounded-xl">{skill}</span>
                      <Image
                        src={Delete}
                        alt="delete"
                        onClick={() => deleteSkill(index)}
                        className="cursor-pointer"
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col gap-3 mb-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Eg: Worked with an NGO which provides free education for poor children.."
                className="p-2 w-full  h-[50px] border border-[#E6E6E6] rounded-xl"
                required={participated === 'Yes'}
              />
              <button
                onClick={addSkill}
                className="bg-[#91EB8F] text-[#3A3A3A] px-4 sm:px-6 lg:px-16 py-2 text-base rounded-md font-semibold flex items-center justify-center mt-2 sm:mt-0"
              >
                <AddIcon /> Add Service
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col md:flex-row justify-between mt-8 gap-4 px-6 md:px-32">
        <button
          type="button"
          className="shin bg-white border-gradient p-2 w-full md:w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
          onClick={onPrevious}
        >
          <div className="text-gradient">Back</div>
        </button>
        <button
          type="submit"
          onClick={handleNext}
          className={`shin bg-custom-effect p-2 w-full md:w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom ${isNextDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={isNextDisabled}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CommunityService;
