import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const FactorsRefinance = () => {
  const loanTypes = [
    {
      title: "Interest Rate: Fixed Vs Variable",
      description: "Students typically have two options to choose from fixed-rate APR (Annual Percentage Rate) and variable interest rate. With fixed rate APR, the interest rate remains the same throughout your loan term. Variable interest- rates can fluctuate with market changes. Students who prefer consistency and stability can opt for fixed-rate APR. However, if you’re comfortable with some risk and are aiming to save on interest at the start of your loan term, a variable rate could be a good fit. Use our simple EMI-calculator to figure out your monthly instalments. All you need to do is enter your loan amount, expected interest rate and loan tenure in months! We give you an estimated number to prepare for your future better.",
    },
    {
      title: "Repayment Strategy",
      description: "Students can restructure not only their loan terms but also their repayment strategy. If you opt for a longer loan tenure, you can consider repaying more than the minimum monthly EMI to pay off the principal faster. When the principal amount is lowered the interest you pay over the years is reduced drastically.",
    },
    {
      title: " Loan Term ",
      description: "The loan term has a direct impact on both your monthly payment and the total interest you will pay. Students can choose between a shorter and a longer loan term. With a shorter loan term, you can typically secure a lower interest rate thus effectively reducing the amount you will pay in interest over the years. However, you need to make a higher monthly EMI payment. If you want to pay off your loan faster and save money on interest, a shorter term may be the right choice. Longer loan terms offer budget flexibility and lower monthly payments.",
    },
    {
      title: "Other Charges",
      description: "Students are advised to keep an eye out for the foreclosure amount often charged. Along with the foreclosure amount you need to pay your previous lender you also need to pay the processing fee for your newly refinanced loan with a new lender.",
    },
  ];

  return (
    <div className='mt-24'>
      <h2 className='lg:text-2xl md:text-xl text-base font-bold text-center'>
        Factors To Consider while  <span className='text-gradient'>Refinancing Your Education Loan</span>
      </h2>

      <div className="flex flex-col md:gap-6 gap-5 lg:px-20 md:px-10 px-4 ">
        <p className='md:text-sm py-6 text-xs font-light'>While selecting a lender students need to keep in mind two important factors: interest rate and repayment policies. Choosing the correct lender based on these two factors can considerably reduce the amount you need to repay.  </p>

        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start justify-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
            <div>
              <p className="md:text-sm  text-xs font-bold">{item.title}</p>
              <p className="md:text-sm  text-xs text-[#555] mt-1 font-light">{item.description}</p>
            </div>
          </div>
        ))}
        <p className='md:text-sm  text-xs font-light'>Do you want a stress-free transition from one study loan to a better loan? Talk to our experts at EpiCred today and let them handle everything. From researching a new lender to closure of your old loan our experts are there for you every step of the way.</p>
        <div className='flex flex-col justify-center items-center mt-10'>
          <a href='#form'>
            <button
              className="shin bg-custom-effect p-2 w-[160px] sm:w-[180px] rounded-lg text-white font-bold hover:scale-105 transition-custom"
            >
              Talk to our Expert
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FactorsRefinance;
