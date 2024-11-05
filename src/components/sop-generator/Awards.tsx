'use client';

import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg';
import Image from 'next/image';

const Awards = ({ setAwardsDetails, data }: { setAwardsDetails: any, data: any }) => {
  const [awards, setAwards] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [selectValue, setSelectValue] = useState<string>(data?.ExtraCurricular?.awards?.selectValue ? 'Yes' : 'No');

  useEffect(() => {
    setAwards(data?.ExtraCurricular?.awards?.awards || [])
  }, [])

  const addSkill = () => {
    if (inputValue.trim()) {
      setAwards([...awards, inputValue.trim()]);
      setInputValue('');
    }
  };

  const deleteSkill = (index: number) => {
    const updatedAchievements = awards.filter((_, i) => i !== index);
    setAwards(updatedAchievements);
  };

  useEffect(() => {
    if (inputValue.trim()) {
      setAwardsDetails({ awards: [...awards, inputValue.trim()], selectValue })
    } else {
      setAwardsDetails({ awards: [...awards], selectValue })
    }
  }, [awards, inputValue])

  return (
    <div className="py-7 rounded-2xl max-w-full mx-4 sm:mx-8 lg:mx-12 mt-8 px-4 sm:px-10 lg:px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
      <h2 className="text-base text-[#02347D] font-bold mb-4">Awards and Achievements</h2>
      <div className='py-5'>
        <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">
          Have you received any awards or honors?<span className='text-red-700'>*</span>
        </label>
        <select
          value={selectValue}
          onChange={(e) => setSelectValue(e.target.value)}
          className="border border-gray-300 text-[#969696] text-base block w-full sm:w-[735px] h-[50px] outline-none px-2 rounded-2xl">
          <option value="" disabled selected>Select Yes/No</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>
      {selectValue === 'Yes' && (<>
        <div>
          {awards.length > 0 && (
            <ul className="list-disc list-inside">
              {awards.map((skill, index) => (
                <li key={index} className="flex items-center mb-2">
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
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Eg: Created a web app to predict traffic."
            className="p-2 w-full sm:w-[735px] h-[50px] border border-[#E6E6E6] rounded-xl"
          />
          <Image
            src={Delete}
            alt="delete"
            className="cursor-pointer"
          />
        </div>
        <button
          onClick={addSkill}
          className="bg-[#91EB8F] text-[#3A3A3A] px-4 sm:px-16 py-2 text-base rounded-md font-semibold flex items-center justify-center"
        >
          <AddIcon /> Achievement/Award
        </button>
      </>)}
    </div>
  );
};

export default Awards;
