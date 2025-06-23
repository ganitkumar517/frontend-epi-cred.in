import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const ProsCons = () => {
    return (
        <div>
            <div className='flex flex-col gap-6 justify-center px-4 md:px-10 lg:px-20 '>
                <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                    Pros and Cons of Loans
                    <span className='text-gradient'> Without a Co-Applicant</span>
                </h2>
                <div className='flex md:flex-row flex-col justify-center items-center gap-16'>
                    <div className='rounded-2xl p-6 bg-[#EEFFF7] w-full'>
                        <p className='font-semibold'>Pros</p>
                        <div className="grid grid-cols-1   gap-4">
                            {[
                                "Financial independence",
                                "Ideal for students with no financial backing",
                                "No burden on parents or guardians",
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <CheckCircleIcon className="text-[#288726] w-5 h-5" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='rounded-2xl p-6 bg-[#FFF6F8] w-full'>
                        <p className='font-semibold'>Cons</p>
                        <div className="grid grid-cols-1   gap-4">
                            {[
                                "Higher interest rates",
                                "Limited lender options",
                                "Requires strong academic and career profile",
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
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

export default ProsCons
