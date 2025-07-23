import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Types = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                What types of interest  <span className='text-gradient'> can you calculate?  </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Interest Calculator by EpiCred helps in calculating three types of interest, including –</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[<div>
                        <p>
                            <strong> Simple Interest:</strong> It is the interest that is calculated only on the original principal amount throughout the investment or loan tenure. It is ideal for short-term loans because of its straightforwardness and predictability. EpiCred’s calculator helps you to mention the principal, rate, and time to see how much amount of interest you will pay without including any compounding.
                        </p>
                        <p className='font-bold'>SI = PRT/100   -  SI – Simple Interest, P – Principal , R – Rate of Interest, T – Time</p>
                    </div>,
                    <div>
                        <p>
                            <strong>Compound Interest:</strong> Compound interest is the interest that is calculated on the principal amount in addition to any interest earned previously. Because of its exponential growth over time, it is best for the long-term of loans. EpiCred calculator provides you access to calculate compound interest by selecting the rate of compounding – annually, semi-annually, quarterly, or monthly, and forecast an accurate result.
                        </p>
                        <p className='font-bold'>CI = P( 1 + r/n)^nt - P   -  CI – Compound Interest,  P – Principal, R- Rate of Interest,  T- Time,  N - Number of times interest applied per period</p>
                    </div>,

                    <p>
                        <strong>Loan or EMI Interest:</strong>  EMI is generally a basic method for repaying loans. It involves both principal and interest portions. EpiCred calculator helps in identifying your monthly spending based on loan amount, interest rate, and time. It gives you a clear split of interest paid over the loan tenure, which helps you manage the repayments more efficiently.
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

export default Types