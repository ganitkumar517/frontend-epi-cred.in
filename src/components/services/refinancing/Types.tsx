import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';

const Types = () => {
  const loanTypes = [
    {
      title: "From a secured to another secured source ",
      description: "When you transfer your secured loan (backed by collateral) to another secured loan plan that would also require collateral. Do not worry you do not need to put up a new asset as collateral. The original documents of the collateral will no longer be in your hands. The entire process is feasible and is done through Xerox copies of the documents instead of the original papers.",
    },
    {
      title: "From an unsecured to a secured loan",
      description: "Many students initially opt for an unsecured loan because of private banks or NBFCs as they do not require collateral hence making the process of documentation and verification relatively faster. While the loan disbursement process is faster the drawback is higher interest rates by NBFC or lesser loan amounts of private banks. This is where transferring your loan to a secured plan is beneficial. When you offer any collateral, you can usually get a lowered interest rate, especially from public banks. This will also lower your monthly EMI payments, thus saving you thousands!",
    },
    {
      title: " From a secured to an unsecured plan ",
      description: "This type of loan transfer is quite rare because the new unsecured plan typically comes at a higher interest rate. This might happen because the collateral (such as property or fixed deposit) is being sold off! Owners of collateral might benefit from selling it or they are simply not in a position to take care of it. In such cases, students are advised to be cautious before switching to an unsecured plan.",
    },
    {
      title: "From an unsecured to an unsecured plan ",
      description: "Students who had initially opted for an unsecured loan from NBFC might switch to another secured plan offering them more favourable loan terms like tax benefits. If they switch to an unsecured loan from a private bank, they can save taxes according to Section 80E. The interest paid on the education loan can be deducted from the entire income amount under the law.",
    },
  ];

  return (
    <div className='mt-12 '>
      <h2 className='lg:text-2xl md:text-xl text-base font-bold text-center'>
        Types Of <span className='text-gradient'>Student Loan Transfer</span>
      </h2>

      <div className="flex flex-col md:gap-6 gap-5 lg:px-20 md:px-10 px-4 ">
        <p className='md:text-sm text-xs font-light py-6'>There are four types of study loan transfers.  </p>

        {loanTypes.map((item, index) => (
          <div key={index} className="flex items-start justify-start gap-4">
            <SendIcon className="text-[#1F3F77] mt-0.5 w-5 h-5" />
            <div>
              <p className="md:text-sm text-xs font-medium">{item.title}</p>
              <p className="md:text-sm text-xs  mt-1 font-light">{item.description}</p>
            </div>
          </div>
        ))}
        <p className='md:text-sm text-xs font-light'>Refinancing can be a smart financial move. Students can opt for it to reduce their loan burden.  </p>
      </div>
    </div>
  );
};

export default Types;
