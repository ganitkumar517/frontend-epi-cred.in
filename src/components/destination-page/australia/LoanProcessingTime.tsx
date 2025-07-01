import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const LoanProcessingTime = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>The time required to process an education loan for studying in the Australia typically ranges between 7 to 20 days. However, this duration isn’t fixed and can vary depending on the lender. The timeline is influenced by multiple steps in the loan journey, from verifying documents to final disbursement.</p>
            <p className='md:text-sm text-xs    font-light'>Loan Processing Time depends on: </p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid xl:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Document Verification",
                            "Application Processing",
                            "Approval Time",
                            "Loan Disbursement"
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Document Required
                <span className='text-gradient'> for Education loan for Australia </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Here is the list of documents you will need to apply for an Education loan for UK:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            <p><span className="font-semibold">Application form </span>for an educational loan</p>,
                            <p><span className="font-semibold">Financial documents </span>like salary slip</p>,
                            <p><span className="font-semibold">Proof of your admission </span> into any course of a recognized university in Australia</p>,
                            <p><span className="font-semibold">Marksheets </span> of your previous academic education</p>,
                            <p><span className="font-semibold">ID Proof </span>such as PAN card/ Aadhaar Card/ Voter ID/ Passport etc </p>,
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
