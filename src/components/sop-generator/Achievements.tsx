'use client'

import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg'
import Image from 'next/image';

const Achievements = ({ data, setAchievementDetails }: { data: any, setAchievementDetails: any }) => {
  const [achievements, setAchievements] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');

  useEffect(() => {
    setAchievements(data?.AcademicDetails?.achievement || [])
  }, [])

  const addSkill = (event: any) => {
    event.preventDefault()
    if (inputValue.trim()) {
      setAchievements([...achievements, inputValue.trim()]);
      setInputValue('');
    }
  };


  const deleteSkill = (index: number) => {
    const updatedAchievements = achievements.filter((_, i) => i !== index);
    setAchievements(updatedAchievements);

  };

  useEffect(() => {
    if (inputValue.trim()) {
      setAchievementDetails([...achievements, inputValue.trim()])
    } else {
      setAchievementDetails([...achievements])
    }
  }, [achievements, inputValue])

  return (
    <div className=" py-7 rounded-2xl w-[900px] mt-8 px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
      <h2 className="text-base text-[#02347D] font-bold mb-4">Academic Achievements</h2>
      <div className='  '>
        {achievements.length > 0 && (
          <ul className="list-disc list-inside ">
            {achievements.map((skill, index) => (
              <li key={index} className="flex items-center mb-2 ">
                <span className="flex-grow border border-[#E6E6E6] py-3 px-2 mr-3 rounded-xl" >{skill}</span>
                <Image
                  src={Delete}
                  alt="delete"
                  onClick={() => deleteSkill(index)}
                  className="cursor-pointer "
                />


              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Eg: Got 1st rank in Inter College Hackathon."
          className="p-2 w-[750px] h-[50px] border border-[#E6E6E6] rounded-xl "

        />
        <Image
          src={Delete}
          alt="delete"
        />
      </div>
      <button
        onClick={addSkill}
        className=" bg-[#91EB8F] text-[#3A3A3A] px-16 py-2 text-base rounded-md font-semibold"
      >
        <AddIcon /> Achievements
      </button>


    </div>
  );
};

export default Achievements;