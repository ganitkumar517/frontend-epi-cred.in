import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Lucknow?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Let us talk about the paperwork now. This is something you will have to deal with no matter which loan you choose. It is better to start collecting the documents early, especially if you are applying close to your admission deadline. Banks will look at your academic background, your admission status, and your co-applicant’s ability to repay the loan. </p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents from You (the Student)</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Aadhaar card, PAN card, or Passport",
                        "Marksheets of Class 10, 12, and graduation",
                        "Admission letter from the university or college",
                        "Detailed fee structure from the college",
                        "Two recent passport-sized photos",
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
                        "Aadhaar card, PAN card, and address proof  ",
                        "If salaried: Salary slips (last 3–6 months), last 2–3 years ITR, Form 16, bank statements",
                        "If self-employed: ITR for past 2–3 years, business registration, balance sheets (if available)",
                        "Proof of your relationship with the co-applicant (such as your birth certificate)",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Collateral Documents (only if the bank asks) </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-4">
                    {[
                        "Property documents (title/sale deed)",
                        "Property tax receipts (latest)",
                        "Society NOC or builder certificate",
                        "Completion or possession letter",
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
