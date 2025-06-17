import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documentation = () => {
    return (
        <div className='lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Documentation Checklist for
                <span className='text-gradient'> Bank of Baroda Education Loans</span>
            </h2>
            <div className='py-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            "KYC of applicant and co-applicants",
                            "Academic Records",
                            "Statement of cost of study/ Schedule of expenses",
                            "Proof of admission",
                            "Income Proof for Salaried Co-applicant/ Guarantor (if applicable)",
                            "Entrance Exam Result (if applicable)",
                            "Bank account statement for last 6 months etc",
                            "Property Documents (if applicable)",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Documentation
