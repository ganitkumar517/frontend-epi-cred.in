import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Lucknow</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Now, an education loan does not just cover your college fees. It takes care of a lot more. It does not matter if you are going to study in India or heading abroad, banks and NBFCs usually cover all the main expenses tied to your course. So you do not have to keep running to your parents every time you need money. The expenses given below are usually covered in education loans:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "Your full tuition fee, as per what your college or university has mentioned",
                            "Books, a laptop, and any software you might need",
                            "Hostel charges or even rent for PG or a flat if you are staying outside",
                            "Lab or library charges if your course has any",
                            "Admission fees, semester fees, and exam form charges",
                            "Health insurance and travel costs",
                            "And if you are going abroad, even your one-way flight ticket (usually economy class)",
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
