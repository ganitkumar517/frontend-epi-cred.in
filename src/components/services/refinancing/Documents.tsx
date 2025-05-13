import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Documents = () => {
  return (
    <div className='mt-16'>
            <h2 className='text-2xl  md:text-3xl  font-bold text-center'>
            Documents required For   <span className='text-gradient'> Education Loan Refinancing</span>
      </h2>
      <div className="flex flex-col gap-10 xl:px-24 px-4 mt-10 font-light">
  <p className="md:text-base lg:text-xl text-sm">
    Listed are the required documents students need to provide for refinancing their education loans: 
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    {[
      "Loan Application Form  ",
      "Documents from Previous Lender ",
      "Passport Photographs ",
      "KYC of both Student and Co-Applicant",
      "Collateral Documents (for Secured Loan) ",
      "Proof of Identity (Driving Licence/Passport/Aadhaar/PAN)",
      "Proof of Residence (Driving Licence/Passport/Aadhaar/PAN)",
      "Financial Documents of Student or Co-Applicant",
      "Proof of Income such as Salary Slips"
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4">
        <SendIcon className="text-[#1F3F77] mt-1" />
        <p className="md:text-base lg:text-xl text-sm">{text}</p>
      </div>
    ))}
  </div>
</div>


    </div>
  )
}

export default Documents