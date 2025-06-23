import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Benefits = () => {
    return (
        <div className='flex flex-col gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center mt-6'>
                Benefits of Education Loans
                <span className='text-gradient'> with Collateral   </span>
            </h2>
            <div className=''>
                <div style={{ background: 'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)' }} className='rounded-2xl p-6 '>
                    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
                        {[
                            "Higher loan amounts",
                            "Better approval chances",
                            "Lowest interest rates",
                            "Flexible collateral options",
                            "Longer repayment terms",
                            "Improves your credit score",
                        ].map((text, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <CheckCircleIcon className="text-[#0066FF] w-5 h-5" />
                                <p className="md:text-sm text-xs">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Benefits
