import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Tips = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4 '>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tips for Students Applying for
                <span className='text-gradient'> Union Bank of India Education Loan</span>
            </h2>
            <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                <div className="grid grid-cols-1  gap-4">
                    {[
                        <p><strong>Apply Early:</strong>  Start your loan application process as soon as you receive your admission letter. Union Bank may take a few weeks to verify documents and sanction the loan.</p>,
                        <p><strong>Maintain a Good Credit History (for Co-applicant):</strong> The co-applicant (parent/spouse) should ideally have a CIBIL score of 650 or above. A poor credit score can delay or impact loan approval.</p>,
                        <p><strong>Keep All Documents Ready:</strong> Prepare a file with your admission letter, fee structure, KYC documents, mark sheets, and co-applicant's income proof. Submitting all documents at once helps speed up the process.</p>
                    ].map((text, index) => (
                        <div key={index} className="flex items-start md:gap-4 gap-2">
                            <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-4" />
                            <p className="md:text-sm text-xs">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Tips
