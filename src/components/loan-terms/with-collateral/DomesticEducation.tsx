import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DomesticEducation = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Domestic Education Loan
                <span className='text-gradient'> with Collateral </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>For students pursuing higher education within India. </p>,
                            <p>Courses must be approved by regulatory bodies like UGC, AICTE, etc. </p>,
                            <p>Offered by public and private banks, as well as NBFCs. </p>,
                            <p>Lower interest rates and higher approval chances with valid collateral. </p>,
                            <p>Covers tuition, accommodation, books, and other academic expenses. </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Abroad Education Loan
                <span className='text-gradient'> with Collateral </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Designed for students aiming to study in countries like the USA, UK, Canada, Australia, Germany, etc. </p>,
                            <p>Higher loan amounts (up to ₹1.5 Cr) based on the value of collateral. </p>,
                            <p>Covers tuition, living expenses, travel, health insurance, and more. </p>,
                            <p>Requires university admission and visa proof before disbursement. </p>,
                            <p>Popular among students going for expensive programs like MBA, MS, or medicine. </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Why Apply
                <span className='text-gradient'> Early? </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Property evaluations and legal checks take time. </p>,
                            <p>You'll need time to gather and verify multiple documents.  </p>,
                            <p>Early approval reduces admission-related stress and funding uncertainty. </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Step-by-Step Process to Secure a
                <span className='text-gradient'> Collateral-Based Loan </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Estimate your education expenses and loan requirements. </p>,
                            <p>Compare lenders (interest rate, processing fees, etc.). </p>,
                            <p>Choose and evaluate eligible collateral.  </p>,
                            <p>Gather all documents in advance. </p>,
                            <p>Check eligibility and apply online/offline. </p>,
                            <p>The bank conducts property evaluation and legal checks. </p>,
                            <p>Receive the loan sanction letter upon approval. </p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center mt-6 '>
                Tips While Applying for an Education Loan
                <span className='text-gradient'> with Collateral </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>Ensure ownership documents are clean and complete.  </p>,
                            <p>Keep property tax receipts and utility bills handy. </p>,
                            <p>Choose a lender offering a moratorium during your course. </p>,
                            <p>Maintain a good credit score (or co-applicant’s score) </p>,
                            <p>Apply at least 3–4 months before your visa interview or course start date. </p>,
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

export default DomesticEducation
