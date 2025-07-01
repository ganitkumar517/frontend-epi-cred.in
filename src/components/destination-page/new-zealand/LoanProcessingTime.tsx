import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const LoanProcessingTime = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Loan Processing
                <span className='text-gradient'> Time </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Education loan processing for New Zealand usually takes around 7 to 20 days, depending on the lender such as banks or NBFCs. There is no fixed timeline, as each lender follows its own process. The total time depends on how quickly they verify documents, process the application, approve the loan, and disburse the amount. </p>
            <p className='md:text-sm text-xs    font-light'>Key stages that impact processing time:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-4 justify-between">
                        {[
                            "Document verification ",
                            "Application processing.",
                            "Loan approval",
                            "Fund disbursement"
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
                <span className='text-gradient'> for Education loan for UK </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Here is the list of documents you will need to apply for an Education loan for UK:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4  justify-between">
                        {[
                            "Passport",
                            "Admission letter",
                            "Pan Card",
                            "Scorecards of entrance exams like IELTS, GRE/GMAT",
                            "Adhaar Card (Applicant and co-applicant)",
                            "Statement of assets and liabilities",
                            "Recent passport-sized photograph",
                            "Property documents if applying for a secured loan",
                            "10th, 12th, and latest degree mark sheet and certificates",
                            "Income proof of the co-applicant  "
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
