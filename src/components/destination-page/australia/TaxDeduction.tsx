import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TaxDeduction = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tax Deduction
                <span className='text-gradient'> on Interest Payments </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Indian students pursuing higher education in Australia are eligible for interest deduction under Section 80E, provided the education loan is taken from a recognized bank or financial institution in India.</p>
            <p className='md:text-sm text-xs    font-light'>Here are some key features of Section 80E:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3  '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Under this section students can avail tax deduction for up to 8 consecutive years.",
                            "This tax benefits claimed by either the student, parent or legal guardian who repays the loan.",
                            "The loan must be taken from the recognized banks, NBFCs or financial institutions. ",
                            'The tax deduction applicable for the higher education.'
                        ].map((text, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <CheckCircleIcon className="text-[#0066FF] md:w-5 md:h-5 w-4 h-41" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default TaxDeduction
