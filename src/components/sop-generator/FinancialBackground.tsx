'use client'

import React from 'react';


const FinancialBackground = ({ onNext, onPrevious }: { onNext: () => void, onPrevious: () => void }) => {
 

  return (
    <div className='py-16'>
      <div className='flex justify-center items-center gap-24 '>
        <h1 className='text-4xl text-[#020238] font-bold'>Financial Background & Challenges</h1>
        <p className='text-[#DA00FF] text-base pl-12 pt-3 font-semibold'>Step 4 <span className='text-[#E6E6E6]'>of 10</span> </p>
      </div>
    <div className=" py-7 rounded-2xl w-[900px] ml-12  mt-8 px-14" style={{ boxShadow: '0px 8px 32px 0px rgba(68, 121, 206, 0.16)'}}>
      <div className='py-5 '>
              <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">Have you faced financial challenges in pursuing your education?<span className='text-red-700'>*</span> </label>
              <select className=" border border-gray-300 text-[#969696] text-base block w-[735px] h-[50px] outline-none px-2 rounded-xl">
                <option selected>Select Yes/No</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                </select>
            </div>
            <div className='py-5 '>
              <label className="block mb-6 text-base font-sarabun font-semibold text-[#02347D]">If yes, how did you manage or overcome them? </label>
              <select className=" border border-gray-300 text-[#969696] text-base block w-[735px] h-[50px] outline-none px-2 rounded-xl">
                <option selected>Select an option</option>
                <option value="Scholarships">Scholarships</option>
                <option value="Part-time Jobs">Part-time Jobs</option>
                <option value="Loans">Loans</option>
                <option value="Family Support">Family Support</option>
                </select>
            </div>

     
    </div>
    <div className="flex justify-between mt-8 px-32">
        <button className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom" onClick={onPrevious}>
          <div className="text-gradient">Previous</div>
        </button>
        <button  className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom"
        onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default FinancialBackground;