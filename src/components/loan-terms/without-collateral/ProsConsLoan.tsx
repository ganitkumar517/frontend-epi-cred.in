import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const ProsConsLoan = () => {
    return (
        <div>
            <div className='flex flex-col gap-6 justify-center lg:px-20 md:px-10 px-4 '>
                <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                    Pros and Cons of Loans
                    <span className='text-gradient'> Without a Collateral</span>
                </h2>
                <div className='flex md:flex-row flex-col justify-center items-center gap-16'>
                    <div className='rounded-2xl p-6 bg-[#EEFFF7] lg:w-[500px] w-full h-60'>
                        <p className='font-semibold py-3'>Pros</p>
                        <div className="grid grid-cols-1   gap-4">
                            {[
                                "No asset security required  ",
                                "Faster processing and approval  ",
                                "Helps students without family-owned property  ",
                                "Ideal for high-ranked universities and high-return courses  "
                            ].map((text, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <CheckCircleIcon className="text-[#288726] w-5 h-5" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='rounded-2xl p-6 bg-[#FFF6F8] lg:w-[500px] w-full h-60'>
                        <p className='font-semibold py-3'>Cons</p>
                        <div className="grid grid-cols-1   gap-4">
                            {[
                                "Higher interest rates compared to secured loans  ",
                                "Strict eligibility criteria  ",
                                "Limited funding, depending on your profile and course  ",
                            ].map((text, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <CancelIcon className="text-[#950D0D] w-5 h-5" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ProsConsLoan
