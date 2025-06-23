import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const ProsConsLoan = () => {
    return (
        <div>
            <div className='flex flex-col gap-6 justify-center lg:px-20 md:px-10 px-4 '>
                <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center'>
                    Pros and Cons
                    <span className='text-gradient'> </span>
                </h2>
                <div className='flex md:flex-row flex-col justify-center items-center gap-16'>
                    <div className='rounded-2xl md:p-6 p-3 bg-[#EEFFF7] lg:w-[500px] w-full'>
                        <p className='font-semibold pb-2'>Pros</p>
                        <div className="grid grid-cols-1   gap-4">
                            {[
                                "Higher loan amount ",
                                "Lower interest ",
                                "Better chances of approval ",
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <CheckCircleIcon className="text-[#288726] w-5 h-5" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='rounded-2xl md:p-6 p-3 bg-[#FFF6F8] lg:w-[500px] w-full'>
                        <p className='font-semibold pb-2'>Cons</p>
                        <div className="grid grid-cols-1   gap-4">
                            {[
                                "Risk of asset seizure on non-repayment ",
                                "Longer processing time ",
                                "Heavy documentation ",
                            ].map((text, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <CancelIcon className="text-[#950D0D] w-5 h-5" />
                                    <p className="md:text-sm text-xs">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                <p className='md:text-sm text-xs font-light '>An education loan with collateral is a great option to achieve your dream of higher education. Collateral or secured loans are feasible with affordable interest rates, with long repayment terms and conditions. Before applying for the education loans, please read the terms and conditions, and if you are still confused contact EpiCred to resolve every doubt and ease your journey. </p>
            </div>
        </div>
    )
}

export default ProsConsLoan
