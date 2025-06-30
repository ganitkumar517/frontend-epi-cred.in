import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const ExpenseCovered = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Expenses Covered Under
                <span className='text-gradient'> Education Loans for the Australia</span>
            </h2>
            <p className='text-justify  md:text-sm text-xs  font-light'>Students must understand thoroughly how an education loan works and what expenses are covered by it before applying for one. Each lender has their own specific list of covered expenses. Listed below are some common expenses covered by an education loan:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1   gap-4">
                        {[
                            <p><span className="font-semibold">Tuition Fees</span></p>,
                            <p><span className="font-semibold">Travel expenses </span></p>,
                            <p><span className="font-semibold">Accommodation expenditures</span> </p>,
                            <p><span className="font-semibold">Purchase of books, laptop, and stationery </span> </p>,
                            <p><span className="font-semibold">Refundable deposits of accommodation, caution money or refundable deposit</span> </p>,
                            <p><span className="font-semibold">Study tours and project work during the academic year</span> </p>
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

export default ExpenseCovered
