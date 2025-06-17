import Image from 'next/image'
import React from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const EducationLoan = () => {


    return (
        <div className='flex flex-col justify-center gap-6 lg:px-20 md:px-10 px-4'>
            <h2 className='md:text-xl lg:text-2xl text-base font-bold text-center '>
                Education Loan Tax Benefits   <span className='text-gradient'>Available Through Section 80E   </span>
            </h2>
            <p className='md:text-sm text-xs font-light'>Section 80E of the Income Tax Act, 1961 provides a tax deduction on the interest paid for education loans taken for higher studies, whether in India or abroad.</p>
            <div className="flex flex-col gap-6 ">
                <div className="grid grid-cols-1 gap-4 rounded-lg  p-4" style={{ background: 'linear-gradient(90deg, #F1F7FF 0%, #F6F3FF 100%)' }}>

                    <p className='md:text-sm text-xs font-normal'>Graduate Courses</p>
                    {[
                        <div className="flex flex-col gap-4 w-full">
                            <p><strong>Deduction on Interest Only:</strong>The benefit is available only on the interest component of the education loan EMI, not on the principal repayment </p>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>No Maximum Limit:</strong> There is no upper limit on the amount of interest that can be claimed as a deduction under Section 80E. You can claim the entire interest paid during the financial year</p>
                        </div>,
                        <div className="flex flex-col gap-4">
                            <p><strong>Eligible Borrowers: </strong>Only individuals can claim this deduction. It is available if the loan is taken for:</p>
                            <div className="flex md:flex-row flex-col items-start md:items-center gap-4 max-w-full font-semibold md:max-w-[810px] justify-between">
                                <p>→ Self </p>
                                <p>→ Spouse  </p>
                                <p>→ Children</p>
                                <p>→ A student for whom you are a legal guardian</p>
                            </div>
                        </div>,
                    ].map((text, index) => (
                        <div key={index} className="flex items-start justify-start gap-4 font-light">
                            <CheckCircleIcon className="text-[#0066FF]  w-5 h-5" />
                            <p className="md:text-sm text-xs w-full">{text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div >
    );
};

export default EducationLoan