import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const KeyBenefits = () => {
  const loanTypes = [
    {
      title: "Fast Loan Approval & Sanction",
      description: "If all your paperwork is in order your overseas study loan is approved and sanctioned within 72 hours by Avanse.",
    },
    {
      title: "100% loan coverage",
      description: "Abroad education loan by Avanse covers 100% of your education costs including tuition fees, utilities costs, airfare costs, and accommodation.",
    },
    {
      title: " Long Repayment Tenure",
      description: "Students can opt for a long repayment tenure of up to 15 years including the moratorium period to repay their education loan.",
    },
    {
      title: "No Upper Limit",
      description: "Avanse does not have a ceiling loan amount and can cover 100% of your abroad study expenses.",
    },
    {
      title: "Score-Based Benefits",
      description: "Avanse offers competitive interest rates based on academic track records and scores.",
    },
    {
      title: "Customized Loan",
      description: "Students can customize their education loans increasing or decreasing their loan amount, tenure, and repayment EMI with Avanse based on their financial needs.",
    },
    {
      title: "End-to-End Support",
      description: "With Avanse students can get financial guidance and support throughout their journey and make an informed decision about their financial and academic future.",
    },
  ];

  return (
    <div className='mt-16 lg:px-20 md:px-10 px-4'>
      <h2 className='lg:text-2xl md:text-xl text-base font-bold text-center'>
        Key Benefits of <span className='text-gradient'>Avanse Financial Services</span>
      </h2>

      <div className="flex flex-col gap-6 ">
        <p className='md:text-sm text-xs font-light py-6'>With an abroad education loan by Avanse Financial Services international students get many benefits  </p>

        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start justify-start gap-4">
            <SendIcon className="text-[#1F3F77] md:w-5 md:h-5 w-4 h-4 mt-1" />
            <div>
              <h3 className="md:text-base  text-sm font-bold text-[#02347D]">{item.title}</h3>
              <p className="md:text-sm text-xs text-[#555] mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyBenefits;
