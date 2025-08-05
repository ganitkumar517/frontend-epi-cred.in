import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Factors = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Factors affecting the  <span className='text-gradient'> calculated interest </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Your study abroad loan and its interest depend on several factors. Here is the list of the factors that affect the interest:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Loan Amount:</strong> The more you borrow, the more you have to pay. The study expenditure depends on the interest.
                        </p>,
                        <p>
                            <strong>Grace Period:</strong> It is the short period where payment due dates, penalties during the cycle end period waived. The Grace period ranges between 6 to 12 months depending upon the loan terms and conditions.
                        </p>,
                        <p>
                            <strong>Moratorium Period:</strong> It is the period where the education loan starts to be repaid after the completion of course.
                        </p>,
                        <p>
                            <strong>Interest rate:</strong> Many banks, NBFCs, and other organizations offer loans at different rates. If you are confused about which bank or NBFCs are best for the loans, check out the EpiCred website for more details. You can also contact us directly with our official contact and email ID.
                        </p>,
                        <p>
                            <strong>Loan Tenure:</strong>  The longer you take to repay, the shorter the amount you have to pay every month, but the interest rate may increase.
                        </p>,
                        <p>
                            <strong>Repayment Type:</strong> Some loans start after completion of the course, and some loans have a repayment amount that starts during the course. It depends on your choice what type of loan you want to disburse, a moratorium or a grace period.
                        </p>,
                        <p>
                            <strong>Credit score:</strong> The Higher the credit scores more benefits you will get. The credit score is one of the factors that signifies how easily you will repay the account.
                        </p>,
                        <p>
                            <strong>Government Policies:</strong> This is the indirect factor, but one of the crucial factors, the government policies on loan deduction or tax deduction policies, help you get the ease of a loan.
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Factors