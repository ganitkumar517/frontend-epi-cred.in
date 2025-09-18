import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Mumbai</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Education loans are meant to cover more than just your tuition fees. If you are applying for the first time, don’t worry. Many students feel confused at first, but once they know the list, it’s easy to manage. It does not matter if you are studying at a college in India or flying abroad for higher education, these are the common expenses covered by lenders:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "Tuition and college fees",
                            "Accommodation expenses",
                            "Examination charges",
                            "Books, study materials, and supplies",
                            "Travel expenses (airfare for abroad studies)",
                            "Library and laboratory fees",
                            "Health insurance premium (for abroad studies)"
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
