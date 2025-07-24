import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const CourseEligible = () => {
  return (
    <div>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
        Courses Eligible for
        <span className='text-gradient'> Leap Finance Education Loan</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
        Leap Finance student loans are primarily for students pursuing full-time Master's and advanced courses at qualifying institutions. The following are the most important eligibility conditions for the courses:
      </p>
      <div className='lg:px-20 md:px-10 px-4'>
        <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
          <div className="grid grid-cols-1  gap-4">
            {[
              "The course must be a professional or technical program, typically at the master's level or above.",
              "The student must have secured admission or be applying for admission to an eligible university located in one of the states supported by Leap Finance.",
              "The course should be full-time; part-time or diploma courses are generally not covered.",
            ].map((text, index) => (
              <div key={index} className="flex items-center gap-4">
                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                <p className="md:text-sm text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseEligible
