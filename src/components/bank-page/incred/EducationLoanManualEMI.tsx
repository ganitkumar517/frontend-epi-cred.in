import React from 'react';
import ToolService from '../avanse/ToolService';
import SendIcon from '@mui/icons-material/Send';

const EducationLoanManualEMI = () => {
  return (
    <div className="lg:px-20 md:px-10 px-4 mt-10 p text-gray-800">
              <h2 className='text-2xl md:text-3xl font-bold text-center'>
              How to Calculate EMI for Your     <span className='text-gradient'>InCred Education Loan?</span>
      </h2>
      <p className="md:text-base text-sm font-light my-6">
      There are two ways to calculate your EMI on your education loan. Either you calculate it through online loan EMI tool or use manual formula. We do have an EMI calculator to calculate your education loan so you can check it out. Here is the manual formula:
      </p>

      <p className="mb-4">
        What the letters mean:
        <br />
        <strong>P</strong> = Loan amount (how much you borrow)
        <br />
        <strong>R</strong> = Monthly interest rate <br />
        (Yearly interest rate ÷ 12 ÷ 100)
        <br />
        <strong>N</strong> = Number of months (Loan tenure in months)
      </p>

      <p className="mb-4">
        Let’s say: <br />
        You borrow <strong>₹10,00,000</strong>
        <br />
        Interest rate is <strong>12%</strong> per year
        <br />
        You want to repay in <strong>10 years</strong> (120 months)
      </p>

      {/* Step 1 */}
      <div className="border-l-4 border-[#07007D]  p-4 rounded-lg mb-4 " style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <h3 className="text-lg font-semibold mb-2">Step 1: Convert interest rate to monthly</h3>
        <ul className="list-disc pl-5 mb-2 text-sm">
          <li>12% per year →</li>
          <li>12 ÷ 12 = 1% per month</li>
          <li>Then, convert to decimal: 1 ÷ 100 = 0.01</li>
        </ul>
        <p>So, <strong>R = 0.01</strong></p>
      </div>

      {/* Step 2 */}
      <div className="border-l-4 border-[#07007D]  p-4 rounded-lg mb-4 " style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <h3 className="text-lg font-semibold mb-2">Step 2: Convert loan term to months</h3>
        <p>
          10 years × 12 = 120 months <br />
          So, <strong>N = 120</strong>
        </p>
      </div>

      {/* Step 3 */}
      <div className="border-l-4 border-[#07007D]  p-4 rounded-lg mb-4 " style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
        <h3 className="text-lg font-semibold mb-2">Step 3: Plug values into formula</h3>
        <p className="mb-2">
          EMI = [10,00,000 × 0.01 × (1 + 0.01)<sup>120</sup>] / [(1 + 0.01)<sup>120</sup> − 1]
        </p>
        <p className="font-semibold">EMI: ₹14,347 per month</p>
      </div>

      <div className="text-sm text-gray-600 mt-6">
        <p><strong>Notes:</strong></p>
        <p>This is just an estimate.</p>
        <p>
          Final EMI depends on your actual loan terms (like moratorium period, fees, etc.)
        </p>
        <p>You can also use our EMI calculator to save time.</p>
      </div>
      <ToolService/>
      <p className="md:text-base text-sm font-light my-12">
      InCred Finance provides flexible terms for repayment of the education loan, depending upon the financial requirement of the students. The complete information of the repayment terms of InCred's education loan is as below: 
      </p>
      <div className="grid grid-cols-1  gap-10 rounded-lg border-l-4 border-[#07007D] p-4" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
            <p className='text-xl font-normal'>Repayment Tenure</p>
    {[
      "Maximum Tenure: Up to 15 years. So, you will get ample time to repay the loan after completing your studies ",
      "Minimum Tenure: Minimum tenure is typically 10 years ",
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4 font-light">
        <SendIcon className="text-[#1F3F77] mt-1" />
        <p className="md:text-base text-sm">{text}</p>
      </div>
    ))}
  </div>
  <div className="grid grid-cols-1  gap-10 rounded-lg border-l-4 border-[#07007D] p-4 mt-6" style={{ background: 'linear-gradient(90deg, #EDF4FF 0%, #F7FAFF 100%)' }}>
            <p className='text-xl font-normal'>Moratorium Period </p>
    {[
      "The moratorium period includes the course duration plus an additional 6 to 12 months. This will help you to focus on your studies without immediate repayment obligations ",
    ].map((text, index) => (
      <div key={index} className="flex items-center gap-4 font-light">
        <SendIcon className="text-[#1F3F77] mt-1" />
        <p className="md:text-base text-sm">{text}</p>
      </div>
    ))}
  </div>
    </div>
  );
};

export default EducationLoanManualEMI;
