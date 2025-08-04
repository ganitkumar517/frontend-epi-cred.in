import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MainComponent = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                Main Components  <span className='text-gradient'> of Loan Repayment </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>There are several factors that determine how your education loan repayment will look. Let’s break them down:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Loan Amount:</strong>  The principal amount you borrow
                        </p>,
                        <p>
                            <strong>Interest Rate:</strong> The rate at which the lender charges you for borrowing the money. It can be fixed or floating
                        </p>,
                        <p>
                            <strong>Repayment Tenure:</strong> The duration over which you will repay the loan. The longer the tenure, the lower the EMIs, but you’ll end up paying more in interest
                        </p>,
                        <p>
                            <strong>Moratorium Period:</strong> A grace period during which you don’t have to start repaying the loan immediately
                        </p>,
                        <p>
                            <strong>EMI:</strong> The amount you need to pay monthly, including both principal and interest
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <p className='md:text-sm text-xs font-light '>When you put these numbers into our student loan repayment calculator, you get a good idea of how much you are going to have to pay every month. This will help you plan your finances more easily.</p>
        </div>
    )
}

export default MainComponent