import React from 'react';
import ToolService from '../avanse/ToolService';
import SendIcon from '@mui/icons-material/Send';

const EducationLoanManualEMI = () => {
  return (
    <div className="lg:px-20 md:px-10 px-4 mt-12 p text-gray-800">
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
        How to Calculate EMI for Your     <span className='text-gradient'>InCred Education Loan?</span>
      </h2>
      <p className="md:text-sm text-xs font-light my-6">
        There are two ways to calculate your EMI on your education loan. Either you calculate it through online loan EMI tool or use manual formula. We do have an EMI calculator to calculate your education loan so you can check it out. Here is the manual formula:
      </p>

      <p className="mb-6 md:text-sm text-xs font-light">
        What the letters mean:
        <br />
        <strong className="inline-block mr-2 py-1">P= Loan amount</strong>(how much you borrow)
        <br />
        <strong className='inline-block py-1'>R= Monthly interest rate </strong>        (Yearly interest rate ÷ 12 ÷ 100)

        <br />
        <strong className='inline-block py-1'>N= Number of months </strong>  (Loan tenure in months)
      </p>

      <p className="mb-4 md:text-sm text-xs font-light">
        Now, follow these steps: <br />
        Let's say: <br />
        You borrow ₹10,00,000
        <br />
        Interest rate is 12% per year
        <br />
        You want to repay in 10 years (120 months)
      </p>

      {/* Step 1 */}
      <div className="border-l-4 border-[#07007D]  p-4 rounded-lg mb-9 mt-6" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <h3 className="text-base font-semibold mb-2">Step 1: Convert interest rate to monthly</h3>
        <div className='flex gap-1'>
          <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
          <ul className=" pl-5 mb-2 md:text-sm text-xs">
            <li>12% per year →</li>
            <li>12 ÷ 12 = 1% per month</li>
            <li>Then, convert to decimal: 1 ÷ 100 = 0.01</li>
            <p className='mt-4'>So, R = 0.01</p>
          </ul>

        </div>

      </div>

      {/* Step 2 */}
      <div className="border-l-4 border-[#07007D]  p-4 rounded-lg mb-9" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <h3 className="text-base font-semibold mb-2">Step 2: Convert loan term to months</h3>
        <div className='flex gap-1'>
          <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
          <p className='pl-5 md:text-sm text-xs'>
            10 years × 12 = 120 months <br />
            So, N = 120
          </p>
        </div>

      </div>

      {/* Step 3 */}
      <div className="border-l-4 border-[#07007D]  p-4 rounded-lg mb-9" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <h3 className="text-base font-semibold mb-2">Step 3: Plug values into formula</h3>
        <div className='flex gap-1'>
          <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
          <div className='pl-5'>
            <p className="mb-2 md:text-sm text-xs ">
              EMI = [10,00,000 × 0.01 × (1 + 0.01)<sup>120</sup>] / [(1 + 0.01)<sup>120</sup> − 1]
            </p>
            <p className="mb-2 md:text-sm text-xs ">EMI: ₹14,347 per month</p>
          </div>
        </div>


      </div>

      <div className="text-sm text-gray-600 mt-6">
        <p><strong>Notes:</strong></p>
        <p>This is just an estimate.</p>
        <p>
          Final EMI depends on your actual loan terms (like moratorium period, fees, etc.)
        </p>
        <p>You can also use our EMI calculator to save time.</p>
      </div>
      <ToolService />
      <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-12'>
        Repayment Terms of
        <span className='text-gradient'> InCred Education Loans</span>
      </h2>
      <p className="md:text-sm text-xs font-light my-6">
        InCred Finance provides flexible terms for repayment of the education loan, depending upon the financial requirement of the students. The complete information of the repayment terms of InCred's education loan is as below:
      </p>
      <div className="grid grid-cols-1  gap-3 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <p className='text-base font-normal'>Repayment Tenure</p>
        {[
          <p><strong className='font-semibold'>Maximum Tenure:</strong> Up to 15 years. So, you will get ample time to repay the loan after completing your studies </p>,
          <p><strong className='font-semibold'>Minimum Tenure:</strong> Minimum tenure is typically 10 years </p>,
        ].map((text, index) => (
          <div key={index} className="flex items-center gap-4 font-light">
            <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
            <p className="md:text-sm text-xs">{text}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1  gap-3 rounded-lg border-l-4 border-[#07007D] p-4 mt-6" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <p className='text-base font-normal'>Moratorium Period </p>
        {[
          "The moratorium period includes the course duration plus an additional 6 to 12 months. This will help you to focus on your studies without immediate repayment obligations ",
        ].map((text, index) => (
          <div key={index} className="flex items-center gap-4 font-light">
            <SendIcon className="text-[#660038] mt-0.5 w-4 h-4" />
            <p className="md:text-sm text-xs">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationLoanManualEMI;
