import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import Delete from '../../../public/tools/delete.svg'
import Image from 'next/image';
import Awards from './Awards';
import Services from './Services';

const ExtraCurricular = ({ onNext, onPrevious }: { onNext: () => void, onPrevious: () => void }) => {
  
  const [clubDetails, setClubDetails] = useState({
    organizationName: '',
    clubDescription: '',
    role:'',
    responsibility: '',
  });

  const [curricular, setCurricular] = useState<any[]>([]); 
  
  const handleClubChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setClubDetails({ ...clubDetails, [e.target.name]: e.target.value });
  };

  
  const addCurricular = () => {
    setCurricular([...curricular, { ...clubDetails }]);
    setClubDetails({
      organizationName: '',
      clubDescription: '',
      role:'',
      responsibility: '',
    });
   
  };

  // Delete an experience
  const deleteCurricular = (index: number) => {
    const updatedCurriculars = curricular.filter((_, expIndex) => expIndex !== index);
    setCurricular(updatedCurriculars);
  };
  return (
    <div className='py-16'>
       <div className='flex justify-center items-center gap-24 '>
                <h1 className='text-4xl text-[#020238] font-bold'>Extra Curricular </h1>
                <p className='text-[#DA00FF] text-base pl-12 pt-2 font-semibold'>Step 4 <span className='text-[#E6E6E6]'> of 4</span> </p>
        </div>
        {curricular.map((exp, expIndex) => (
        <form key={expIndex} className='flex justify-center gap-24 py-6 ml-12 mt-8 w-[900px] rounded-2xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)' }}>
          <div className='flex flex-col gap-6 py-4'>
            <div>
              <div className="flex justify-between items-center">
                <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Organization/Club Name</label>
                <Image src={Delete} alt="delete" className="mb-2 ml-12 cursor-pointer" onClick={() => deleteCurricular(expIndex)} />
              </div>
              <p className="bg-gray-50 items-center pt-3 pl-2 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.organizationName}</p>
            </div>
            <div>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Organization/Club Description</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.clubDescription}</p>
            </div>
            <div className=''>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Your Role</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.role}</p>
            </div>
            <div>
              <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Your Responsibility</label>
              <p className="bg-gray-50 pt-3 border border-gray-300 text-[#3A3A3A] text-base block w-[750px] h-[50px] outline-none px-2 rounded-2xl">{exp.responsibility}</p>
            </div>
          </div>
        </form>))}

        <form className='flex justify-center gap-24 py-6 ml-12  mt-8  w-[900px] rounded-2xl' style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)'}}>
            <div className='flex flex-col gap-6 py-4'>
            <div>
                <div  className="flex justify-between items-center ">
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Organization/Club Name</label>
        <Image
                src={Delete}
                alt="delete"
                onClick={() => setClubDetails({
                  organizationName: '',
                  clubDescription: '',
                  role:'',
                  responsibility: '',
                })}
                  className="mb-2 ml-12 cursor-pointer"
                />
                </div>

                <input type="text" name='organizationName' placeholder='Eg: Amazon' value={clubDetails.organizationName} onChange={handleClubChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base  block w-[750px] h-[50px] outline-none px-2 rounded-2xl "  required />
            </div>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Organization/Club Description</label>
                <input type="text" name='clubDescription' placeholder='Eg: One of the largest e commerce websites in the world.' value={clubDetails.clubDescription} onChange={handleClubChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[750px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Your Role</label>
                <input type="text" name='role' placeholder='Eg: Python, Javascript, ReactJS, NextJS' value={clubDetails.role} onChange={handleClubChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[750px] h-[50px] outline-none px-2 "  required />
            </div>
            <div>
                <label  className="block mb-2 text-base font-sarabun font-semibold text-[#02347D]">Your Responsibility</label>
                <input type="text" name='responsibility' placeholder='Eg: Python, Javascript, ReactJS, NextJS' value={clubDetails.responsibility} onChange={handleClubChange} className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-2xl block w-[750px] h-[50px] outline-none px-2 "  required />
            </div>
            <div className=' '>

        <button
          onClick={addCurricular}
          className=" bg-[#91EB8F] text-[#3A3A3A] px-11 py-2 text-base rounded-md font-semibold"
        >
        <AddIcon/> Organization/Club
        </button>
        </div>
            </div>
        </form>
        <div className='py-10'>
           <Awards/>
        </div>
        <div className='py-3'>
            <Services/>
        </div>
        <div className="flex justify-between px-32 mt-12">
        <button  className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom"
        onClick={onPrevious}
        >
          <div className="text-gradient">Back</div>
        </button>
        <button  className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
        onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default ExtraCurricular
       

       
        
       

