import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MajorBenefits = () => {
  return (
    <div>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
        Major Benefits of Taking an
        <span className='text-gradient'> Education Loan from Leap Finance</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
        Leap Finance understands the needs of students, and this is why they provide a lot of benefits to the applicants so that they can achieve their dream of studying abroad. Here are some major benefits of taking a Leap Finance Education Loan:
      </p>
      <div className='lg:px-20 md:px-10 px-4'>
        <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
          <div className="grid grid-cols-1  gap-4">
            {[
              "Interest rates start from 8.45% only, which is lower than many competitors.",
              "Each applicant gets a personalized loan offer so that it fits their individual needs.",
              "Leap Finance does not ask for usually do not ask for any collateral.",
              "Leap Finance also provides up to 100% coverage of tuition and living costs so that you can live without any worry and just focus on your studies."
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

export default MajorBenefits
