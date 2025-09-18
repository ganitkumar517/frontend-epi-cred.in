import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Surat</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>One of the biggest advantages of taking an education loan is that it does not stop at just your tuition fees. It does not matter if you are joining a college in India or heading abroad for your degree, most lenders in Surat offer loans that take care of all major expenses that come with student life. So no more worrying about monthly rent, flight tickets, or paying for your books out of pocket. The expenses mentioned below are usually covered in an education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "Tuition and college fees",
                            "Hostel or PG rent",
                            "Examination charges",
                            "Books, study materials, and supplies",
                            "Travel expenses (airfare for abroad studies)",
                            "Library and laboratory fees",
                            "Health insurance premium (for abroad studies)",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <p className='text-justify  md:text-sm text-xs  font-light'>All the NBFCs and banks add these to the loan. This implies that you can completely focus on settling into your new college, going to classes, and shaping your future without needing to worry about being responsible for daily expenses every single time.</p>
            <CTAButton description=' Want to know your monthly EMI before applying? Use our free calculator and plan better ' buttonText='Check My EMI ' onClick={() => window.location.href = "/education-loan-emi-calculator"} />
        </div>
    )
}

export default ExpenseCovered
