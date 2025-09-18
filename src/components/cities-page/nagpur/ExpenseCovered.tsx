import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CTAButton from '@/components/services/scholarship/(country-scholarships)/common/CTAButton';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Expenses Covered by Banks and
                <span className='text-gradient'> NBFCs for Education Loan in Nagpur</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>If this is your first time applying for a loan, you might wonder, “Does the loan only cover tuition fees?” The answer is no. It covers way more than that. Whether you are studying in Pune, Delhi, or planning to fly off to Canada or the UK, this is what most banks and NBFCs will cover under your education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                        {[
                            "Tuition and college fees",
                            "Accommodation expenses",
                            "Examination charges",
                            "Flight tickets (for abroad studies)",
                            "Hostel or PG rent",
                            "Books and study materials",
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
            <p className='text-justify  md:text-sm text-xs  font-light'>So basically, most of your major study-related costs can be handled through the loan. </p>
            <CTAButton description=' Want to know your monthly EMI before applying? Use our free calculator and plan better ' buttonText='Check My EMI ' onClick={() => window.location.href = "/education-loan-emi-calculator"} />
        </div>
    )
}

export default ExpenseCovered
