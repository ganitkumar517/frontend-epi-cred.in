import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const CoursesEligible = () => {
  

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
      Courses Eligible for  <span className='text-gradient'>Avanse Education Loan</span>
      </h2>

      <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light'>Avanse Finacial Services offers education loans for a wide range of programs and universities. Students pursuing the following courses are eligible for an abroad education loan by Avanse : </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {[
      "STEM Courses",
      "Post Graduate Program",
      "Job Oriented Technical and Vocational Courses",
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4">
        <SendIcon className="text-[#1F3F77] mt-1" />
        <p className="md:text-base lg:text-xl text-sm">{text}</p>
      </div>
    ))}
  </div>
        <p className='md:text-base lg:text-xl text-sm'>Students must note that all courses and universities must be pre-approved by Avanse.  </p>
      </div>
    </div>
  );
};

export default CoursesEligible;
