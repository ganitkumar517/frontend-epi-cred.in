import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const CoursesEligible = () => {


  return (
    <div className='mt-16 lg:px-20 md:px-10 px-4'>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        Courses Eligible for  <span className='text-gradient'>Avanse Education Loan</span>
      </h2>

      <div className="flex flex-col gap-6 ">
        <p className='md:text-sm text-xs font-light py-6'>Avanse Finacial Services offers education loans for a wide range of programs and universities. Students pursuing the following courses are eligible for an abroad education loan by Avanse : </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "STEM Courses",
            "Post Graduate Program",
            "Job Oriented Technical and Vocational Courses",
          ].map((text, index) => (
            <div key={index} className="flex items-start justify-start gap-4">
              <SendIcon className="text-[#1F3F77] mt-0.5 md:w-5 md:h-5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
        <p className='md:text-sm text-xs'>Students must note that all courses and universities must be pre-approved by Avanse.  </p>
      </div>
    </div>
  );
};

export default CoursesEligible;
