import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Hyderabad</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Now, let’s talk about what the loan actually covers because that is probably your biggest question right now. Education loans from most banks and NBFCs in Hyderabad are not limited to just tuition fees. If you are planning to study in India or abroad, the right loan can cover pretty much everything you will need. That includes your admission fees, exam charges, hostel rent or PG accommodation, books, laptop, and even health insurance. Additionally, if you are heading abroad, such as to the US, UK, Canada, or Germany, lenders also include your one-way airfare and visa-related costs. The expenses given below are what are usually covered:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "College/University Tuition Fees",
                            "Books, Laptops & Study Materials",
                            "Admission and Exam Charges",
                            "Student Travel Insurance and Health Insurance",
                            "Hostel Rent or Off-campus Housing/PG",
                            "Flight Tickets (one-way for study abroad loans) ",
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
