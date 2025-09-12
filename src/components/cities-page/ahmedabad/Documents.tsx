import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Documents = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                What Documents Are Needed
                <span className='text-gradient'> for an Education Loan in Ahmedabad?</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Let us move on to paperwork now. This part can feel a bit boring, but it is the most important part. If you have everything ready from the start, the whole loan process becomes faster and smoother. Banks and NBFCs will want to check both your academic background and your co-applicant’s financial situation before they approve the loan.</p>
            <h3 className='md:text-base text-sm font-semibold text-[#02347d]'>Documents Required for Applicants </h3>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                <div className="grid grid-cols-1 md:grid-cols-2   gap-4">
                    {[
                        "A government-approved photo ID like Aadhaar, PAN card, or Passport ",
                        "Marksheets of Class 10, 12, and graduation (if applicable) ",
                        "Your admission letter from the college or university",
                        "Complete fee structure from the institution (can be a brochure or official estimate)",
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
                        "PAN card, Aadhaar, and any official address proof",
                        "If salaried: Salary slips (last 3–6 months), latest ITRs (2–3 years), Form 16, and bank statements",
                        "If self-employed: Business proof (like GST certificate), ITRs, and income details like profit & loss statements",
                        "A document to confirm the relationship with you (like your birth certificate or ration card)",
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
