import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const TaxDeduction = () => {

    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base  font-bold text-center '>
                Tax Deduction
                <span className='text-gradient'> on Interest Payments </span>
            </h2>
            <p className='md:text-sm text-xs    font-light'>Indian students who take an education loan to pursue higher studies, whether in India or abroad, may qualify for tax deductions on the interest paid under Section 80E of the Income Tax Act. </p>
            <p className='md:text-sm text-xs    font-light'>Under the Section 80E, the benefits include:</p>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl md:p-6 p-3 '>
                    <div className="grid grid-cols-1  gap-4">
                        {[
                            "Tax Deduction on interest paid on the education loan.",
                            "The tax benefits avail only from the banks, NBFCs or RBI approved financial institutions.",
                            "The tax deduction up to 8 years or until the loan interest is fully paid. ",
                            'The tax deduction claims by the parents/ legal guardian or the student.'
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
