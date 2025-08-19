import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Mumbai?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>It does not matter if you are going to study in India or abroad, most lenders will ask for similar documents to evaluate your loan application. There are many cases where students face delays because of some missing documents in the list. If you already have everything in place, that gives you more confidence as you will not have to rush. These documents are very important as they decide whether you are going to get an education loan.</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents Required for Applicants </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "KYC Documents (Aadhar, PAN, Passport) ",
                        "Academic records (10th, 12th, degree marksheets) ",
                        "Admission letter from the university",
                        "Fee structure of the course ",
                        "2 passport-sized photographs ",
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
                        "Identity Proof (Aadhaar Card, PAN Card, etc.)  ",
                        "Address Proof (Aadhaar, utility bill, rent agreement, etc.) ",
                        "Passport-size photos ",
                        "Asset ownership proof",
                        "Proof of relation with applicant (birth certificate or passport)",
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
                <p className='md:text-sm text-xs font-semibold'>Income proof (for business owners):  </p>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "ITRs (last 2–3 years)",
                        "ITRs (last 2–3 years) ",

                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents Required for Collateral (Property/Mortgage) </h3>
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
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Documents
