'use client';

import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg';
import Image from 'next/image';

const Services = ({ setServicesDetails, data }: { setServicesDetails: any, data: any }) => {
  const [service, setService] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');


  useEffect(() => {
    setService(data?.ExtraCurricular?.services || [])
  }, [])

  const addSkill = () => {
    if (inputValue.trim()) {
      setService([...service, inputValue.trim()]);
      setInputValue('');
    }
  };

  const deleteSkill = (index: number) => {
    const updatedAchievements = service.filter((_, i) => i !== index);
    setService(updatedAchievements);
  };

  useEffect(() => {
    if (inputValue.trim()) {
      setServicesDetails([...service, inputValue.trim()])
    } else {
      setServicesDetails([...service])
    }
  }, [service, inputValue])
  return (
    <div className="py-7 rounded-2xl max-w-full mx-4 sm:mx-8 lg:mx-12 mt-8 px-4 sm:px-10 lg:px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
      <h2 className="text-base text-[#02347D] font-bold mb-4">Community Service</h2>
      <div>
        {service.length > 0 && (
          <ul className="list-disc list-inside">
            {service.map((skill, index) => (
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
        <AddIcon /> Service
      </button>
    </div>
  );
};

export default Services;
