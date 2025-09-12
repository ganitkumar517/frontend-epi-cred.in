import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Nagpur?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Now let us talk about documents because this is where most students mess up or get delayed. Be it planning to study in India or abroad, lenders usually ask for a very similar set of documents. Honestly, if you already have these ready, you will move faster in the process and won’t need to run around at the last minute. So before you apply, just go through this list once and keep everything in place. This is a checklist of documents:</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents You Will Need as the Applicant</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Your Aadhaar Card, PAN Card, and Passport",
                        "Marksheets (10th, 12th, and graduation, if applicable) ",
                        "Admission letter from the college/university",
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
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents Your Co-applicant Will Need</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "Aadhaar Card and PAN Card",
                        "Address Proof (Aadhaar, utility bill, rent agreement, etc.) ",
                        "Passport-size photos ",
                        "Proof of relationship with you (like your birth certificate or their name on your passport)",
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
                        "Business registration or license ",

                    ].map((text, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Extra Documents (Only If You are Giving Collateral)</h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-4">
                    {[
                        "Title deed or sale agreement of the property",
                        "Latest property tax receipt",
                        "No Objection Certificate (NOC) from society/builder",
                        "Completion certificate or possession letter  ",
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
