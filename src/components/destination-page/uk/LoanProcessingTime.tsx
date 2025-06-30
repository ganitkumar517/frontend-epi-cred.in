import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const LoanProcessingTime = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>The processing time for an education loan for UK can range from 7 to 20 days. It generally depends on the lender (Banks/NBFCs). There is no standard timeframe, but the process includes the document verification and loan disbursement. </p>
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
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs text-nowrap">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center lg:mt-6  md:mt-3 '>
                Document Required
                <span className='text-gradient'> for Education loan for UK </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Here is the list of documents you will need to apply for an Education loan for UK:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Admission offer letter",
                            "Collateral documents (if needed)",
                            "Marksheet and certificates",
                            "Fee structure",
                            "Income proof of co-applicant",
                            "Proof of relationship of co-applicant",
                            "Bank statement",
                            "KYC documents",
                            "Passport and visa copy",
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
