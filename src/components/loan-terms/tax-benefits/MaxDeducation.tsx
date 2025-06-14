import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MaxDeduction = () => {


    return (
        <div className='flex flex-col justify-center gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className="md:text-xl lg:text-2xl text-base   font-bold text-center">
                What Is the Maximum Deduction
                <span className="text-gradient"> Allowed Under Section 80E?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                There is no maximum limit on the amount of interest that can be claimed as a deductible expense. This makes Section 80E especially valuable for students pursuing expensive courses of study, including an MBA, MS, MBBS, or foreign studies, where interest payments can be high.
            </p>
            <p className="md:text-sm text-xs  font-light">
                This unlimited deduction on interest paid makes it a powerful education loan interest tax benefit, especially for those with long-term or high-value loans.
            </p>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6 '>
                Who Is Eligible to Claim    <span className='text-gradient'>Deductions Under Section 80E? </span>
            </h2>
            <p className='md:text-sm text-xs font-light'>The following criteria must be met to claim education loan income tax benefits under Section 80E:</p>
            <div className="flex flex-col gap-6 ">
                <div className="grid grid-cols-1 gap-4 rounded-lg  p-4" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>
                    {[
                        <div className="flex flex-col gap-4 w-full">
                            <p>The taxpayer should be an individual (not a Hindu Undivided Family or a company)</p>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p>The loan must be taken from a recognized lender.</p>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p>The loan must be used to fund higher education for:</p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-full md:max-w-[810px] justify-between font-semibold">
                                <p>→ Self </p>
                                <p>→ Spouse  </p>
                                <p>→ Children</p>
                                <p>→ A student for whom you are a legal guardian</p>
                            </div>,
                            <div className="flex flex-col gap-4 w-full">
                                <p>The deduction applies only to interest payments, not the principal</p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h2 className="md:text-xl lg:text-2xl text-base mt-6  font-bold text-center">
                When Can You Claim Tax Benefits
                <span className="text-gradient"> on Education Loans Under Section 80E?</span>
            </h2>
            <p className="md:text-sm text-xs  font-light">
                You can claim education loan tax benefits only after you begin to repay your education loan. So, in simple words, deduction starts from the financial year in which you make your first EMI.
            </p>
            <p className="md:text-sm text-xs  font-light">
                Let’s say, you complete your course in 2024. After that, you start repaying your education loan (interest) in 2024 only. So, you can claim the tax deduction of interest paid from the year of assessment 2025-26 onwards for a maximum period of 8 years, or when the interest is fully repaid.
            </p>
        </div >
    );
};

export default MaxDeduction