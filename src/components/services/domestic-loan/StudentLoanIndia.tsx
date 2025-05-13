import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const StudentLoanIndia = () => {
  const loanTypes = [
    {
      title: "Banks",
      description: "The first category is banks, which includes public sector and private sector banks. The first choice for Indian students is public sector banks because they charge lower interest rates and are backed by the government. .",
    },
    {
      title: "NBFC’s",
      description: "MThere are NBFCs, and these are popular for education loans. The reason is that NBFCs usually have less complex terms and, in most cases, do not require any collateral. So, if you are looking for a study loan in India but do not have collateral, NBFCs could be the feasible option. ",
    },
  ];

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
      Student Loan In India:  <span className='text-gradient'>Type Of Lenders</span>
      </h2>

      <div className="flex flex-col gap-10 xl:px-24 px-4 mt-10">
        <p className='md:text-base lg:text-xl text-sm font-light'>As an Indian student trying to get financial assistance, you will come across two types of lenders for your loan.</p>

        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-1" />
            <div>
              <p className="md:text-base lg:text-xl text-sm font-medium">{item.title}</p>
              <p className="text-sm md:text-base text-[#555] mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentLoanIndia;
