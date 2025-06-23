import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DocumentsRequired = () => {
    return (
        <div className='lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center '>
                Documents Required for
                <span className='text-gradient'> Study Abroad Loan Disbursement</span>
            </h2>
            <div className=' mt-6'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p>

                                <strong>Loan Sanction Letter:</strong> Official letter from the bank or NBFC confirming the sanctioned loan amount and terms.
                            </p>,
                            <p>

                                <strong>Disbursement Request Form:</strong> A form filled and signed by the borrower and co-borrower (if applicable) to request the disbursement of funds.
                            </p>,
                            <p>

                                <strong>Admission Letter from the University:</strong> Proof of admission with details like course name, duration, and start date.
                            </p>,
                            <p>

                                <strong>Fee Structure or Invoice:</strong> Official tuition fee structure or invoice from the university or institution, detailing the payment schedule and amount.
                            </p>,
                            <p>

                                <strong>Visa Copy:</strong> A copy of the valid student visa for the country of study.
                            </p>,
                            <p>

                                <strong>Passport Copy:</strong> A copy of the student’s passport, including the photo and visa pages.
                            </p>,
                            <p>

                                <strong>University Bank Account Details:</strong> Bank account details of the university or institution where the tuition fee will be remitted.
                            </p>,
                            <p>

                                <strong>Academic Documents:</strong> Final marksheets or certificates (e.g., 10th, 12th, undergraduate degree) if not already submitted.
                            </p>,
                            <p>

                                <strong>Collateral Documents (For Secured Loans):</strong> For secured loans, original property papers, valuation reports, and proof of ownership.
                            </p>,
                            <p>

                                <strong>Co-applicant Documents:</strong> Income proof (ITR, salary slips, Form 16, etc.), PAN Card, and Aadhar Card of the co-applicant.
                            </p>,
                            <p>

                                <strong>Margin Money Payment Proof:</strong> Proof of payment if the bank requires a certain percentage to be paid by the student or guardian.
                            </p>,
                            <p>

                                <strong>Insurance Documents (If Opted):</strong> If the student has opted for loan insurance, documents or premium payment proof for the same.
                            </p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-start md:gap-4 gap-2">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default DocumentsRequired