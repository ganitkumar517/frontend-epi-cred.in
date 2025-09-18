import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Patna</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>One of the biggest reasons why students in Patna go for education loans is that they want their major costs sorted out. So you can focus on studying instead of worrying about how to pay for the next semester or rent. If you are planning to go to a college in India or are planning to study abroad, most banks and NBFCs cover a wide range of expenses. This is what usually gets covered in your education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "College Tuition Fees",
                            "Student Health Insurance",
                            "Admission and Exam Charges",
                            "One-way Flight Ticket (for abroad students)",
                            "Hostel/PG Rent",
                            "Books, Laptop, and Study Materials",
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
            <p className='text-justify  md:text-sm text-xs  font-light'>So once your loan is approved, most of the big stuff is sorted. You won’t have to worry every time you get a fee reminder or need to buy something for college.</p>
            <CTAButton description=' Want to know your monthly EMI before applying? Use our free calculator and plan better ' buttonText='Check My EMI ' onClick={() => window.location.href = "/education-loan-emi-calculator"} />
        </div>
    )
}

export default ExpenseCovered
