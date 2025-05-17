import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const RepaymentTerms = () => {
  const loanTypes = [
    {
      title: "Interest Servicing During Course",
      description: "Students can pay the interest accrued throughout their course so that the principal amount does not increase once they graduate.",
    },
    {
      title: "Partial Interest Servicing",
      description: "Students can make partial interest payments so that the total principal amount does not increase as much.",
    },
    {
      title: " EMI Repayment During Course",
      description: "Students can start an early repayment plan with a monthly EMI deposit while they are studying.",
    },
    {
      title: "EMI Repayment After Moratorium",
      description: "Students can start their repayment plan after the moratorium period so that they have an opportunity to start their careers.",
    },
    {
        title: "Step-Up Repayment Facility",
        description: "Students can gradually increase the monthly EMI amounts as their salary increases over the years to pay off the debt quickly.",
      },
  ];

  return (
    <div className='mt-16'>
      <h2 className='text-2xl md:text-3xl font-bold text-center'>
        <span className='text-gradient'>Avanse Education Loan</span> Repayment Terms
      </h2>

      <div className="flex flex-col gap-10  lg:px-20 md:px-10 px-4 mt-10">
      <p className='md:text-base lg:text-xl text-sm font-light'>Avanse’s student-centric loans offer two repayment tenures. Students can choose from either one depending on their financial needs.</p>
      <div className='flex flex-col md:flex-row md:gap-10 gap-5'>
        <div className='flex gap-2 md:text-base text-sm'>
        <SendIcon/>
        <p className='md:text-base text-sm'><strong>Minimum Tenure: </strong>12 Months</p>
        </div>
        <div className='flex gap-2 md:text-base text-sm'>
        <SendIcon />
        <p><strong>Maximum Tenure: </strong>15 Years</p>
        </div>
      </div>
        <p className='md:text-base lg:text-xl text-sm font-light'>Students can also benefit from a grace period of 6 months from the day they finish their studies or 3 months from the first day of their employment.</p>
       <p className='md:text-base lg:text-xl text-sm font-light my-2'>Now that you know about the repayment tenure let’s look at the various repayment options offered by Avanse:</p>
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

export default RepaymentTerms;
