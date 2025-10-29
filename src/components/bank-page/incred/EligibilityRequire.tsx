import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const EligibleRequire = () => {


  return (
    <div className='mt-12'>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        Eligibility Requirements for Securing    <span className='text-gradient'>an InCred Education Loan</span>
      </h2>

      <div className="flex flex-col gap-6 lg:px-20 md:px-10 px-4 ">
        <p className='md:text-sm text-xs font-light py-6'>To apply for InCred’s Education Loan, you will need to fulfill some basic requirements. Now, if you are taking an unsecured loan, there will be specific requirements for co-applicant as well. Let’s list them down: </p>

        <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
          <p className='md:text-sm text-xs font-semibold'>Eligibility For Applicant</p>
          {[
            "You must be a citizen of India",
            "Your age should be in the range of 18 to 35 ",
            "You should have should have secured admission to a recognized educational institution for undergraduate, postgraduate, or doctoral programs, either in India or abroad",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4 font-light">
              <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1  gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
          <p className='md:text-sm text-xs font-semibold'>Eligibility for Co-applicant </p>
          {[
            "Your co-applicant should have a stable source of income and a good credit history.  ",
            "Your co-applicant must have an operational Indian bank account with cheque writing facilities. ",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4 font-light">
              <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
          <p className='md:text-sm text-xs font-semibold'>Collateral </p>
          {[
            "Depending on the loan amount and applicant profile, collateral may be required. InCred offers both secured (with collateral) and unsecured (without collateral) education loans. ",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4 font-light">
              <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EligibleRequire;
