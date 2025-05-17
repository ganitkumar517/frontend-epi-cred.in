import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const CoursesEligible = () => {
  

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
      Courses Eligible for   <span className='text-gradient'>InCred Finance Education Loan</span>
      </h2>

      <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light text-justify '>InCred Finance offers education loans that are suitable for a wide range of courses, thus funding various academic pursuits and professional aspirations. It is necessary that the chosen course and institution have the necessary approvals, authorizations, or accreditations from the respective authorities. Only loans for courses and institutions that have these are processed by InCred, thus ensuring the authenticity and quality of the sponsored education.</p>
        <p className='md:text-base lg:text-xl text-sm font-light py-5'>You can get an education loan for all the mainstream courses from InCred finance like: </p>
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 gap-5">
    {[
      "Undergraduate and Postgraduate Degrees",
      "MBA Programs",
      "Professional and Technical Courses",
      "STEM Programs",
      "Ph.D. And many more ",
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4">
        <SendIcon className="text-[#1F3F77] mt-1" />
        <p className="md:text-base lg:text-xl text-sm">{text}</p>
      </div>
    ))}
  </div>
      </div>
    </div>
  );
};

export default CoursesEligible;
