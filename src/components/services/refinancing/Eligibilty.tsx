import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Eligibilty = () => {
  return (
    <div className='mt-16'>
            <h2 className='text-2xl  md:text-3xl  font-bold text-center'>
            Eligibility Criteria Of   <span className='text-gradient'> Education Loan Refinancing</span>
      </h2>
      <div className="flex flex-col gap-10  xl:px-24 px-4 mt-10 font-light">
        <p className='md:text-base lg:text-xl text-sm'>Lenders often take into consideration factors like credit score, outstanding loan amount, employment history, and financial stability before refinancing your education loan. Make sure to verify whether you meet the eligibility criteria before refinancing your study loan.</p>
        <p className='text-center font-semibold lg:text-2xl md:text-xl text-base ' >List Are A Few Common Criteria</p>
  {[
    "Students must have an existing education loan either for studies abroad or in India.",
    "A Students must have completed their program and start repayment for the education loan. This implies that there is no outstanding loan disbursement from the previous lender.  ",
    "Working professionals who are still repaying their study loan can opt for refinancing it.",
    "Lenders have a maximum and minimum limit for refinancing your education loan. ",
  ].map((text, index) => (
    <div key={index} className="flex items-center gap-4">
      <SendIcon className="text-[#1F3F77] mt-1" />
      <p className="md:text-base lg:text-xl text-sm">{text}</p>
    </div>
  ))}
  <p className='md:text-base lg:text-xl text-sm'><strong>For example:</strong> SBI has a takeover policy with a minimum amount of 10 lakhs and a maximum amount of 3 crores.</p>
</div>

    </div>
  )
}

export default Eligibilty