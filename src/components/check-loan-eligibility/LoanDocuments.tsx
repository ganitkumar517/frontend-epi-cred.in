import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const LoanDocuments = () => {
    return (
        <div className='flex flex-col gap-6 '>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Education
                <span className='text-gradient'> Loan Documents</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Different loans need different documents. A <span className='font-bold'>secured loan (with collateral)</span> needs more paperwork, while an <span className='font-bold'>unsecured loan (without collateral)</span> is simpler. Here's what you’ll need for both types.</p>
            <div className='flex flex-col gap-6'>
                <h3 className='md:text-base lg:text-xl text-sm font-bold  text-[#02347d]'>For Unsecured Loans</h3>
                <p className='text-justify  md:text-sm text-xs  font-light '>The higher the loan amount, the stricter the eligibility checks.</p>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <p className='pb-3 md:text-base text-sm font-semibold'>Applicant (Student)</p>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "An admission letter from a college or university",
                            "KYC- PAN card and Aadhaar card",
                            "Academic records (10th, 12th, and latest degree marksheets)  ",
                            "Proof of residence",
                            "Entrance exam scores (if applicable)",
                            "2–3 passport-size photos  ",
                            "Passport (for abroad studies)"
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>

                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <p className='pb-3 md:text-base text-sm font-semibold'>Co-Applicant (Parent/Guardian)</p>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "KYC: PAN card and Aadhaar card",
                            "Proof of residence",
                            "The latest 6 months’ bank statements",
                            "Relationship proof with applicant (birth certificate or affidavit)",
                            <div>
                                <p>Income proof: </p>
                                <p><span className='font-bold'>Salaried:</span> Salary slips (last 3 months), Form 16</p>
                                <p><span className='font-bold'>Self-employed:</span> ITR (last 2–3 years), business proof</p>
                            </div>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>

                </div>
                <h3 className='md:text-base lg:text-xl text-sm font-bold py-4 text-[#02347d]'>For Secured Loans (With Collateral)</h3>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <p className='pb-3 md:text-base text-sm font-semibold'>Applicant (Student)</p>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "All documents listed under unsecured loans",
                            "Property documents (shared for legal check)",
                            "Additional form for collateral declaration",
                            "Any scholarship or fee waiver letters (if applicable)",
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>

                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <p className='pb-3 md:text-base text-sm font-semibold'>Co-Applicant (Parent/Guardian)</p>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "All documents listed under unsecured loans",
                            "Stronger income proof required—preferably 3 years of ITRs",
                            <div>
                                <p>Collateral ownership papers: </p>
                                <p>→ Title deed</p>
                                <p>→ Encumbrance certificate</p>
                                <p>→ Property tax receipt</p>
                                <p>→ Legal and valuation report (bank format if available)</p>
                            </div>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div >
    )
}

export default LoanDocuments
