import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const MajorBenefits = () => {
  

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
      Major Benefits of Taking and    <span className='text-gradient'>Education Loan from InCred Finance</span>
      </h2>

      <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light'>InCred is a popular choice among students when it comes to education loan and there are multiple reasons for it. Here are some main benefits:</p>

        <div className="grid grid-cols-1  gap-10">
    {[
      "With InCred finance, you can get up to 100% education loan",
      "An education loan covers your all expenses from tuition fees to travel expenses",
      "You will also get flexible repayment terms that are up to 15 years.",
      "There are no prepayment charges. You can repay your education loan early without paying anything extra or a penalty.",
      "You also get a moratorium period of 12 months after completing your course.",
      "You can get loans to study in any country.",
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

export default MajorBenefits;
