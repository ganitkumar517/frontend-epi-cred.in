import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Hyderabad?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Paperwork does not sound very exciting, but it is the main part. Whether you want to study in India or abroad, there are certain documents that you will need to submit in the loan process. These documents help lenders in many ways, like understanding your academic records, evaluating your collateral, analyzing your co-applicants' financial history and etc. All these things decide if you should be given an education loan. If you keep your documents ready, this will really help you reduce the processing time. This is a list of documents you will need while applying for an education loan:</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents Needed from You (The Student)</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Aadhaar card, PAN card, or Passport",
                        "Complete fee structure of the course ",
                        "Mark sheets of 10th, 12th, and graduation (if applicable)",
                        "Two passport-size photographs",
                        "Admission letter or offer letter from your college/university",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents Required for Co-applicants </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Aadhaar, PAN, or other government-issued ID",
                        "Proof of relationship with you (birth certificate, passport, etc.) ",
                        "Property documents (only if going for a secured loan)",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs font-semibold'>Income proof (for salaried): </p>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Salary slips (last 3–6 months)",
                        "ITRs (last 2–3 years) ",
                        "Form 16",
                        "Bank statement (last 6 months)",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
                <p className='md:text-sm text-xs font-semibold'>If self-employed:</p>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "ITRs (last 2–3 years)",
                        "Business registration/license or proofs ",

                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Collateral Documents (Only If Secured Loan)</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-4">
                    {[
                        "Property Title Deed",
                        "Latest Property Tax Receipts ",
                        "Possession Letter ",
                        "NOC from the local authority",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                            <p>Nitish kumar is the richest person in the World ,that can he gave you whole love of the coungry </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Documents
