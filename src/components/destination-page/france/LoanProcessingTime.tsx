import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const LoanProcessingTime = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>The education loan processing time for France does not follow a fixed timeframe. It primarily depends on the lender and how efficiently the bank or NBFC handles the application. On average, the processing time can vary between 7 to 20 working days.</p>
            <p className='md:text-sm text-xs    font-light'>The loan process time includes the:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Loan Processing Time depends on",
                            "Document Verification",
                            "Application Processing",
                            "Approval Time",
                            "Loan Disbursement"
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs text-nowrap">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Document Required
                <span className='text-gradient'> for Education loan for France </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Make sure to submit all the correct and necessary documents to your lender for a quick approval.  </p>
            <p className='md:text-sm text-xs    font-light'>Listed below are some common documents required by lenders for an education loan to France:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4  justify-between">
                        {[
                            <p><span className="font-semibold">Identification proof</span> such as Aadhar card, PAN card, and Passport of the applicant</p>,
                            <p><span className="font-semibold">Financial documents </span>like salary slip</p>,
                            <p><span className="font-semibold">Admission letter</span> from any recognised University in France</p>,
                            <p><span className="font-semibold">Marksheets </span>  of your previous academic education</p>,
                            <p><span className="font-semibold">List of expenses </span>for your academic course </p>,
                            <p><span className="font-semibold">Age proof </span> such as PAN card/ Aadhaar Card/ Voter ID/ Passport etc</p>,
                            <p><span className="font-semibold">Bank statement </span> of borrower's account</p>,
                            <p><span className="font-semibold">Address proof </span> including a bank statement, ration card, electricity, or telephone bill</p>
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default LoanProcessingTime
