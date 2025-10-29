import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const CoursesEligible = () => {


  return (
    <div className='mt-12'>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        Courses Eligible for   <span className='text-gradient'>InCred Finance Education Loan</span>
      </h2>

      <div className="flex flex-col  lg:px-20 md:px-10 px-4 py-6 ">
        <p className='md:text-sm text-xs font-light text-justify '>InCred Finance offers education loans that are suitable for a wide range of courses, thus funding various academic pursuits and professional aspirations. It is necessary that the chosen course and institution have the necessary approvals, authorizations, or accreditations from the respective authorities. Only loans for courses and institutions that have these are processed by InCred, thus ensuring the authenticity and quality of the sponsored education.</p>
        <p className='md:text-sm text-xs font-light py-3'>You can get an education loan for all the mainstream courses from InCred finance like: </p>
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-5 py-3">
          {[
            "Undergraduate and Postgraduate Degrees",
            "STEM Programs",
            "MBA Programs",
            "Ph.D. And many more ",
            "Professional and Technical Courses",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4">
              <SendIcon className="text-[#1F3F77] mt-0.5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoursesEligible;
