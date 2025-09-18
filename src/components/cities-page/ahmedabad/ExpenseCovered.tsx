import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Ahmedabad</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Education loans are designed to take care of more than just the basic fees. So, if you are heading to a college in India or flying abroad, most lenders offer a full package that includes all the main costs tied to your education. This is what is usually covered:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "Full tuition fees as per your college’s official breakdown",
                            "Hostel or off-campus accommodation rent (PG or flat)",
                            "Admission fees and university charges (like exam forms)",
                            "Study materials: books, laptop, software subscriptions",
                            "Lab and library fees (if your course has any)",
                            "Travel expenses and health insurance",
                            "Airfare (for international education, one-way economy class)",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <CTAButton description=' Want to know your monthly EMI before applying? Use our free calculator and plan better ' buttonText='Check My EMI ' onClick={() => window.location.href = "/education-loan-emi-calculator"} />
        </div>
    )
}

export default ExpenseCovered
