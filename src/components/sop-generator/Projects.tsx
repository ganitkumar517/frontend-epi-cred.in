'use client'

import React, { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg'
import Image from 'next/image';

const Projects = () => {
  const [skills, setSkills] = useState<string[]>([]); 
  const [inputValue, setInputValue] = useState<string>(''); 

 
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

  return (
    <div className=" py-7 rounded-2xl w-[900px] ml-12  mt-8 px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)'}}>
      <h2 className="text-base text-[#02347D] font-bold mb-4">Project</h2>
      <div className='  '>
        {skills.length > 0 && (
          <ul className="list-disc list-inside ">
            {skills.map((skill, index) => (
              <li key={index} className="flex items-center mb-2 ">
                <span className="flex-grow border border-[#E6E6E6] py-3 px-2 mr-3 rounded-xl" >{skill}</span>
                <Image
                src={Delete}
                alt="delete"
                  onClick={() => deleteSkill(index)}
                  className=" "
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
          placeholder="Eg: Created a web app to predict traffic."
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
        <AddIcon/> Projects
        </button>

     
    </div>
  );
};

export default Projects;