import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const FinancialDocuments = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Financial
                <span className='text-gradient'> Document  </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>For Salaried Individuals:</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Latest salary slips (typically last 2-3 months).",
                            "Form 16 for the past 2 years.",
                            "Bank statements for the last 6 months.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>For Self-Employed Individuals:</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Income Tax Returns (ITR) for the past 2-3 years.",
                            "Audited balance sheets and profit & loss accounts. ",
                            "Business proof (e.g., registration certificates).",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <h3 className='md:text-base lg:text-xl text-xs font-bold py-4 text-[#02347d]'>Co-Applicant/Guarantor Documents</h3>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "KYC documents are similar to the applicant.",
                            "Financial documents as per their employment status.",
                            "Consent letter to act as co-applicant or guarantor."
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF]   w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default FinancialDocuments
