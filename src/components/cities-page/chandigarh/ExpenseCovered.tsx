import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Chandigarh</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>One of the biggest perks of taking an education loan is that it is not limited to just your tuition fees. It does not matter if you are studying at a college in India or flying abroad for your master’s, the loan covers most of the major expenses you will face. That means you won’t have to call home every month asking for rent or laptop money. Here is what lenders will cover in an education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "Tuition fees",
                            "Hostel, PG, or apartment rent",
                            "Admission, exam, and lab charges",
                            "Books, laptops, and other learning essentials",
                            "Library and other academic fees",
                            "Travel and health insurance",
                            "Airfare (For abroad education)",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className='text-justify  md:text-sm text-xs  font-light'>Most of these costs are taken care of by the bank or NBFC. So, you can focus on getting into the right college, instead of worrying about the money.</p>
            <CTAButton description=' Want to know your monthly EMI before applying? Use our free calculator and plan better ' buttonText='Check My EMI ' onClick={() => window.location.href = "/education-loan-emi-calculator"} />
        </div>
    )
}

export default ExpenseCovered
