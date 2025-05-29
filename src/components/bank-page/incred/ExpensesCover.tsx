import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const ExpensesCover = () => {


  return (
    <div className='mt-12'>
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        What Expenses Are Covered by   <span className='text-gradient'>InCred Education Loans?</span>
      </h2>

      <div className="flex flex-col  lg:px-20 md:px-10 px-4 py-6">
        <p className='md:text-sm text-xs font-light text-justify'>It is always very important to understand what the expenses are covered in your education loan for studies abroad. Before applying, you should calculate how much amount you can invest yourself and how much you will need as a loan. Here is the list of expenses that are covered in an education loan provided by InCred Finance:  </p>

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-6 gap-5 py-6">
          {[
            "Your living expenses",
            "Your health insurance",
            "Your tuition fees",
            "Visa-related expenses ",
            "Travel expenses",
            "Books and study material expenses ",
          ].map((text, index) => (
            <div key={index} className="flex items-start justify-start gap-4">
              <SendIcon className="text-[#1F3F77] mt-0.5  w-5 h-5" />
              <p className="md:text-sm text-xs">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpensesCover;
