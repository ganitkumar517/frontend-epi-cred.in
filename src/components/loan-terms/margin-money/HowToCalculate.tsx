import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const HowToCalculate = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                How to Calculate
                <span className='text-gradient'> Margin Money in Education Loans</span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Margin money in education loan is not a fixed number. This varies depending on your lender and the total estimated cost of education. So generally, lenders cover 85% to 100% of the total cost. The remaining uncovered percentage becomes your margin money, and you’re expected to pay this from your own pocket.</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Basic Formula</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Margin Money = Total Cost of Education – Loan Amount Sanctioned",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>Real-World Scenario:Studying in the US</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Suppose you're going to the US, and your college sends out an I-20 with an overall estimated cost of $60,000. Typically, this would have inflated living expenses to satisfy visa needs. Lenders might say they'll finance 100% of the I-20 cost, so on paper it would appear as if there were 0% margin money.",
                            "However, there’s a catch. While calculating EMIs, some lenders further inflate the I-20 figure to make sure you're eligible. This, in turn, reduces the margin percentage on paper. For example, towards travel, health insurance, or costs not considered under the I-20. ",
                            "So, while the formula seems straightforward, always ask the lender for a detailed breakdown of what their loan covers. This will really help avoid surprise out-of-pocket expenses later..",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default HowToCalculate
