import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Bengaluru?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Now let’s talk about the paperwork. It may not be the fun part, but it is important. It does not matter if you are applying for a loan to study in India or abroad, most lenders ask for a few basic documents. They use these to check your academic background and your co-applicant’s ability to repay the loan. If you keep your documents ready, things move much faster. This is the list of documents that every lender asks for:</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>For You (the Student)</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Aadhaar, PAN card, or passport  ",
                        "Course fee structure",
                        "10th, 12th, and graduation mark sheets",
                        "2 passport-size photos",
                        "Admission letter from your college",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>For Your Co-applicant</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Aadhaar, PAN, or any valid ID",
                        "Proof of relationship (birth certificate or passport)",
                        "If salaried: Salary slips (last 3–6 months), ITRs (2–3 years), Form 16, bank statements",
                        "Property docs (only if applying for a secured loan)",
                        "If self-employed: ITRs (2–3 years), business registration or proof",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Collateral Docs (Only if Needed) </h3>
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
