import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const CostSide = () => {
    return (
        <div className='flex flex-col gap-6  '>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center lg:mt-6 md:mt-3 '>
                The Cost  <span className='text-gradient'> Side of ROI</span>
            </h2>

            <p className='md:text-sm text-xs font-light '>To understand ROI clearly, you need to break down what counts as an "investment" in your education.</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Tuition and University Fees:</strong> Depending on the country and course, fees can vary widely
                        </p>,
                        <p>
                            <strong>Living Expenses:</strong> Rent, food, travel, insurance, and other day-to-day costs
                        </p>,
                        <p>
                            <strong>Loan Interest:</strong> Interest adds significantly to the total cost of borrowing
                        </p>,
                        <p>
                            <strong>Opportunity Cost:</strong> The salary you’re giving up by studying instead of working
                        </p>,
                        <p>
                            <strong>Financial Stability:</strong> Applicants need to open a blocked account with a minimum balance of €11,904 per year to prove their financial stability to German authorities.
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

export default CostSide