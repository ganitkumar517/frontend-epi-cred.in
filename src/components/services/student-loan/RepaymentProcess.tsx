import React from 'react'

const RepaymentProcess = () => {
    return (
        <div className='flex flex-col justify-center items-center  lg:px-20 md:px-10 px-4 mt-10'>
            <h1 className='mxs:text-2xl md:text-3xl text-xl text-[#3A3A3A] py-4 font-bold text-center'>
            Repayment Process For 
                <span className='text-gradient'> Education Loan</span>
            </h1>
            <p className='text-[#3A3A3A]  text-justify py-2 lg:text-xl mxs:text-base text-sm'>The repayment period begins after you complete your education. You must plan accordingly to ensure you pay on time. Below are the key steps for repaying the loan:</p>
            <ul className="list-decimal  space-y-5 lg:text-xl mxs:text-base text-sm mt-8 px-4">
                <li>
                    <strong> Understanding the Moratorium Period:</strong> Most education loans come with a moratorium period of 6 months to 1 year after course completion. During this time, you are not required to make any payments. However, interest may still accrue during this time.
                </li>
                <li>
                    <strong>Loan Repayment Start:</strong> Repayment begins either 12 months after completing your course or 6 months after securing employment, whichever comes first. This will give you some time to find a job before you start repayments.
                </li>
                <li>
                    <strong>Payment Methods:</strong> Most banks allow you to repay your loan online through their internet banking portal or mobile apps. You will need to enter your loan details and the amount you wish to pay. Some banks also support UPI payments for loan repayments. So, you can generate a QR code for easy payment through UPI-enabled apps. You can even set up an auto-debit facility that ensures that your EMIs are automatically deducted from your bank account on the due date. 
                </li>
                <li>
                    <strong>Prepayment Options:</strong> If you have extra funds, you may opt for prepayment or foreclosure of the loan, which can help reduce the total interest paid over the loan tenure. Check with your lender for any prepayment penalties or conditions.
                </li>
            </ul>
        </div>
    )
}

export default RepaymentProcess
