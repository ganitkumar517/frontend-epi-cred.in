'use client'

import React, { useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete1.svg'
import Image from 'next/image';

const Awards = ({ formik }: { formik: any }) => {
  const [awards, setAwards] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');


  const addAward = () => {
    if (inputValue.trim()) {
      setAwards([...awards, inputValue.trim()]);
      setInputValue('');
    }
  };


  const deleteAward = (index: number) => {
    const updatedSkills = awards.filter((_, i) => i !== index);
    setAwards(updatedSkills);
  };

  useEffect(() => {
    if (inputValue.trim()) {
      formik.setValues({
        ...formik.values,
        awards: [...awards, inputValue.trim()],
      });
    } else {
      formik.setValues({
        ...formik.values,
        awards: [...awards],
      });
    }
  }, [awards, inputValue])
  return (
    <div className="px-64 pt-10 ">
      <h2 className="text-base text-[#02347D] font-bold mb-4">Awards & Honors</h2>
      <div className='w-[804px]'>
        {awards.length > 0 && (
          <ul className="list-disc list-inside">
            {awards.map((awards, index) => (
              <li key={index} className="flex items-center mb-2">
                <span className="flex-grow border border-[#E6E6E6] py-3 px-2 mr-3 rounded-xl">{awards}</span>
                <Image
                  src={Delete}
                  alt="delete"
                  onClick={() => deleteAward(index)}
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
          placeholder="Eg: Captain of the college football team."
          className="p-2 w-[750px] h-[50px] border border-[#E6E6E6] rounded-xl "

        />
        <Image
          src={Delete}
          alt="delete"
          className='cursor-pointer'
        />
      </div>
      <button
        onClick={addAward}
        className=" bg-[#91EB8F] text-[#3A3A3A] px-16 py-2 text-base rounded-md "
      >
        <AddIcon />  Award
      </button>


    </div>
  );
};

export default Awards;
