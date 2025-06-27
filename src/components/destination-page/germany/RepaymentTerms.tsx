import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const RepaymentTerms = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Repayment Terms and   <span className='text-gradient'>  Moratorium Period  </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>International students before deciding on a lender must be aware of the repayment policies. There are two things to keep in mind:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6  '>
                    <p className='md:text-base text-xs font-bold py-4'>Repayment tenure</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Most secured loans have a repayment tenure of 10-15 years including the moratorium period.",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] mt-1" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 mt-6 '>
                    <p className='md:text-base text-xs font-bold py-4'>Repayment during moratorium period</p>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Most loans do not require any payments to be made during the period of their course and up to a year till they graduate.",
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
