import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Repayment Terms and   <span className='text-gradient'>  Moratorium Period  </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>When choosing a lender for your education loan, it is important to consider the repayment structure. Applicants should pay attention to the repayment tenure and the availability of moratorium repayment options. Lenders offer various repayment plans, including partial simple interest (PSI), simple interest (SI), and equated monthly instalments (EMI).</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Repayment policies are different for different lenders.  Understanding and comparing repayment policies is crucial for financial planning. Most students know that education loan borrowers are entitled to a moratorium period (the duration of their course and a grace period of 6 months up to a year).",
                            "It is important to make a note whether your lender allows a simple interest repayment during the moratorium period or will the interest accrue during this period be added to the total loan amount.",
                            <p>Applicants can repay their education loans through various methods as supported by their lenders. Online banking, demand drafts, and post-dated cheques are some of the ways borrowers can repay the lenders. The most common one is the <span className='font-semibold'>Electronic Clearing Service (ECS)</span>E, which automatically deducts the monthly EMI payment from the borrower's account.</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default RepaymentTerms
