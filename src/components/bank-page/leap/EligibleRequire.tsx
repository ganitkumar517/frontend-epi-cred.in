import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const EligibleRequire = () => {
  return (
    <div>
      <h2 className='md:text-xl lg:text-2xl text-base text-[#3A3A3A] py-4 font-bold text-center mt-16'>
        Eligibility Requirements for Securing a
        <span className='text-gradient'> Leap Finance Education Loan</span>
      </h2>
      <p className='text-[#3A3A3A] text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-9'>
        Here are some criteria that an applicant should meet to get an education loan from Leap Finance:
      </p>
      <div className='lg:px-20 md:px-10 px-4'>
        <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
          <div className="grid grid-cols-1  gap-4">
            {[
              "You need to be above the age of 18 years.",
              "You should have been accepted at the university or are applying for master's level and above at the Universities and courses supported by Leap Finance.",
              "A co-signer is required to share the loan repayment.",
              "You can apply even if your university application is still pending. Just keep in mind that they will only approve the loan amount after you send us the acceptance letter."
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

export default EligibleRequire
