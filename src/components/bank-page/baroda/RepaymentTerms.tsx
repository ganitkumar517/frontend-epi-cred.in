import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {
    return (
        <div>
            <h2 className='md:text-xl lg:text-2xl text-base  py-4 font-bold text-center mt-12'>
                Repayment Terms of
                <span className='text-gradient'> Baroda Education Loans</span>
            </h2>
            <p className=' text-justify  md:text-sm text-xs lg:px-20 md:px-10 px-4 font-light py-6'>
                Here’s a clear and student-friendly overview of the Repayment Terms of Bank of Baroda Education Loans:
            </p>
            <div className='lg:px-20 md:px-10 px-4'>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <p className='md:text-base text-xs font-bold py-4'>Moratorium Period (Repayment Holiday)</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Duration: </strong>Course period + 1 year OR 6 months after getting a job – whichever is earlier.</p>,
                            <p>No EMI during this period, though simple interest may accrue and can be paid during the course or added to the principal.</p>,
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-9 '>
                    <p className='md:text-base text-xs font-bold py-4'>Repayment Tenure</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            <p><strong>Up to ₹7.5 lakh: </strong>Maximum repayment tenure of 10 years .</p>,
                            <p><strong>Above ₹7.5 lakh: </strong>Maximum repayment tenure of 15 years. </p>,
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

export default RepaymentTerms
