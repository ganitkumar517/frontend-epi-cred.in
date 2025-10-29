import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Documentation = () => {


  return (
    <div className='mt-16'>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        Documentation Checklist for   <span className='text-gradient'>InCred Student Loans  </span>
      </h2>

      <div className="flex flex-col gap-6  lg:px-20 md:px-10 px-4 ">
        <p className='md:text-sm text-xs font-light py-6'>You will need to submit a set of documents when applying for InCred Finance education loan. Here is the complete list:  </p>

        <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
          <p className='md:text-sm text-xs font-semibold'>Documents from the Applicant (Student) </p>
          {[
            "Address proof",
            "Admission letter or offer letter from the institution ",
            "Completed application form",
            "Passport-size photographs",
            "Identity proof (Aadhaar/PAN/Passport/Driving License)",
            "Academic records (10th, 12th, graduation, etc.)",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4 font-light">
              <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
          <p className='md:text-sm text-xs font-semibold'>Documents from the Co-applicant (Parent/Guardian)</p>
          {[
            "Income proof (latest salary slips or IT returns)",
            "Identity and address proof",
            "Bank account statement (last 6 months) ",
            "Proof of relationship with the applicant ",
          ].map((text, index) => (
            <div key={index} className="flex items-center gap-4 font-light">
              <SendIcon className="text-[#660038]  mt-0.5 w-4 h-4" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1   gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
          <p className='md:text-sm text-xs font-semibold'>Collateral Documents (only if it’s a secured loan) </p>
          {[
            "Property valuation report (by approved valuer)",
            "Title deed",
            "Property ownership papers",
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

export default Documentation;
