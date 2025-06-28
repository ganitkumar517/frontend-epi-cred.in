import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MarginMoney = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                What is Margin Money
                <span className='text-gradient'> in Education Loan?  </span>
            </h2>

            <p className='md:text-sm text-xs font-light '>Margin money in education loan refers to the portion of the total cost of education that the borrower needs to contribute. The bank or financial institution covers the remaining amount of the loan. So, usually, the margin is expressed as a percentage of the whole loan amount, and it ensures that the borrowers pay towards their educational costs, which minimizes the lender's risk.  Understanding how margin money works is crucial for planning your education finances effectively.</p>
            <p className='md:text-sm text-xs font-light '>For example, if the total cost of the education is ₹10,00,000 and the margin money is 10%, you will need to contribute ₹1,00,000, and the lender will provide ₹9,00,000 as the loan amount.</p>
            <h2 className='md:text-xl lg:text-2xl text-base   font-bold text-center mt-6 '>
                Margin in Education
                <span className='text-gradient'> Loan Example  </span>
            </h2>

            <p className='md:text-sm text-xs font-light'>Well, to further clarify how margin money in education loan works, let’s consider a simple example:</p>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p>
                            <strong>Total loan amount: </strong> 20,00,000
                        </p>,
                        <p>

                            <strong>Margin percentage:  </strong> 15%
                        </p>,
                        <p>

                            <strong>Margin money: </strong> 20,00,000 * 15% = 3,00,000
                        </p>,
                        <p>

                            <strong>Loan amount provided by the bank: </strong>20,00,000 - 3,00,000 = 17,00,000
                        </p>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MarginMoney