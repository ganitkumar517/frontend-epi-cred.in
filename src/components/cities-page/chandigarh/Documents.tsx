import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Chandigarh?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Now, let us talk about what you will need to actually apply. Having all your documents in place saves time and helps speed up the loan process. These are the documents that almost every lender asks for:</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>From You (Student)</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Identity proof (Aadhaar, PAN, Passport)",
                        "Academic records (10th, 12th, degree marksheets) ",
                        "Admission letter from the university",
                        "Fee structure from the institution ",
                        "Two recent passport-sized photos",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>From Your Co-applicant</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1    gap-4">
                    {[
                        "Aadhaar, PAN, and address proof",
                        "Salary slips (last 3–6 months) if salaried",
                        "ITR, business proof, balance sheet (if self-employed)",
                        "Bank statements",
                        "Document proving relationship with you (e.g., birth certificate)",
                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>If Collateral is Needed </h3>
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
