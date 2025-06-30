import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TaxDeduction = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tax Deduction
                <span className='text-gradient'> on Interest Payments </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>It can be costly to repay an education loan, but you can really lower that cost with some tax relief in accordance with Section 80E of the Income Tax Act of 1961. Below is a basic overview of how the repayment and the tax relief really work. </p>
            <p className='md:text-sm text-xs    font-light'>Section 80E allows a deduction of interest on education loans availed for study alone. The interest part of the repayment of the loan is deductible alone, and not repayment of the original amount. Interestingly, there is no limit on the aggregate interest that can be deducted.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Tax deductions are permitted for a maximum of eight years, either from the start of the repayment of the loan or from the date of the final payment of all the interest, whichever is earlier. Therefore, if the loan is repaid within six years, deductions can be permitted for six years.",
                            "The information provided is for general guidance only. Loan terms vary by lender. Read the loan agreement carefully before accepting to understand the terms, interest rates, and repayment obligations."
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

export default TaxDeduction
