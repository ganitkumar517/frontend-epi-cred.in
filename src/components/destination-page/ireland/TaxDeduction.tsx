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
            <p className='md:text-sm text-xs    font-light'>Section 80E will give you a deduction for interest on education loans taken for the exclusive purpose of studying further. The deduction is allowed only for the interest component of the repayment of the loan and not for repayment of the principal. Interestingly, there is no limit on the overall interest that may be deducted.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Duration of Benefits</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "You can take the tax deduction for a maximum period of eight years from the date you start repaying the loan or from the date you have repaid all the interest, whichever is earlier. So, if you repay the loan in six years, you can take those deductions for six years. ",
                            "The information provided is for general guidance only. Loan terms vary by lender. Read the loan agreement carefully before accepting to understand the terms, interest rates, and repayment obligations.",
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
