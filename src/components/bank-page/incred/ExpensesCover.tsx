import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const ExpensesCover = () => {
  

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
      What Expenses Are Covered by   <span className='text-gradient'>InCred Education Loans?</span>
      </h2>

      <div className="flex flex-col gap-10 lg:px-20 md:px-10 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light text-justify'>It is always very important to understand what the expenses are covered in your education loan for studies abroad. Before applying, you should calculate how much amount you can invest yourself and how much you will need as a loan. Here is the list of expenses that are covered in an education loan provided by InCred Finance:  </p>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 gap-5">
    {[
      "Your living expenses",
      "Your tuition fees",
      "Travel expenses",
      "Your health insurance",
      "Visa-related expenses ",
      "Books and study material expenses ",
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

export default ExpensesCover;
