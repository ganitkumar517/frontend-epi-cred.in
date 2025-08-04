import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const Tips = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips to Managing
                <span className='text-gradient'> Living Expenses </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <p className='md:text-sm text-xs font-semibold py-3'>Here are some tips to avoid overspending: </p>
                    <div className="grid  grid-cols-1 gap-4 justify-between">
                        {[
                            <p>Plan monthly budget and spend according to the budget. </p>,
                            <p>Buy groceries in bulk and cook at home. </p>,
                            <p>Use student discounts on transport, museums, and restaurants. </p>,
                            <p>Share housing to split rent and utility bills. </p>,
                            <p>Track expenses using free budgeting apps. </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Can Education Loans
                <span className='text-gradient'> Cover Living Expenses too?</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <p className='md:text-sm text-xs  py-3'>Most education loans abroad can cover the living expenses of the students till the moratorium period. The expenses include accommodation, food, travel, health insurance, books, and personal expenses. Banks (Public / Private) and NBFCs offer comprehensive coverage with competitive interest rates. Here is the list of expenses generally covered by the education loan,   </p>
                <p className='md:text-sm text-xs font-semibold py-1'>Here is the list of expenses covered by education loans: </p>
                <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between py-6">
                    {[
                        "Tuition fees",
                        "Living expenses",
                        "Travel expenses",
                        "Books, gadgets, and other academic costs "
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs text-nowrap">{text}</p>
                        </div>
                    ))}
                </div>
                <CTAButton description='Click to explore the perfect loan option for studying in Ireland. Take the First step toward studying in Ireland hassle-free.   ' buttonText='Loan Options' onClick={() => window.location.href = "#form"} />

            </div>
        </div>
    )
}

export default Tips
