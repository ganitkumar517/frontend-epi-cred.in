import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TaxDeduction = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tax Deduction
                <span className='text-gradient'> on Interest Payments </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>If you are an Indian student and planning to study in Germany or any country, you may be eligible for the tax benefits under Section 80E of the income tax of India. Let's understand this Section 80E key features:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6  p-3 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Students can avail interest deduction on education loans for a maximum of 8 consecutive years, starting from the year they begin repaying the loan.",
                            "To avail these benefits, the education loan must be taken from recognized banks, NBFCs, or approved financial institutions.",
                            'The benefits application for the higher education only.',
                            'The deduction can be claimed by legal guardian/parents.'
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

export default TaxDeduction
